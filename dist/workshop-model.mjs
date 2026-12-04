import { N as Wo, D as Nt } from "./NoteDefaults-BjVBa8YH.mjs";
const Yc = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function Jc(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: a, fallback: c } = e, l = (m) => typeof m == "string" && m.trim().length > 0 && m.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(m);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !l(i) || !l(a) || !l(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: a.trim(), fallback: c.trim() };
}
function Zc(e) {
  return { ...e, stage: "review", choice: null };
}
function Vc(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function Xc(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const Un = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function ed(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, a = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !a(o) || !a(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function td({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === Un.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === Un.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === Un.leftLabel && n === Un.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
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
}, oo = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, Sa = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function Ca(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(Sa))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((a) => !["ink", "paper", "accent"].includes(a));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const a of ["ink", "paper", "accent"]) if (!On(o[a])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, a] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof a != "string" || !Xt[a]) throw new Error("Use a color such as " + Object.keys(Xt).slice(0, 4).join(", ") + ".");
        o[i] = a;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function Oa(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(oo) : []];
}
const On = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function yt(e, t) {
  if (!On(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function $e(e, t, n) {
  if (!On(e) || !On(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function Jo(e) {
  if (!On(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function Zo(e, t) {
  const [n, r] = [Jo(e), Jo(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function ci(e, ...t) {
  return t.reduce((n, r) => Zo(r, e) > Zo(n, e) ? r : n, t[0]);
}
function Zi(e) {
  const t = Jo(e.paper) < 0.18, n = t ? $e(e.paper, e.ink, 0.06) : $e(e.paper, e.accent, 0.05), r = t ? $e(e.paper, e.ink, 0.15) : $e(e.paper, e.accent, 0.15), o = t ? $e(e.ink, "#ffffff", 0.35) : $e(e.paper, "#ffffff", 0.75), i = (a) => {
    const c = ci(a, e.ink, e.paper);
    return Zo(c, a) >= 4.5 ? c : ci(a, "#111111", "#ffffff");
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
function Ma(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, a] = r, c = { ...n };
  if (o.palette) {
    const m = Zi(o.palette);
    return i === "column" ? Object.assign(c, { fill: m.column, line: m.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: m.header, ink: m.headerInk, line: m.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(a) ? Object.assign(c, { fill: m.counter, ink: m.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: m.title }) : i === "card" && Object.assign(c, { fill: m.card, ink: m.cardInk, line: m.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const l = o.colors?.[a] && Xt[o.colors[a]];
  return i === "column" ? (l ? (c.fill = yt(l, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = yt(l, -0.25)) : o.fill && (c.fill = yt(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = yt(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = yt(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(a) ? (l && i === "lane" && (c.fill = l), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = yt(c.fill, -0.12), c.lineWidth = 2, c.line = yt(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = yt(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
const di = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function Ta(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const b of Object.keys(di)) {
    const C = o[b];
    C !== void 0 && (i.push(di[b][String(C)]), C === "normal" || C === !1 ? delete r[b] : r[b] = C);
  }
  const a = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete a[n.key], i.push(n.label + " in its own color")) : (a[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(a).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), l = Object.keys(r).length ? r : void 0, m = JSON.stringify(l ?? {}) !== c, h = { ...e, appearance: l };
  l || delete h.appearance;
  const g = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: h, changed: m, said: m ? "The board now has " + g + "." : "The board already has " + g + "." };
}
function nd(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const a of ["borders", "headers", "headerSize", "fill", "density"]) n[a] !== r[a] && (o[a] = r[a] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const a of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[a] !== r.colors?.[a] && i.push({ kind: "set_appearance", lane: { id: a }, color: r.colors?.[a] ?? "none" });
  return i;
}
function od(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (a, c, l, m, h) => ({ id: "look:" + a, label: c, on: l, said: m + ". " + c + " now.", edit: { kind: "set_appearance", ...h } }), i = Object.keys(Xt);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((a) => {
      const c = e.lanes.find((h) => h.id === a)?.label ?? oo[a], l = n.colors?.[a], m = i[i.indexOf(l) + 1];
      return c && (e.nest?.layout !== "matrix" || oo[a]) ? [{
        key: a,
        now: l ?? null,
        swatch: l ? Xt[l] : "#ffffff",
        sentence: c + ": " + (l ?? "own color"),
        said: c + " in " + (m ?? "its own color") + ". Now " + (l ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: a }, color: m ?? "none" }
      }] : [];
    })
  };
}
function qt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function La(e) {
  const t = new Map(e.cards.map((a) => [a.id, a])), n = new Map(e.lanes.map((a, c) => [a.id, c])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(a) {
    if (!r.has(a.id)) {
      if (o.has(a.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(a.id);
      for (const c of a.dependsOn ?? []) {
        const l = t.get(c);
        if (!l) throw new Error("A release dependency refers to an unknown feature.");
        if (n.get(l.laneId) > n.get(a.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(l);
      }
      o.delete(a.id), r.add(a.id);
    }
  }
  for (const a of e.cards) i(a);
  for (const a of e.lanes) {
    if (a.station) throw new Error("Release windows cannot also be map stations.");
    if (qt(e, a.id) > (a.capacity ?? 1 / 0)) throw new Error(`Release "${a.label}" exceeds its point budget.`);
  }
}
function Nn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((g, b) => [g.id, b])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), a = /* @__PURE__ */ new Set([t.id]), c = [t];
  for (; c.length; ) {
    const g = c.pop();
    for (const b of e.cards) {
      if (a.has(b.id)) continue;
      const C = r.get(b.laneId);
      (i ? C > o && g.dependsOn?.includes(b.id) : C < o && b.dependsOn?.includes(g.id)) && (a.add(b.id), c.push(b));
    }
  }
  if (e.cards.filter((g) => a.has(g.id)).some((g) => g.allowedLaneIds && !g.allowedLaneIds.includes(n))) return null;
  const m = { ...e, cards: e.cards.map((g) => a.has(g.id) ? { ...g, laneId: n } : g) }, h = e.lanes[o].capacity;
  return h !== void 0 && qt(m, n) > h ? null : m;
}
const rd = {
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
}, ho = /* @__PURE__ */ new Map(), Ea = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function id(e) {
  ho.set(e.kind, e);
}
function sd(e) {
  return typeof e == "string" && ho.has(e);
}
function jt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? ho.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function ze(e) {
  const t = ho.get(e);
  if (!t) throw new Error(`The ${Ea[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let ro = null;
function ad(e) {
  ro = e;
}
function $a() {
  return ro !== null;
}
function je() {
  if (!ro) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return ro;
}
const R = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Pt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], ui = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), xr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Ir = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), ld = (e) => xr(Ir(e)), Na = [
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
], Pa = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Na.indexOf(e.toLowerCase()), Ra = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Vi(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = xr(o);
    i && n.add(i);
  };
  r(e), r(Ir(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const qo = "[^\\p{L}\\p{N}]", fi = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + ui(t) + "(?:$|" + qo + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + qo + ")" + ui(t) + "(?:$|" + qo + ")", "u").test(e)
], hi = ["first", "second", "third", "fourth", "fifth"];
function _a(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + hi.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(xr(Ir(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? hi.indexOf(o) : Pa(o) - 1;
  return e[i] ?? null;
}
function jo(e, t, n, r, o) {
  const i = Vi(t, n);
  if (i.some((c) => Ra.test(c))) {
    const c = r && e.find((l) => l.id === r);
    return c ? { item: c, rank: 0 } : { pointing: !0 };
  }
  for (const c of i) {
    if (!c.startsWith("@")) continue;
    const l = e.find((m) => m.id === c.slice(1));
    if (l) return { item: l, rank: 0 };
  }
  for (const [c, l] of fi.entries())
    for (const m of i) {
      const h = e.filter((g) => l(g.label.toLowerCase(), m.toLowerCase()));
      if (h.length === 1) return { item: h[0], rank: c };
      if (h.length > 1) return { several: h };
    }
  const a = o ? _a(e, t, n) : null;
  return a ? { item: a, rank: fi.length } : {};
}
class Xn extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function Vo(e, t, n, r, o = !1) {
  return { find: (l) => {
    const m = jo(e, l, t, r, o);
    if (m.item) return m.item;
    const h = Vi(l, t), g = h[h.length - 1];
    if (m.pointing) throw new Xn("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (m.several) {
      const C = [...new Set(m.several.map((x) => x.label))];
      throw new Xn(C.length === 1 ? m.several.length + " " + n + "s are called " + R(C[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + R(g) + ": " + Pt(C.slice(0, 6).map(R)) + ". Use the whole name.", "ambiguous", m.several.map((x) => x.id));
    }
    const b = e.map((C) => C.label);
    throw new Xn("There is no " + n + " called " + R(g) + " here." + (b.length && b.length <= 6 ? " The " + n + "s are " + Pt(b.map(R)) + "." : b.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((C) => C.id));
  }, attempt: (l) => jo(e, l, t, r, o).item ?? null, rank: (l) => jo(e, l, t, r, o).rank ?? 1 / 0 };
}
const Xi = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], tt = [...Xi], Qt = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], es = Xi.slice(5);
function io(e) {
  if (e.lanes[0]?.station) return "map";
  const t = de(e);
  return t || (e.kind === "release-plan" ? "release-plan" : zt(e) ?? "lanes");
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
}, Xo = {
  "launch-plan": Y.launchLanes,
  pipeline: Y.pipelineLanes,
  budget: Y.budgetLanes,
  "hiring-plan": Y.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, be = (e, t) => Object.fromEntries(tt.filter((n) => !e.includes(n)).map((n) => [n, t])), xe = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), le = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), we = (e) => ({ type: "ref", of: "card", about: e }), zo = (e) => ({ map: e }), lt = be(["map"], Y.notMap), et = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), er = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: xe(120, "The new name, 1 to 120 characters of plain text.") },
    boards: tt,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: le("The lane or step."), label: xe(80, "The new name, 1 to 80 characters of plain text.") },
    boards: tt,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: we("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: tt,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: xe(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, map: Y.mapAddLane, ...Xo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: le("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, ...Xo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: le("The lane or step it starts in."),
      label: xe(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: et("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: et("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: et("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...es],
    refusals: { "release-plan": Y.releaseCards, "customer-interviews": Y.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: we("The card or token.") },
    boards: tt,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: we("The card or token."),
      lane: le("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." }
    },
    boards: tt,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: we("The token.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: le("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: tt.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": Y.launchLanes, budget: Y.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: we("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Qt,
    refusals: { ...zo(Y.mapCardLanes), ...be([...Qt, "map"], Y.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: we("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...be(["release-plan", "lanes"], Y.notPoints), map: Y.mapPoints }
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
    refusals: be(["lanes"], Y.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: we("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...be(["release-plan"], Y.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: we("The card."),
      lane: le("The lane."),
      whenPresent: xe(160, "What it says when the card is there."),
      whenAbsent: xe(160, "What it says otherwise."),
      label: xe(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Qt,
    refusals: { ...zo(Y.mapOutcome), ...be([...Qt, "map"], Y.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: we("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Qt,
    refusals: { ...zo(Y.mapOutcome), ...be([...Qt, "map"], Y.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: tt,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: le("The lane or step."), before: le("Present it just before this one.", !0), after: le("Present it just after this one.", !0) },
    boards: tt,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: le("The step it follows."), label: xe(80, "The new step’s name."), outcome: xe(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: lt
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
    refusals: lt
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: le("Where the path starts."), to: le("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: le("Where the path starts."), to: le("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: le("The step."), outcome: xe(160, "What it says.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: le("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: le("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: le("The step."), alt: xe(240, "What the picture shows.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: we("The card the line starts at."), to: we("The card it points to."), label: xe(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Qn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: we("One card."), to: we("The other card.") },
    boards: ["lanes"],
    refusals: Qn()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: we("The card."),
      note: xe(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: xe(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: Qn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: we("The card."), note: xe(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Qn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: we("The task."),
      duration: et("Its days, 1 to 60.", 60, 1, !0),
      lag: et("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: be(["launch-plan"], Y.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: we("The task that waits."), waitsOn: we("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: be(["launch-plan"], Y.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: we("The task that waits."), waitsOn: we("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: be(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: et("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: be(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: we("The deal or line item."), amount: et("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: be(["pipeline", "budget"], Y.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: et("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: be(["pipeline"], Y.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: le("The team giving."), to: le("The team receiving."), amount: et("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: be(["budget"], Y.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: et("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: be(["budget"], Y.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: be(["lanes", "pipeline"], Y.noRules)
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
    refusals: be(["lanes", "pipeline"], Y.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: xe(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: be(["lanes", "pipeline"], Y.noRules) },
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
    refusals: be(["lanes"], "Only a board of plain columns can be a knowledge check.")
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
      lane: le("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: Et([...Object.keys(Xt), "none"], "With lane: its color, or none for its own.")
    },
    boards: tt,
    refusals: {}
  }
];
function Et(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Qn() {
  return { ...be(["lanes"], Y.businessLines), "release-plan": Y.lines, "customer-interviews": Y.lines, "experiment-budget": Y.lines, map: Y.lines };
}
const Wa = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", pi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, qa = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function ja(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: qa(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: pi.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...pi.keys
      }, description: e.about };
  }
}
const ts = (e) => "optional" in e && e.optional === !0;
function cd(e) {
  const t = e ? io(ie(e)) : void 0;
  return er.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, a]) => !ts(a)).map(([a]) => a)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([a, c]) => [a, ja(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const a = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !a, i.accepted || (i.refusal = a ? Y.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const Kn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function za(e, t) {
  const n = !!e.lanes[0]?.station, r = Vo(e.lanes, n ? Kn.step : Kn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = Vo(e.cards, n ? Kn.token : Kn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((c) => !c.free), a = (c) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(c.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(c.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (c) => a(c) ?? o.find(c),
    attempt: (c) => a(c) ?? o.attempt(c),
    rank: (c) => a(c) ? 0 : o.rank(c)
  } };
}
class U {
  constructor(t, n, r = null, o, i, a) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = a;
  }
}
function so(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function mi(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function ne(e, t, n = null, r) {
  try {
    return ie(e);
  } catch (o) {
    throw new U(so(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function Da(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (ts(o)) continue;
      return t.kind + " needs " + r + ".";
    }
    const a = t.kind + " needs " + r + " as ";
    switch (o.type) {
      case "text":
        if (typeof i != "string") return a + "text.";
        break;
      case "ref":
        if (!n(i)) return a + "an id or a name.";
        break;
      case "refs":
        if (i === null && o.nullable) break;
        if (!Array.isArray(i) || i.length > o.max || !i.every(n)) return a + "a list of up to " + o.max + " ids or names" + (o.nullable ? ", or null." : ".");
        break;
      case "integer":
        if (i === null && o.nullable) break;
        if (typeof i != "number" || !Number.isFinite(i)) return a + "a number" + (o.nullable ? " or null." : ".");
        break;
      case "image":
        if (i === null) break;
        if (!i || typeof i != "object" || typeof i.src != "string" || typeof i.alt != "string" || Object.keys(i).some((c) => c !== "src" && c !== "alt")) return a + "{src, alt} or null.";
        break;
      case "choice":
        if (!o.values.includes(i)) return a + o.values.join(", ") + ".";
        break;
      case "flag":
        if (typeof i != "boolean") return a + "true or false.";
        break;
      case "number":
        if (typeof i != "number" || !Number.isFinite(i)) return a + "a number.";
        break;
      case "words":
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => typeof c == "string")) return a + "a list of up to " + o.max + " words.";
        break;
      case "list":
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => c && typeof c == "object" && !Array.isArray(c))) return a + "a list of up to " + o.max + " objects.";
        break;
      case "rule":
        if (!i || typeof i != "object" || Array.isArray(i) || typeof i.kind != "string") return a + "an object with a kind.";
        break;
    }
  }
  return null;
}
function Ba(e, t, n, r, o) {
  const i = structuredClone(e), a = n === "map", c = n === "release-plan", l = za(i, r), m = { lane: a ? "step" : "lane", card: a ? "token" : "card" };
  function h(u, A, S, T, N = null) {
    if (typeof S == "object") {
      const H = u.find((_) => _.id === S.id);
      if (!H) throw new U("That " + T + " is no longer on the workshop.", "gone", N);
      return H;
    }
    const F = u.find((H) => H.id === S);
    if (F) return F;
    try {
      return A.find(S);
    } catch (H) {
      if (!(H instanceof Xn)) throw H;
      const _ = H.reason === "ambiguous" ? "ambiguous_reference" : H.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new U(H.message, _, N, void 0, H.candidates.length ? H.candidates : void 0);
    }
  }
  const g = (u, A = null) => h(i.lanes, l.lanes, u, "lane", A), b = (u, A = null) => h(i.cards, l.cards, u, "card", A), C = (u) => {
    try {
      return g(u);
    } catch {
      return null;
    }
  }, x = (u, A, S = {}, T = !0) => ({ board: u, said: A, changed: T, ...S }), O = (u) => St(i, u), M = (u) => a ? "The presentation opens with " + R(u[0].label) + "." : "The presentation now runs " + u.map((A) => R(A.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return je().edit(i, t, o, {
      lane: (u) => g(u),
      card: (u) => b(u),
      done: (u, A, S) => x(u, A, S),
      refuse: (u, A = {}) => {
        throw new U(u, A.code ?? "refused", A.laneId ?? null, A.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: u, tray: A, ...S } = t;
    if (A === void 0 && !Object.keys(S).length) throw new U("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const T = i.quiz;
    if (!T && (A === void 0 || S.questions === void 0)) throw new U("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const N = { mode: S.mode ?? T?.mode ?? "practice", tray: A === void 0 ? T.tray : g(A).id, questions: S.questions ?? T.questions }, F = ne({ ...i, quiz: N }, n), H = F.quiz.questions.length, _ = JSON.stringify(F.quiz) !== JSON.stringify(T ?? null);
    return x(F, "The knowledge check has " + H + (H === 1 ? " question" : " questions") + ", " + (F.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, _);
  }
  if (t.kind === "set_appearance") {
    const { kind: u, lane: A, ...S } = t;
    if (!Object.keys(S).length) throw new U("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (S.color === void 0 != (A === void 0)) throw new U("A color is for one column: name the column and the color.", "invalid_edit");
    let T;
    if (A !== void 0) {
      const F = typeof A == "string" ? A.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", H = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(oo).find(([D, te]) => (typeof A == "object" ? A.id : F) === D || F === D.slice(2) || F === te.toLowerCase()) : void 0, _ = H ? null : g(A);
      T = H ? { key: H[0], label: H[1] } : { key: _.id, label: _.label };
    }
    const N = Ta(i, S, T);
    return x(N.board, N.said, T && !T.key.startsWith("q-") ? { laneId: T.key } : {}, N.changed);
  }
  if (es.includes(n)) {
    t.kind === "add_card" && wi(t, n, g(t.lane).id);
    const u = {
      card: (S) => b(S),
      lane: (S) => g(S),
      refuse: (S, T = {}) => {
        throw new U(S, T.code ?? "refused", T.laneId ?? null, T.cardId, void 0, T.limits);
      },
      settle: (S, T = null, N) => ne(S, n, T, N),
      done: (S, T, N) => x(S, T, N),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, A = ze(n).edit(i, t, u);
    if (A) return A;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const u = ne(i, n);
      return x(u, "Renamed the " + (a ? "map" : "workshop") + " to " + R(u.title) + ".");
    }
    case "rename_lane": {
      const u = g(t.lane), A = u.label;
      u.label = t.label;
      const S = ne(i, n, u.id);
      return x(S, "Renamed " + R(A) + " to " + R(S.lanes.find((T) => T.id === u.id).label) + ".", { laneId: u.id });
    }
    case "rename_card": {
      const u = b(t.card), A = u.label;
      u.label = t.label;
      const S = ne(i, n, u.laneId, u.id);
      return x(S, "Renamed " + R(A) + " to " + R(S.cards.find((T) => T.id === u.id).label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new U("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new U("A lane can hold from 1 to 24 cards.", "refused");
      let u;
      try {
        u = Pc(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (S) {
        throw new U(so(S.message, n), "refused");
      }
      const A = u.lanes[u.lanes.length - 1];
      return x(u, "Added the lane " + R(A.label) + ".", { laneId: A.id });
    }
    case "remove_lane": {
      const u = g(t.lane), A = i.cards.filter((S) => S.laneId === u.id);
      if (a) {
        if (A.length) throw new U(R(A[0].label) + " is at " + R(u.label) + ". Move it to another step first.", "refused", u.id);
        if (i.lanes.length <= 2) throw new U("A map needs at least two steps.", "refused", u.id);
      } else {
        if (A.length) throw new U(R(u.label) + " holds " + A.length + (A.length === 1 ? " card" : " cards") + ". Move or remove " + (A.length === 1 ? "it" : "them") + " first.", "refused", u.id);
        if (i.lanes.length <= 2) throw new U("A workshop needs at least two columns.", "refused", u.id);
      }
      i.lanes = i.lanes.filter((S) => S !== u);
      for (const S of i.lanes) S.station && (S.station.next = S.station.next.filter((T) => T !== u.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((S) => S !== u.id));
      for (const S of i.cards) S.allowedLaneIds && (S.allowedLaneIds = S.allowedLaneIds.filter((T) => T !== u.id));
      return Yn(i, (S) => S.laneId === u.id), i.behaviour && (i.behaviour = je().dropLane(i.behaviour, u.id)), i.weigh && (i.weigh.for === u.id || i.weigh.against === u.id) && mi(i), x(ne(i, n), "Removed the " + m.lane + " " + R(u.label) + ".", { laneId: u.id });
    }
    case "add_card": {
      const u = g(t.lane);
      if (a) {
        if (t.allowedLanes !== void 0) throw new U(Y.mapCardLanes, "not_on_this_board", u.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new U("A workshop can have up to 24 cards. Remove one first.", "refused", u.id);
          const D = Rn(i, "card");
          i.cards.push({ id: D, label: wo(t.label?.trim() || jt(i)), laneId: u.id, free: !0 });
          const te = ne(i, n, u.id);
          return x(te, "Added " + R(te.cards.find((V) => V.id === D).label) + " to " + R(u.label) + ".", { laneId: u.id, cardId: D });
        }
        let N = t.label;
        if (N === void 0) {
          let D = i.cards.length + 1;
          for (; i.cards.some((te) => te.label === "Token " + D); ) D++;
          N = "Token " + D;
        }
        const F = new Set([...i.lanes, ...i.cards].map((D) => D.id));
        let H = 1;
        for (; F.has("token-" + H); ) H++;
        i.cards.push({ id: "token-" + H, label: N, laneId: u.id });
        const _ = ne(i, n, u.id);
        return x(_, "Added " + R(_.cards[_.cards.length - 1].label) + " at " + R(u.label) + ".", { laneId: u.id, cardId: "token-" + H });
      }
      if (wi(t, n, u.id), i.cards.length >= 24) throw new U("A workshop can have up to 24 cards. Remove one first.", "refused", u.id);
      if (u.capacity !== void 0 && O(u.id) >= u.capacity)
        throw new U(R(u.label) + " is full: it holds " + u.capacity + (u.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", u.id);
      const A = t.allowedLanes && [...new Set(t.allowedLanes.map((N) => g(N).id))];
      let S;
      try {
        S = Rc(i, u.id, { label: t.label?.trim() || jt(i), ...A && { allowedLaneIds: A } });
      } catch (N) {
        throw new U(so(N.message, n), "refused", u.id);
      }
      const T = S.cards[S.cards.length - 1];
      return x(S, "Added " + (T.label ? R(T.label) : "an empty card") + " to " + R(u.label) + ".", { laneId: u.id, cardId: T.id });
    }
    case "remove_card": {
      const u = b(t.card);
      if (a && !u.free && i.cards.filter((A) => !A.free).length === 1) throw new U("A map needs at least one token.", "refused", u.laneId, u.id);
      if (c && i.cards.length === 1) throw new U("A release plan needs at least one feature.", "refused", u.laneId, u.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new U("A launch plan needs at least one task.", "refused", u.laneId, u.id);
      if (i.behaviour?.rules.some((A) => A.kind === "write" && A.card === u.id))
        throw new U(R(u.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", u.laneId, u.id);
      i.cards = i.cards.filter((A) => A !== u);
      for (const A of i.cards)
        A.dependsOn?.includes(u.id) && (A.dependsOn = A.dependsOn.filter((S) => S !== u.id), A.dependsOn.length || delete A.dependsOn);
      return Yn(i, (A) => A.cardId === u.id), x(ne($c(i, u.id), n, u.laneId), "Removed the " + m.card + " " + R(u.label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "move_card": {
      const u = typeof t.lane == "object" ? i.lanes.find((T) => T.id === t.lane.id) ?? null : C(t.lane), A = b(t.card, u?.id ?? null), S = g(t.lane, A.laneId);
      return L(A, S, t.override === !0);
    }
    case "advance_card": {
      const u = b(t.card), A = i.lanes.find((T) => T.id === u.laneId), S = A.station.next.map((T) => i.lanes.find((N) => N.id === T)).filter((T) => !!T);
      if (!S.length) throw new U(R(u.label) + " is at " + R(A.label) + ", and no path leads on from there.", "refused", A.id, u.id);
      if (S.length > 1)
        throw new U("From " + R(A.label) + " the path goes to " + S.map((T) => R(T.label)).join(" or ") + ". Say which, such as “Move " + u.label + " to " + S[0].label + "”.", "refused", A.id, u.id);
      return L(u, S[0]);
    }
    case "set_lane_capacity": {
      const u = g(t.lane), A = i.behaviour && je().setLimit(i, u.id, t.capacity, o);
      if (typeof A == "string") throw new U(A, "refused", u.id);
      if (A) return x(A, R(u.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: u.id });
      const S = a ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete u.capacity, x(ne(i, n, u.id), a ? "Removed the limit at " + R(u.label) + "." : R(u.label) + " now holds any number of " + S + "s.", { laneId: u.id });
      const T = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > T)
        throw new U((a ? "A step" : "A lane") + " can hold from 1 to " + T + " " + S + "s.", "refused", u.id);
      const N = c ? i.cards.reduce((F, H) => F + (H.laneId === u.id ? H.points ?? 1 : 0), 0) : O(u.id);
      if (N > t.capacity)
        throw new U(R(u.label) + " already holds " + N + " " + S + (N === 1 ? "" : "s") + ". Move some " + (a ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", u.id);
      return u.capacity = t.capacity, x(ne(i, n, u.id), R(u.label) + " now holds up to " + t.capacity + " " + S + (t.capacity === 1 ? "" : "s") + ".", { laneId: u.id });
    }
    case "set_card_lanes": {
      const u = b(t.card);
      if (t.lanes === null)
        return delete u.allowedLaneIds, x(ne(i, n, u.laneId, u.id), R(u.label) + " can now go in any lane.", { laneId: u.laneId, cardId: u.id });
      const A = [...new Set(t.lanes.map((T) => g(T)))], S = i.lanes.find((T) => T.id === u.laneId);
      if (!A.includes(S)) throw new U(R(u.label) + " is in " + R(S.label) + " now. Include " + R(S.label) + ", or move the card first.", "refused", S.id, u.id);
      return u.allowedLaneIds = A.map((T) => T.id), x(ne(i, n, u.laneId, u.id), R(u.label) + " can now go only in " + Pt(A.map((T) => R(T.label))) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new U("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (mi(i), x(ne(i, n), "The board counts cards again: it no longer weighs one column against another.")) : x(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new U("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const u = g(t.for), A = g(t.against);
      if (u === A) throw new U("Weigh two different columns against each other.", "refused", u.id);
      return i.weigh?.for === u.id && i.weigh.against === A.id ? x(i, R(u.label) + " is already weighed against " + R(A.label) + ".", { laneId: u.id }, !1) : (i.weigh = { for: u.id, against: A.id }, x(ne(i, n, u.id), "Weighing " + R(u.label) + " against " + R(A.label) + ": each card counts its weight (1 if it has none).", { laneId: u.id }));
    }
    case "set_card_points": {
      const u = b(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new U(Y.notPoints, "not_on_this_board", u.laneId, u.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > Tn) throw new U("A card weighs from 1 to " + Tn + ".", "refused", u.laneId, u.id);
        const A = ps(u) === t.points && u.points !== void 0;
        return u.points = t.points, x(ne(i, n, u.laneId, u.id), R(u.label) + " now weighs " + t.points + ".", { laneId: u.laneId, cardId: u.id }, !A);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new U("A feature takes from 1 to 24 points.", "refused", u.laneId, u.id);
      return u.points = t.points, x(ne(i, n, u.laneId, u.id), R(u.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: u.laneId, cardId: u.id });
    }
    case "set_card_dependencies": {
      const u = b(t.card), A = [...new Set(t.dependsOn.map((T) => b(T)))], S = { laneId: u.laneId, cardId: u.id };
      if (t.mode === "remove") {
        const T = A.filter((N) => u.dependsOn?.includes(N.id));
        if (!T.length) throw new U(R(u.label) + " does not depend on " + Pt(A.map((N) => R(N.label))) + ".", "refused", u.laneId, u.id);
        return u.dependsOn = u.dependsOn.filter((N) => !T.some((F) => F.id === N)), u.dependsOn.length || delete u.dependsOn, x(ne(i, n, u.laneId, u.id), R(u.label) + " no longer depends on " + Pt(T.map((N) => R(N.label))) + ".", S);
      }
      if (!A.length) {
        if (t.mode === "add") throw new U("Name the features " + R(u.label) + " depends on.", "refused", u.laneId, u.id);
        return delete u.dependsOn, x(ne(i, n, u.laneId, u.id), R(u.label) + " no longer depends on anything.", S);
      }
      if (A.includes(u)) throw new U("A feature can’t depend on itself.", "refused", u.laneId, u.id);
      return u.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? u.dependsOn ?? [] : [], ...A.map((T) => T.id)])], x(ne(i, n, u.laneId, u.id), R(u.label) + " now depends on " + Pt(A.map((T) => R(T.label))) + ".", S);
    }
    case "set_outcome": {
      const u = b(t.card), A = g(t.lane), S = i.signals ?? (i.signals = []), T = t.label, N = T === void 0 ? S.filter((D) => D.cardId === u.id && D.laneId === A.id) : S.filter((D) => D.cardId === u.id && D.label.toLowerCase() === T.toLowerCase());
      if (T !== void 0 && N.length > 1) throw new U("Two outcomes on this card have that name.", "refused", A.id, u.id);
      if (!N.length && S.length >= 24) throw new U("A workshop can have up to 24 outcomes. Remove one first.", "refused", A.id, u.id);
      let F = 1;
      for (; S.some((D) => D.id === "signal-" + F); ) F++;
      const _ = { label: T ?? N[0]?.label ?? (u.label + " in " + A.label).slice(0, 80).trim(), cardId: u.id, laneId: A.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return N.length ? Object.assign(N[0], _) : S.push({ id: "signal-" + F, ..._ }), x(ne(i, n, A.id, u.id), "When " + R(u.label) + " is in " + R(A.label) + " the workshop says " + R(t.whenPresent) + ". Otherwise it says " + R(t.whenAbsent) + ".", { laneId: A.id, cardId: u.id });
    }
    case "remove_outcome": {
      const u = b(t.card), A = (i.signals ?? []).filter((S) => S.cardId === u.id);
      if (t.outcome === void 0) {
        if (!A.length) throw new U(R(u.label) + " has no outcome to remove.", "refused", u.laneId, u.id);
        Yn(i, (S) => S.cardId === u.id);
      } else {
        const S = h(A, Vo(A, "outcomes?", "outcome"), t.outcome, "outcome", u.laneId);
        Yn(i, (T) => T.id === S.id);
      }
      return x(ne(i, n, u.laneId, u.id), "Removed the outcome from " + R(u.label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "set_presentation_order": {
      const u = t.lanes.map((A) => g(A));
      if (u.length !== i.lanes.length || new Set(u).size !== i.lanes.length) throw new U("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = u.map((A) => A.id), x(ne(i, n), M(u));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new U("Say before or after, not both.", "invalid_edit");
      const u = g(t.lane), A = t.before ?? t.after, S = A === void 0 ? void 0 : g(A);
      if (S && S.id === u.id) throw new U("Choose two different scenes.", "refused", u.id);
      const T = Lr(i).filter((N) => N.id !== u.id);
      return T.splice(S ? T.findIndex((N) => N.id === S.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, u), i.presentationOrder = T.map((N) => N.id), x(ne(i, n, u.id), M(T), { laneId: u.id });
    }
    case "add_station": {
      const u = g(t.from);
      let A;
      try {
        A = Qi(i, u.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (T) {
        throw new U(T.message, "refused", u.id);
      }
      const S = A.lanes[A.lanes.length - 1];
      return x(A, "Added a path from " + R(u.label) + " to " + R(S.label) + ".", { laneId: S.id });
    }
    case "insert_station": {
      const u = g(t.before), A = t.from === void 0 ? void 0 : g(t.from), S = A ? [A] : i.lanes.filter((F) => F.station.next.includes(u.id));
      if (A && !A.station.next.includes(u.id))
        throw new U("There is no path from " + R(A.label) + " to " + R(u.label) + ". Try “Add " + t.label + " after " + A.label + "”.", "refused", A.id);
      if (!S.length) throw new U("Nothing leads to " + R(u.label) + " yet. Try “Add " + t.label + " after " + u.label + "”.", "refused", u.id);
      let T;
      try {
        T = Qi(i, S[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (F) {
        throw new U(F.message, "refused", u.id);
      }
      const N = T.lanes[T.lanes.length - 1];
      for (const F of T.lanes)
        S.some((H) => H.id === F.id) && (F.station.next = [...new Set(F.station.next.map((H) => H === u.id ? N.id : H))]);
      return N.station.next = [u.id], x(ne(T, n, N.id), "Added " + R(N.label) + " before " + R(u.label) + ".", { laneId: N.id });
    }
    case "connect_stations": {
      const u = g(t.from), A = g(t.to);
      if (u.id === A.id) throw new U("Connect two different steps.", "refused", u.id);
      return u.station.next.includes(A.id) ? x(i, R(u.label) + " already leads to " + R(A.label) + ".", { laneId: u.id }, !1) : (u.station.next.push(A.id), x(ne(i, n, u.id), "Connected " + R(u.label) + " to " + R(A.label) + ".", { laneId: u.id }));
    }
    case "disconnect_stations": {
      const u = g(t.from), A = g(t.to);
      if (!u.station.next.includes(A.id)) throw new U("There is no path between " + R(u.label) + " and " + R(A.label) + ".", "refused", u.id);
      return u.station.next = u.station.next.filter((S) => S !== A.id), x(ne(i, n, u.id), "Removed the path from " + R(u.label) + " to " + R(A.label) + ".", { laneId: u.id });
    }
    case "set_station_outcome": {
      const u = g(t.station);
      return u.station.outcome = t.outcome, x(ne(i, n, u.id), "Changed what happens at " + R(u.label) + ".", { laneId: u.id });
    }
    case "set_station_position": {
      const u = g(t.station);
      return Object.assign(u.station, { column: t.column, row: t.row }), x(ne(i, n, u.id), "Moved " + R(u.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: u.id });
    }
    case "set_station_image": {
      const u = g(t.station);
      return t.image === null ? (delete u.station.image, x(ne(i, n, u.id), "Removed the image at " + R(u.label) + ".", { laneId: u.id })) : (u.station.image = { src: t.image.src, alt: t.image.alt }, x(ne(i, n, u.id), "Updated the image at " + R(u.label) + ".", { laneId: u.id }));
    }
    case "set_station_image_alt": {
      const u = g(t.station);
      if (!u.station.image) throw new U("Add a station image before changing its description.", "refused", u.id);
      return u.station.image.alt = t.alt, x(ne(i, n, u.id), "Updated the image description at " + R(u.label) + ".", { laneId: u.id });
    }
    case "connect_cards":
    case "connect_note": {
      const u = b(t.card);
      let A = u.id, S, T;
      if (t.kind === "connect_cards") {
        const D = b(t.to, u.laneId);
        if (D.id === u.id) throw new U("A line joins two different cards.", "refused", u.laneId, u.id);
        S = D.id, T = R(D.label);
      } else {
        const D = t.note.trim();
        if (i.cards.some((te) => te.id === D) || i.lanes.some((te) => te.id === D))
          throw new U("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", u.laneId, u.id);
        S = D, T = "the note " + D, t.direction === "from_note" && ([A, S] = [S, A]);
      }
      const N = Bs(i, A, S, t.label ? { label: t.label } : {}), F = Cn(i, N);
      if (F) throw new U(F, "refused", u.laneId, u.id);
      const H = no(i, N), _ = A === u.id;
      return x(
        H,
        _ ? "Drew a line from " + R(u.label) + " to " + T + "." : "Drew a line from " + T + " to " + R(u.label) + ".",
        { laneId: u.laneId, cardId: u.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const u = b(t.card), A = t.kind === "disconnect_cards" ? b(t.to, u.laneId).id : t.note.trim(), S = t.kind === "disconnect_cards" ? R(i.cards.find((F) => F.id === A).label) : "the note " + A, T = (F) => F.parentId === u.id && F.childId === A || F.parentId === A && F.childId === u.id, N = i.lines ?? [];
      return N.some(T) ? (i.lines = N.filter((F) => !T(F)), x(ne(i, n, u.laneId, u.id), "Took away the line between " + R(u.label) + " and " + S + ".", { laneId: u.laneId, cardId: u.id })) : x(e, R(u.label) + " and " + S + " are not joined by a line.", { laneId: u.laneId, cardId: u.id }, !1);
    }
  }
  throw new U("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(u, A, S = !1) {
    const T = { laneId: A.id, cardId: u.id };
    if (u.laneId === A.id)
      return x(e, R(u.label) + " is already " + (a ? "at " : "in ") + R(A.label) + ".", T, !1);
    const N = Wt(e, u.id, A.id);
    if (!N) {
      const F = ut(e, u.id, A.id) ?? "That move is not available.", H = $n(e, u.id, A.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (S && H) return x(ne(H, n, A.id, u.id), "Moved " + R(u.label) + " to " + R(A.label) + " anyway. " + F, T);
      const _ = new U(F, "refused", A.id, u.id);
      throw H && (_.overridable = !0), _;
    }
    return x(ne(N, n, A.id, u.id), "Moved " + R(u.label) + " to " + R(A.label) + ".", T);
  }
}
function wi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new U(r === "amount" ? Y.notAmounts : Y.notTasks, "not_on_this_board", n);
}
function Yn(e, t) {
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
  const i = o, a = [], c = [], l = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [g, b] of t.entries()) {
    const C = b?.kind, x = er.find((N) => N.kind === C);
    if (!b || typeof b != "object" || !x)
      return r({
        index: g,
        kind: typeof C == "string" ? C : null,
        code: "invalid_edit",
        reason: "There is no edit called " + R(String(C)) + ". The edits are " + Pt(er.map((N) => N.kind)) + "."
      });
    const O = Da(b, x);
    if (O) return r({ index: g, kind: x.kind, code: "invalid_edit", reason: O });
    const M = io(o);
    if (!x.boards.includes(M))
      return r({ index: g, kind: x.kind, code: "not_on_this_board", reason: x.refusals[M] ?? "This workshop does not take " + x.kind + "." });
    const L = (b.kind === "move_card" || b.kind === "set_task" || b.kind === "nest_card" || b.kind === "place_tile") && b.override !== !0, u = (N, F) => {
      if (!L || N !== "refused") return { reason: F };
      const H = Ke(o, [{ ...b, override: !0 }], n);
      return "refused" in H ? { reason: F } : { reason: H.report.overrides?.[0]?.sentence ?? F, overridable: !0 };
    };
    let A;
    try {
      A = Ba(o, b, M, n.selection, l);
    } catch (N) {
      if (!(N instanceof U)) throw N;
      const F = N.overridable ? { reason: N.reason, overridable: !0 } : u(N.code, N.reason);
      return r({
        index: g,
        kind: x.kind,
        ...F,
        code: N.code,
        laneId: N.laneId,
        ...N.cardId && { cardId: N.cardId },
        ...N.candidates && { candidates: N.candidates },
        ...N.limits && { limits: N.limits }
      });
    }
    const S = o.behaviour && !Wa(x.kind) && x.kind !== "set_appearance" ? je().check(o, A.board) : null;
    if (S && "refused" in S)
      return r({ index: g, kind: x.kind, ...u("refused", S.refused.sentence), code: "refused", laneId: S.refused.laneId, cardId: S.refused.cardId });
    const T = Ga(o, A.board);
    if (T) return r({ index: g, kind: x.kind, reason: T, code: "not_on_this_board", laneId: A.laneId ?? null });
    if (b.override === !0)
      for (const N of A.board.cards)
        N.override && Ic(o, N) && c.push({ index: g, cardId: N.id, laneId: N.laneId, fromLaneId: N.override.from, sentence: N.override.sentence });
    o = A.board, a.push({
      index: g,
      kind: x.kind,
      said: A.said,
      changed: A.changed ?? !0,
      ...A.laneId && { laneId: A.laneId },
      ...A.cardId && { cardId: A.cardId }
    });
  }
  const m = new Map(i.cards.map((g) => [g.id, g.laneId])), h = o.cards.flatMap((g) => {
    const b = m.get(g.id);
    return b === void 0 || b === g.laneId ? [] : [{ cardId: g.id, fromLaneId: b, toLaneId: g.laneId }];
  });
  return { workshop: o, report: { edits: a, movedCards: h, ...c.length && { overrides: c } } };
}
function Fa(e, t) {
  const n = de(e);
  if (n === "pipeline") {
    if (e.forecast?.currency !== t.forecast?.currency) return "A pipeline keeps the currency it was made in.";
    const r = e.lanes.find((o) => {
      const i = t.lanes.find((a) => a.id === o.id);
      return o.role !== i.role || o.probability !== i.probability;
    });
    if (r) return `${r.label} keeps its chance to win and what it holds (open, won or lost). Rename it or set how many deals it holds instead.`;
  }
  if (n === "budget") {
    const r = e.budget, o = t.budget;
    if (!o || r.currency !== o.currency || r.step !== o.step) return "A budget keeps its currency and its step.";
    const i = ze(n).fixed?.(e, t);
    if (i) return i;
    const a = e.lanes.find((c) => {
      const l = t.lanes.find((m) => m.id === c.id);
      return c.floor !== l.floor || c.cap !== l.cap || c.capacity !== l.capacity;
    });
    if (a) return `${a.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? Y.launchLanes : n && ze(n).fixed?.(e, t) || null;
}
const Ha = {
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
function Ga(e, t) {
  const n = ie(e), r = io(n);
  let o;
  try {
    o = ie(t);
  } catch (l) {
    return so(l instanceof Error ? l.message : String(l), r);
  }
  const i = io(o), a = (l, m) => l.lanes.length === m.lanes.length && l.lanes.every((h) => m.lanes.some((g) => g.id === h.id)), c = (l, m) => l.lanes.every((h, g) => m.lanes[g]?.id === h.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return a(n, o) ? Y.keepsCards : Y.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return Y.keepsOrder;
  if (de(n) && i === r && r !== "grid" && !(a(n, o) && c(n, o))) return Xo[r];
  if (de(n) && i === r) {
    const l = Fa(n, o);
    if (l) return l;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!a(n, o)) return Y.releaseLanes;
    if (!c(n, o)) return Y.releaseOrder;
    if (o.cards.some((l) => !n.cards.some((m) => m.id === l.id))) return Y.releaseCards;
  }
  return r !== i ? "This board is a " + Ha[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? je().replacement(n, o) : null;
}
const Ua = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function dd(e, t) {
  return e.scale === "log" ? (Math.log10(t) - Math.log10(e.min)) / (Math.log10(e.max) - Math.log10(e.min)) : (t - e.min) / (e.max - e.min);
}
function ud(e, t) {
  const n = Math.min(1, Math.max(0, t));
  return e.scale === "log" ? 10 ** (Math.log10(e.min) + n * (Math.log10(e.max) - Math.log10(e.min))) : e.min + n * (e.max - e.min);
}
function fd(e, t, n) {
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
function gi(e) {
  const t = Math.abs(e), n = (r, o) => Number(r.toPrecision(3)) + o;
  return t >= 1e12 ? n(e / 1e12, " trillion") : t >= 1e9 ? n(e / 1e9, " billion") : t >= 1e6 ? n(e / 1e6, " million") : t >= 1e4 ? Math.round(e).toLocaleString("en-US") : String(Number(e.toPrecision(4)));
}
function hd(e, t) {
  if (e.unit === "year") return String(Math.round(t));
  if (e.unit === "month") {
    const n = Math.round(t);
    return Ua[(n % 12 + 12) % 12] + " " + Math.floor(n / 12);
  }
  return e.unit === "day" ? new Date(Math.round(t) * 864e5).toISOString().slice(0, 10) : e.unit === "percent" || e.format === "percent" ? (t > 0 && e.min < 0 ? "+" : "") + Number(t.toPrecision(4)) + "%" : e.format === "money" ? (t < 0 ? "-" : "") + (e.currency ?? "$") + gi(Math.abs(t)) : gi(t);
}
function ns(e, t, n) {
  return e.scale === "log" ? Math.abs(Math.log10(t) - Math.log10(n)) : Math.abs(t - n);
}
const Qa = ["single", "multi", "truefalse", "order", "match", "sort"], Ka = ["place", "estimate", "rank", "tree", "slot"], os = ["connect", "quadrant", "spot", "band", "route"], Mn = (e) => Qa.includes(e), rs = (e) => Ka.includes(e), Ya = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], Se = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), Ja = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, P = (e) => {
  throw new Error(e);
}, Ce = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : P(t), Fe = (e, t) => typeof e == "string" && Ja.test(e) ? e : P(t);
function ao(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? P(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? P("Use plain text without control characters.") : e.trim();
}
const ge = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && P(n + " does not take " + r + ".");
}, Za = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function Va(e, t, n) {
  const r = Ce(e, "A knowledge check’s questions are an object.");
  ge(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && P("A knowledge check is for practice or graded.");
  const o = Fe(r.tray, "Name the column answer chips start in.");
  t.includes(o) || P("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Se.questions) && P("A knowledge check has 1 to " + Se.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), c = r.questions.map((l, m) => {
    const h = Ce(l, "A question is an object.");
    ge(h, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const g = Fe(h.qid, "Question IDs are short alphanumeric slugs.");
    a.has(g) && P("Each question has its own ID."), a.add(g);
    const b = ao(h.prompt, Se.prompt, "Question " + (m + 1));
    (!Array.isArray(h.lanes) || h.lanes.length < 2 || h.lanes.length > Se.columns) && P("Question " + (m + 1) + " has 2 to " + Se.columns + " columns to answer in.");
    const C = h.lanes.map((O) => Fe(O, "Name a question’s columns by their IDs."));
    new Set(C).size !== C.length && P("Question " + (m + 1) + " names each column once."), C.some((O) => !t.includes(O)) && P("Question " + (m + 1) + " names a column that is not on the board."), C.includes(o) && P("Answer chips start in " + o + ", so it is not a choice.");
    const x = { qid: g, prompt: b, lanes: C, cards: [] };
    return h.labels !== void 0 && ((!Array.isArray(h.labels) || h.labels.length !== C.length) && P("Question " + (m + 1) + " says what each of its columns says, one each."), x.labels = h.labels.map((O) => ao(O, Se.label, "A choice"))), (!Array.isArray(h.cards) || h.cards.length < 1 || h.cards.length > Se.sortCards) && P("Question " + (m + 1) + " has 1 to " + Se.sortCards + " answer chips."), x.cards = h.cards.map((O) => {
      const M = Fe(O, "Name a question’s answer chips by their IDs.");
      return n.includes(M) || P("Question " + (m + 1) + " names an answer chip that is not on the board."), i.has(M) && P("Each answer chip answers one question."), i.add(M), M;
    }), x;
  });
  return { mode: r.mode, tray: o, questions: c };
}
function pd(e, t) {
  if ((Array.isArray(e) ? e.map((a) => a && typeof a == "object" ? a.type : void 0) : []).some((a) => typeof a == "string" && !Mn(a) && (rs(a) || os.includes(a))))
    return nl(e, t);
  const r = t.quiz ?? P("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > Se.questions) && P("An answer rule grades 1 to " + Se.questions + " questions.");
  const o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const c = Ce(a, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some((M) => M in c) && P("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), ge(c, ["qid", "type", "keyRef", "explain"], "A question");
    const l = Fe(c.qid, "Question IDs are short alphanumeric slugs.");
    o.has(l) && P("The answer rule grades each question once."), o.add(l);
    const m = r.questions.find((M) => M.qid === l) ?? P("There is no question " + l + " on this board."), h = r.questions.indexOf(m) + 1;
    Mn(c.type) || P("A question is single, multi, truefalse, order, match or sort, or place, estimate, rank, tree or slot.");
    const g = c.type, b = m.cards.length, C = m.lanes.length;
    (g === "single" || g === "truefalse") && b !== 1 && P("Question " + h + " takes one answer, so it has one answer chip."), g === "truefalse" && C !== 2 && P("Question " + h + " is true or false, so it has two columns."), (g === "multi" || g === "order") && b !== C && P("Question " + h + " has one answer chip for each of its " + C + " columns."), g === "match" && b > Se.matchCards && P("Question " + h + " matches 1 to " + Se.matchCards + " chips."), g === "sort" && (b < 2 || b > Se.sortCards) && P("Question " + h + " sorts 2 to " + Se.sortCards + " chips into its columns."), g !== "sort" && g !== "single" && g !== "multi" && C > 4 && P("Question " + h + " has 2 to 4 columns to answer in.");
    const x = Fe(c.keyRef, "Name where a question’s answer is kept with a short slug.");
    i.has(x) && P("Each question keeps its answer under its own name."), i.add(x);
    const O = { qid: l, type: g, keyRef: x };
    return c.explain !== void 0 && (O.explain = ao(c.explain, Se.explain, "An explanation")), O;
  });
}
function is(e, t, n) {
  const r = Ce(n, "An answer is an object."), o = (l) => typeof l == "string" && e.lanes.includes(l) ? l : P("An answer names one of the question’s own columns."), i = (l) => typeof l == "string" && e.cards.includes(l) ? l : P("An answer names the question’s own answer chips.");
  if (t === "single" || t === "truefalse")
    return ge(r, ["lane"], "This answer"), { lane: o(r.lane) };
  if (t === "multi") {
    ge(r, ["lanes"], "This answer"), (!Array.isArray(r.lanes) || r.lanes.length < 1 || r.lanes.length > e.lanes.length) && P("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const l = r.lanes.map(o);
    return new Set(l).size !== l.length && P("Name each column once."), { lanes: l };
  }
  if (t === "order") {
    ge(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length !== e.cards.length) && P("An order answer lists every chip once, first to last.");
    const l = r.order.map(i);
    return new Set(l).size !== l.length && P("An order answer lists every chip once, first to last."), { order: l };
  }
  if (t === "sort") {
    ge(r, ["lanes"], "This answer");
    const l = Ce(r.lanes, "A sort answer puts every chip in one of the question’s columns.");
    Object.keys(l).length !== e.cards.length && P("A sort answer puts every chip in one of the question’s columns.");
    const m = {};
    for (const [h, g] of Object.entries(l)) m[i(h)] = o(g);
    return { lanes: m };
  }
  ge(r, ["pairs"], "This answer");
  const a = Ce(r.pairs, "A match answer pairs every chip with a column.");
  Object.keys(a).length !== e.cards.length && P("A match answer pairs every chip with a column.");
  const c = {};
  for (const [l, m] of Object.entries(a)) c[i(l)] = o(m);
  return { pairs: c };
}
function Pn(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
function md(e, t) {
  const n = Ce(t, "The answers are an object, by keyRef."), r = Pn(e) ?? P("This board is not a knowledge check: it has no answer rule."), o = {};
  for (const [i, a] of Object.entries(n)) {
    const c = r.questions.find((m) => m.keyRef === i) ?? P("No question on this board keeps its answer under " + i + ".");
    if (!Mn(c.type)) {
      o[i] = as(e, c, a);
      continue;
    }
    const l = e.quiz.questions.find((m) => m.qid === c.qid);
    o[i] = is(l, c.type, a);
  }
  return o;
}
function Ar(e, t) {
  const n = e.quiz ?? P("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && P("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = Ce(o, "A placement is an object.");
    ge(i, ["cardId", "laneId", "index"], "A placement");
    const a = Fe(i.cardId, "A placement names a chip by its ID."), c = Fe(i.laneId, "A placement names a column by its ID."), l = n.questions.find((h) => h.cards.includes(a)) ?? P("That chip is not an answer on this board.");
    r.has(a) && P("Place each chip once."), r.add(a), c !== n.tray && !l.lanes.includes(c) && P("That chip answers question " + (n.questions.indexOf(l) + 1) + ": put it in one of its columns.");
    const m = i.index === void 0 ? 0 : i.index;
    return (typeof m != "number" || !Number.isInteger(m) || m < 0 || m > 24) && P("A placement’s place is a whole number from 0 to 24."), { cardId: a, laneId: c, index: m };
  });
}
function wd(e, t) {
  const n = Ar(e, t), r = new Map(n.map((l) => [l.cardId, l])), o = e.cards.map((l) => r.has(l.id) ? { ...l, laneId: r.get(l.id).laneId } : { ...l }), i = (l, m) => r.has(l.id) ? r.get(l.id).index : 25 + m, a = o.map((l, m) => ({ card: l, i: m, r: i(l, m) })), c = e.lanes.flatMap((l) => a.filter((m) => m.card.laneId === l.id).sort((m, h) => m.r - h.r || m.i - h.i).map((m) => m.card));
  return { ...e, cards: c };
}
function gd(e, t) {
  const n = e.quiz ?? P("This board is not a knowledge check."), r = n.questions.find((m) => m.qid === t) ?? P("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((m) => o.has(m.id)).map((m) => {
    const h = r.lanes.indexOf(m.id);
    return h >= 0 && r.labels ? { ...m, label: r.labels[h] } : { ...m };
  }), a = new Set(r.cards), c = Pn(e), l = e.behaviour && c ? { ...e.behaviour, rules: e.behaviour.rules.map((m) => m.id === c.id ? { ...m, questions: c.questions.filter((h) => h.qid === t) } : m) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((m) => a.has(m.id)).map((m) => ({ ...m })),
    quiz: { ...n, questions: [{ ...r }] },
    ...l && { behaviour: l }
  };
}
const Je = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function yd(e, t, n) {
  return rl(e, { t: "placements", placements: t }, n);
}
function Xa(e, t, n) {
  const r = e.quiz ?? P("This board is not a knowledge check."), o = Pn(e) ?? P("This board is not a knowledge check: it has no answer rule."), i = Ar(e, t), a = new Map(i.filter((l) => l.laneId !== r.tray).map((l) => [l.cardId, l.laneId])), c = o.questions.map((l) => {
    const m = r.questions.find((S) => S.qid === l.qid), h = r.questions.indexOf(m) + 1, g = n[l.keyRef] ?? P("Question " + h + " has no answer kept yet. Ask an editor to set it.");
    Mn(l.type) || P("Question " + h + " is answered on its own board, not with chips in columns.");
    const b = is(m, l.type, g), C = {};
    let x = 0, O = 1, M = "";
    const L = m.cards.filter((S) => a.has(S));
    if (l.type === "single" || l.type === "truefalse") {
      const S = b.lane;
      for (const T of L) C[T] = a.get(T) === S;
      x = L.length && C[L[0]] ? 1 : 0, L.length || (M = "No answer yet.");
    } else if (l.type === "multi") {
      const S = new Set(b.lanes), T = new Set(L.map((H) => a.get(H)));
      O = m.lanes.length, x = m.lanes.filter((H) => T.has(H) === S.has(H)).length;
      for (const H of L) C[H] = S.has(a.get(H));
      const N = [...S].filter((H) => !T.has(H)).length, F = [...T].filter((H) => !S.has(H)).length;
      x < O && (M = [F && Je(F, "choice") + " should not be chosen", N && Je(N, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (l.type === "order") {
      const S = b.order;
      O = S.length, S.forEach((T, N) => {
        a.has(T) && (C[T] = a.get(T) === m.lanes[N], C[T] && (x += 1));
      }), x < O && (M = Je(x, "chip") + " of " + O + " in the right place.");
    } else if (l.type === "sort") {
      const S = b.lanes;
      O = m.cards.length;
      for (const T of m.cards)
        a.has(T) && (C[T] = a.get(T) === S[T], C[T] && (x += 1));
      x < O && (M = Je(x, "chip") + " of " + O + " sorted right.");
    } else {
      const S = b.pairs;
      O = m.cards.length;
      for (const T of m.cards)
        a.has(T) && (C[T] = a.get(T) === S[T], C[T] && (x += 1));
      x < O && (M = Je(x, "match", "matches") + " of " + O + " right.");
    }
    const u = x === O, A = [u ? "Question " + h + ": right." : "Question " + h + ": not quite. " + M, l.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: l.qid, type: l.type, correct: u, points: x, max: O, sentence: A, marks: C };
  });
  return { score: c.reduce((l, m) => l + m.points, 0), max: c.reduce((l, m) => l + m.max, 0), perQuestion: c };
}
function kd(e) {
  return e.score + " of " + e.max;
}
const yi = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function bd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? yi.right : yi.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
function vd(e) {
  return "Grades " + Je(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function xd(e, t, n) {
  const r = e.quiz;
  if (!r || r.mode !== "practice" || n.to === r.tray) return null;
  const o = r.questions.find((h) => h.cards.includes(n.card.id));
  if (!o) return null;
  const i = r.questions.indexOf(o) + 1, a = o.lanes.indexOf(n.to);
  if (a < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const c = o.labels?.[a] ?? e.lanes.find((h) => h.id === n.to)?.label ?? Za(a + 1), l = Pn(e)?.questions.find((h) => h.qid === o.qid), m = t.cards.filter((h) => h.id !== n.card.id && h.laneId === n.to && o.cards.includes(h.id));
  return l && (l.type === "order" || l.type === "single" || l.type === "truefalse") && m.length ? { sentence: c + " already holds an answer to question " + i + "." } : null;
}
const el = {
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
function tl(e, t) {
  return t === "place" ? e.axis?.mode === "place" ? null : "A timeline question is answered on a timeline: a board of kind axis that places chips." : t === "estimate" ? e.axis?.mode === "estimate" ? null : "An estimate is answered on an estimate board: a board of kind axis that takes a number." : t === "tree" ? e.kind === "nest" && e.nest?.layout === "tree" ? null : "A tree question is answered on a nested board drawn as a tree." : t === "slot" ? e.lanes?.some((n) => n.station) ? null : "A flow is answered on a board of stations (its slots)." : (e.cards?.length ?? 0) >= 2 ? null : "A ranking needs 2 or more cards to put in order.";
}
function nl(e, t) {
  e.length !== 1 && P("A timeline, estimate, ranking, tree or flow is one question on its own board.");
  const n = Ce(e[0], "A question is an object.");
  ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs", "at", "value", "parent", "slot"].some((a) => a in n) && P("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), ge(n, ["qid", "type", "keyRef", "explain"], "A question");
  const r = n.type;
  os.includes(r) && P(el[r] + " is not available yet.");
  const o = tl(t, r);
  o && P(o);
  const i = { qid: Fe(n.qid, "Question IDs are short alphanumeric slugs."), type: r, keyRef: Fe(n.keyRef, "Name where a question’s answer is kept with a short slug.") };
  return n.explain !== void 0 && (i.explain = ao(n.explain, Se.explain, "An explanation")), [i];
}
const tr = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : P(t), An = (e, t, n) => {
  const r = tr(t, n + " is a number.");
  return (r < e.min || r > e.max || e.scale === "log" && r <= 0) && P(n + " is on the axis, from " + e.min + " to " + e.max + "."), r;
}, ss = (e) => new Set((e.cards ?? []).map((t) => t.id));
function Sn(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function as(e, t, n) {
  const r = Ce(n, "An answer is an object."), o = ss(e), i = (m) => typeof m == "string" && o.has(m) ? m : P("An answer names the board’s own cards."), a = (m, h) => {
    const g = Ce(m, "A tolerance says how near counts: full and half.");
    ge(g, h ? ["kind", "full", "half"] : ["full", "half"], "A tolerance");
    const b = tr(g.full, "A tolerance’s full mark is a number."), C = tr(g.half, "A tolerance’s half mark is a number.");
    return (b < 0 || C < b) && P("A tolerance’s half mark is at least its full mark, and neither is below 0."), h && g.kind !== "ratio" && g.kind !== "abs" && P("A tolerance is ratio or abs."), h ? { kind: g.kind, full: b, half: C } : { full: b, half: C };
  };
  if (t.type === "place") {
    const m = e.axis ?? P("A timeline question needs its axis.");
    ge(r, ["at", "tolerance"], "This answer");
    const h = Ce(r.at, "A timeline answer gives each chip its true value."), g = Sn(e);
    Object.keys(h).length !== g.length && P("A timeline answer gives every chip its true value.");
    const b = { at: {} };
    for (const [C, x] of Object.entries(h))
      g.includes(C) || P("A timeline answer names the board’s own chips."), b.at[C] = An(m, x, "A chip’s true value");
    return r.tolerance !== void 0 && (b.tolerance = a(r.tolerance, !1)), b;
  }
  if (t.type === "estimate") {
    const m = e.axis ?? P("An estimate needs its axis.");
    ge(r, ["value", "tolerance"], "This answer");
    const h = { value: An(m, r.value, "The true number") };
    return r.tolerance !== void 0 && (h.tolerance = a(r.tolerance, !0)), h;
  }
  if (t.type === "rank") {
    ge(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length < 2 || r.order.length > Se.sortCards) && P("A ranking answer lists 2 to " + Se.sortCards + " cards, first to last.");
    const m = r.order.map(i);
    return new Set(m).size !== m.length && P("A ranking answer lists each card once."), { order: m };
  }
  if (t.type === "tree") {
    ge(r, ["parent"], "This answer");
    const m = Ce(r.parent, "A tree answer gives each card its parent.");
    Object.keys(m).length || P("A tree answer gives each card its parent.");
    const h = {};
    for (const [g, b] of Object.entries(m))
      i(g), b === g && P("A card does not sit under itself."), h[g] = b === null ? null : i(b);
    return ls(e, h) && P("A tree answer has no loops: a card is never under its own branch."), { parent: h };
  }
  ge(r, ["slot"], "This answer");
  const c = Ce(r.slot, "A flow answer gives each slot its card.");
  Object.keys(c).length || P("A flow answer gives each slot its card.");
  const l = {};
  for (const [m, h] of Object.entries(c))
    e.lanes?.some((g) => g.id === m && g.station) || P("A flow answer names the board’s own slots."), l[m] = i(h);
  return new Set(Object.values(l)).size !== Object.values(l).length && P("A flow answer puts each card in one slot."), { slot: l };
}
function ls(e, t) {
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
function ol(e) {
  return e.behaviour?.rules.find((n) => n.kind === "rangeWidth" && n.on) ?? null;
}
function Id(e, t) {
  if (Array.isArray(t)) return { t: "placements", placements: ki(e, t) };
  const n = Ce(t, "An answer is an object or a list of placements."), r = n.t;
  Ya.includes(r) || P("An answer is placements, values, ranges, order or parents.");
  const o = ss(e), i = (c, l = "An answer") => typeof c == "string" && o.has(c) ? c : P(l + " names the board’s own cards.");
  if (r === "placements")
    return ge(n, ["t", "placements"], "This answer"), { t: r, placements: ki(e, n.placements) };
  if (r === "values" || r === "ranges") {
    ge(n, ["t", "at"], "This answer");
    const c = e.axis ?? P("This board has no axis to place values on.");
    r === "values" && c.range && P("This estimate takes a range: a low and a high end."), r === "ranges" && (!c.range || c.mode !== "estimate") && P("This board takes values, not ranges.");
    const l = Ce(n.at, "Values are given by card.");
    Object.keys(l).length > 24 && P("Send up to 24 values.");
    const m = new Set(c ? (e.cards ?? []).map((b) => b.id).filter((b) => !Sn(e).includes(b)) : []);
    if (r === "values") {
      const b = {};
      for (const [C, x] of Object.entries(l))
        i(C), m.has(C) && P("That card is fixed on the axis."), b[C] = An(c, x, "A value");
      return { t: r, at: b };
    }
    const h = ol(e), g = {};
    for (const [b, C] of Object.entries(l)) {
      i(b), (!Array.isArray(C) || C.length !== 2) && P("A range is a low and a high end.");
      const x = C, O = An(c, x[0], "A range’s low end"), M = An(c, x[1], "A range’s high end");
      O > M && P("A range’s low end is at most its high end.");
      const L = ns(c, O, M);
      h?.min !== void 0 && L < h.min - 1e-9 && P("This range is narrower than the board allows."), h?.max !== void 0 && L > h.max + 1e-9 && P("This range is wider than the board allows: commit to a narrower band."), g[b] = [O, M];
    }
    return { t: r, at: g };
  }
  if (r === "order") {
    ge(n, ["t", "order"], "This answer"), (!Array.isArray(n.order) || n.order.length < 1 || n.order.length > 24) && P("A ranking lists 1 to 24 cards, first to last.");
    const c = n.order.map((l) => i(l, "A ranking"));
    return new Set(c).size !== c.length && P("A ranking lists each card once."), { t: r, order: c };
  }
  if (r === "parents") {
    ge(n, ["t", "parent"], "This answer");
    const c = Ce(n.parent, "A tree answer gives cards their parents.");
    Object.keys(c).length > 40 && P("Send up to 40 parents.");
    const l = {};
    for (const [m, h] of Object.entries(c))
      i(m, "A tree answer"), h === m && P("A card does not sit under itself."), l[m] = h === null ? null : i(h, "A tree answer");
    return ls(e, l) && P("A card can’t sit under its own branch."), { t: r, parent: l };
  }
  return P({ edges: "Connecting cards", points: "Placing cards on a 2 by 2", flags: "Flagging a picture", route: "Choosing a path" }[r] + " is not answered on a board yet.");
}
function ki(e, t) {
  if (e.quiz) return Ar(e, t);
  e.lanes.some((r) => r.station) || P("This board is not answered with placements."), (!Array.isArray(t) || t.length > 24) && P("Send up to 24 placements.");
  const n = /* @__PURE__ */ new Set();
  return t.map((r) => {
    const o = Ce(r, "A placement is an object.");
    ge(o, ["cardId", "laneId", "index"], "A placement");
    const i = Fe(o.cardId, "A placement names a card by its ID."), a = Fe(o.laneId, "A placement names a slot by its ID.");
    e.cards.some((l) => l.id === i) || P("That card is not on this board."), e.lanes.some((l) => l.id === a) || P("That slot is not on this board."), n.has(i) && P("Place each card once."), n.add(i);
    const c = o.index === void 0 ? 0 : o.index;
    return (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 24) && P("A placement’s place is a whole number from 0 to 24."), { cardId: i, laneId: a, index: c };
  });
}
const Do = (e) => Math.round(e * 1e3) / 1e3, bi = { place: ["values"], estimate: ["values", "ranges"], rank: ["order"], tree: ["parents"], slot: ["placements"] };
function rl(e, t, n) {
  const r = Array.isArray(t) ? { t: "placements", placements: t } : t, o = Pn(e) ?? P("This board is not a knowledge check: it has no answer rule.");
  if (r.t === "placements" && e.quiz && o.questions.every((a) => Mn(a.type))) return Xa(e, r.placements, n);
  const i = o.questions.map((a, c) => {
    const l = c + 1;
    rs(a.type) || P("Question " + l + " is answered with chips in columns.");
    const m = a.type;
    bi[m].includes(r.t) || P("Question " + l + " takes " + bi[m].join(" or ") + ", not " + r.t + ".");
    const h = n[a.keyRef] ?? P("Question " + l + " has no answer kept yet. Ask an editor to set it."), g = as(e, a, h), b = m === "place" ? il(e, r, g) : m === "estimate" ? ll(e, r, g) : m === "rank" ? dl(r, g) : m === "tree" ? ul(e, r, g) : fl(r, g), C = b.points >= b.max - 1e-9, O = [C ? "Question " + l + ": right." : b.points > 0 ? "Question " + l + ": close." : "Question " + l + ": not quite.", b.note, a.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim(), M = { qid: a.qid, type: m, correct: C, points: Do(b.points), max: b.max, sentence: O, marks: b.marks, partial: b.max ? Do(b.points / b.max) : 0 };
    return b.truth && (M.truth = b.truth), M;
  });
  return { score: Do(i.reduce((a, c) => a + c.points, 0)), max: i.reduce((a, c) => a + c.max, 0), perQuestion: i };
}
function il(e, t, n) {
  const r = e.axis, o = n.tolerance ?? { full: 0, half: 1 }, i = {}, a = {};
  let c = 0, l = 0, m = 0;
  const h = Object.keys(n.at);
  for (const C of h) {
    if (!(C in t.at)) {
      a[C] = "off";
      continue;
    }
    const x = ns(r, t.at[C], n.at[C]);
    a[C] = x <= o.full + 1e-9 ? "full" : x <= o.half + 1e-9 ? "half" : "off", i[C] = a[C] === "full", a[C] === "full" ? (c += 1, l++) : a[C] === "half" && (c += 0.5, m++);
  }
  const g = h.filter((C) => C in t.at).length, b = l === h.length ? "" : (g < h.length ? Je(h.length - g, "chip") + " not placed yet. " : "") + Je(l, "chip") + " of " + h.length + " on the spot" + (m ? ", " + m + " close" : "") + ".";
  return { points: c, max: h.length, note: b, marks: i, truth: { t: "values", at: { ...n.at }, close: a } };
}
function sl(e, t, n, r) {
  return t === "abs" ? Math.abs(n - r) : e.scale === "log" ? Math.max(n / r, r / n) - 1 : r === 0 ? Math.abs(n) : Math.abs(n - r) / Math.abs(r);
}
function al(e, t, n, r, o) {
  return t === "abs" ? r - n : e.scale === "log" ? r / n - 1 : o === 0 ? r - n : (r - n) / Math.abs(o);
}
function ll(e, t, n) {
  const r = e.axis, o = r.max - r.min, i = n.tolerance ?? (r.scale === "log" ? { kind: "ratio", full: 0.25, half: 1 } : { kind: "abs", full: o * 0.02, half: o * 0.1 }), a = Object.keys(t.at), c = a[0] ?? "guess";
  a.length > 1 && P("An estimate takes one answer.");
  const l = {};
  let m = 0, h = "", g = "off";
  if (!a.length) h = "No estimate yet.";
  else if (t.t === "values") {
    const b = t.at[c], C = sl(r, i.kind, b, n.value);
    g = C <= i.full + 1e-9 ? "full" : C <= i.half + 1e-9 ? "half" : "off", m = g === "full" ? 1 : g === "half" ? 0.5 : 0, h = g === "full" ? "Spot on." : g === "half" ? "Near, a little " + (b > n.value ? "high" : "low") + "." : "Your estimate was too " + (b > n.value ? "high" : "low") + ".", l[c] = g === "full";
  } else {
    const [b, C] = t.at[c], x = b <= n.value + 1e-9 && n.value <= C + 1e-9, O = al(r, i.kind, b, C, n.value), M = O <= i.full + 1e-9, L = i.kind === "ratio" && r.scale === "log" ? (1 + i.half) ** 2 - 1 : 2 * i.half, u = O <= L + 1e-9;
    g = x ? M ? "full" : u ? "half" : "off" : "off", m = g === "full" ? 1 : g === "half" ? 0.5 : 0, h = x ? M ? "Your range held the answer, and it was narrow: well calibrated." : u ? "Your range held the answer. Narrower next time?" : "Your range held the answer, but it was too wide to count. Commit to a narrower band." : "The answer was outside your range. Widen it when you are unsure.", l[c] = g === "full";
  }
  return { points: m, max: 1, note: h, marks: l, truth: { t: "values", at: { [c]: n.value }, close: { [c]: g } } };
}
function cl(e, t) {
  const n = new Map(e.map((o, i) => [o, i]));
  let r = 0;
  for (let o = 0; o < t.length; o++) for (let i = o + 1; i < t.length; i++) {
    const a = n.get(t[o]), c = n.get(t[i]);
    (a === void 0 || c === void 0 || a > c) && r++;
  }
  return r;
}
function dl(e, t) {
  const n = t.order.length, r = n * (n - 1) / 2, o = cl(e.order, t.order), i = r ? n * (1 - o / r) : n, a = e.order.filter((m) => t.order.includes(m)), c = {};
  a.forEach((m, h) => {
    c[m] = t.order[h] === m;
  });
  const l = o === 0 ? "" : Je(o, "pair") + " of " + r + " the other way round.";
  return { points: i, max: n, note: l, marks: c, truth: { t: "order", order: [...t.order] } };
}
function ul(e, t, n) {
  const r = (b) => b ? e.cards.find((C) => C.id === b)?.parentId ?? null : null, o = (b) => b === null ? null : b in t.parent ? t.parent[b] : r(b), i = (b) => b === null ? null : b in n.parent ? n.parent[b] : r(b), a = {};
  let c = 0, l = 0, m = 0;
  const h = Object.keys(n.parent);
  for (const b of h) {
    const C = o(b), x = n.parent[b];
    if (C === x) {
      c += 1, l++, a[b] = !0;
      continue;
    }
    b in t.parent && (a[b] = !1), C !== null && x !== null && (o(C) === x || C === i(x)) && (c += 0.5, m++);
  }
  const g = l === h.length ? "" : Je(l, "card") + " of " + h.length + " under the right parent" + (m ? ", " + m + " on the right branch" : "") + ".";
  return { points: c, max: h.length, note: g, marks: a, truth: { t: "parents", parent: { ...n.parent } } };
}
function fl(e, t) {
  const n = new Map(e.placements.map((l) => [l.cardId, l.laneId])), r = new Map(e.placements.map((l) => [l.laneId, l.cardId])), o = {};
  for (const l of e.placements) l.laneId in t.slot && (o[l.cardId] = t.slot[l.laneId] === l.cardId);
  const i = Object.keys(t.slot), a = i.filter((l) => r.get(l) === t.slot[l] && n.get(t.slot[l]) === l).length, c = a === i.length ? "" : Je(a, "slot") + " of " + i.length + " filled right.";
  return { points: a, max: i.length, note: c, marks: o, truth: { t: "slots", slot: { ...t.slot } } };
}
const hl = ["after-answer", "always", "host"], pl = ["counts", "distribution", "rank", "heat", "edges"];
function ml(e) {
  if (!hl.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function cs(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return wl(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: a, ...c } = n;
    return cs(c, t);
  }
  const r = Object.keys(n).find((a) => a !== "counts" && a !== "viewer");
  if (r) throw new Error("A tally does not take " + r + ".");
  if (n.viewer !== void 0 && n.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  const o = n.viewer === "host" ? { viewer: "host" } : {};
  if (n.counts === void 0) return o;
  if (!n.counts || typeof n.counts != "object" || Array.isArray(n.counts)) throw new Error("A tally counts by column.");
  const i = {};
  for (const [a, c] of Object.entries(n.counts)) {
    if (!t.includes(a)) throw new Error("A tally counts a column that is not on the board.");
    if (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 1e9) throw new Error("A tally counts whole numbers.");
    i[a] = c;
  }
  return { ...o, counts: i };
}
function wl(e) {
  const t = Object.keys(e).find((a) => !["as", "bins", "n", "median", "viewer"].includes(a));
  if (t) throw new Error("A distribution does not take " + t + ".");
  if (!Array.isArray(e.bins) || e.bins.length < 2 || e.bins.length > 40) throw new Error("A distribution has 2 to 40 bins.");
  const n = (a) => typeof a == "number" && Number.isInteger(a) && a >= 0 && a <= 1e9 ? a : (() => {
    throw new Error("A distribution counts whole numbers.");
  })(), r = e.bins.map(n), o = n(e.n);
  if (r.reduce((a, c) => a + c, 0) > o) throw new Error("A distribution’s bins hold at most everyone who answered.");
  const i = { as: "distribution", bins: r, n: o };
  if (e.median !== void 0) {
    if (typeof e.median != "number" || !Number.isFinite(e.median)) throw new Error("A distribution’s median is a number.");
    i.median = e.median;
  }
  if (e.viewer !== void 0 && e.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  return e.viewer === "host" && (i.viewer = "host"), i;
}
function Ad(e, t) {
  const n = ml(e.show);
  if (e.as === void 0 || e.as === "counts") return e.as === "counts" ? { show: n, as: "counts" } : { show: n };
  if (!pl.includes(e.as)) throw new Error("A tally shows counts or a distribution.");
  if (e.as === "distribution") {
    if (t !== "axis") throw new Error("A distribution is drawn under a line: it is for a timeline, an estimate or a spectrum.");
    return { show: n, as: "distribution" };
  }
  throw new Error("A tally as " + e.as + " is not available yet.");
}
function Sd(e) {
  return e.as === "distribution" ? e.show === "always" ? "Under the line, everyone’s answers show as a spread." : e.show === "host" ? "Only the host sees everyone’s answers as a spread under the line." : "Under the line, everyone’s answers show as a spread, once you have answered." : e.show === "always" ? "Each column shows what share of everyone chose it." : e.show === "host" ? "Only the host sees what share of everyone chose each column." : "Each column shows what share of everyone chose it, once you have answered.";
}
function gl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function ds(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function yl(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function kl(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((g) => g.kind === "write" && g.on).map((g) => g.card) ?? []), o = e.cards.filter((g) => g.laneId === t);
  if (r.size && o.length && o.every((g) => r.has(g.id))) return n ? "Your answer" : "";
  const i = gl(e);
  if (!i || t === e.quiz?.tray) return null;
  const a = e.tally?.viewer === "host";
  if (i.show === "host" && !a) return null;
  if (i.show === "after-answer" && !a && !ds(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: l } = yl(e), m = c[t] ?? 0, h = l ? Math.round(100 * m / l) : 0;
  return n ? h + " percent, " + m + " of " + l : h + "% · " + m;
}
const bl = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), nr = (e) => {
  const [t, n, r] = e.map(bl);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, vl = (e, t) => {
  const [n, r] = [nr(e), nr(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function us(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; nr(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(vl(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const vi = Object.freeze({
  backgroundColor: Wo.sticky.style.backgroundColor,
  textColor: Wo.sticky.style.foregroundColor,
  borderColor: us(Wo.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Cd = "#fffdf6", xl = 48, Rt = 44, vt = 4, xt = 40, Sr = 22, fs = 84, xi = (e) => Math.min(Rt, Math.max(Sr, Math.ceil(e * 1.45) + 14)), Cr = 98, Il = 88, Al = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function hs(e, t, n, r = 228, o = Sr, i = !0) {
  if (!i) {
    const h = Math.min(r, n), g = t + Cr - vt - o, b = { x: e + 8, y: t + 6, width: r, height: Math.max(xt, g - vt - (t + 6)) }, C = { x: e + 8 + Math.round((r - h) / 2), y: g, width: h, height: o };
    return { label: b, counter: C, strip: { x: e + 8, y: b.y + xt + vt, width: r, height: Rt } };
  }
  const a = { x: e + 8, y: t + 6, width: r - xl, height: xt }, c = a.y + a.height + vt, l = Math.min(fs, n), m = { x: e + 8 + r - Rt - vt - l, y: c + (Rt - o) / 2, width: l, height: o };
  return { label: a, counter: m, strip: { x: e + 8, y: c, width: r, height: Rt } };
}
function Sl(e, t, n, r = 228, o = Sr, i = xt) {
  const a = Math.min(fs, n), c = Math.max(xt, Math.min(i, Cr - 6 - vt)), l = { x: e + 8, y: t + 6, width: r - a - vt, height: c }, m = { x: e + 8 + r - a, y: t + 6 + Math.max(0, Math.round((xt - o) / 2)), width: a, height: o };
  return { label: l, counter: m, strip: { x: e + 8, y: l.y + xt + vt, width: r, height: Rt } };
}
function Cl(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function Ii(e, t, n, r) {
  for (let m = t; m > 11; m--) {
    const h = Math.max(1, Math.floor(n / (m * 0.55)));
    if (e.split(`
`).reduce((b, C) => b + Math.max(1, Math.ceil(C.length / h)), 0) * m * 1.3 <= r) return { text: e, fontSize: m };
  }
  const o = Math.min(t, 11), a = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= a) return { text: e, fontSize: o };
  const c = e.slice(0, Math.max(1, a - 1)), l = c.lastIndexOf(" ");
  return { text: (l > a / 2 ? c.slice(0, l) : c).trimEnd() + "…", fontSize: o };
}
function Od(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Ol(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), a = e.find((l) => l.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((l) => l.name === "caption-" + i) : void 0), c = a?.name.startsWith("lane-") ? e.find((l) => l.name === "caption-" + i && l.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...a && { label: r(a) }, ...c && { caption: r(c) } };
  }) };
}
const Tn = 5, ps = (e) => e.points ?? 1;
function or(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? ps(r) : 0), 0);
}
function Ml(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (l) => ({ laneId: l, label: e.lanes.find((m) => m.id === l)?.label ?? l, weight: or(e, l) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, a = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : a === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (a === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: a, score: i, words: c };
}
function Tl(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= Tn ? { label: n[1].trim(), weight: r } : { label: t };
}
const Md = {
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
    const a = /* @__PURE__ */ new Set([i.id]);
    let c = i.after;
    for (; c !== null; ) {
      if (a.has(c) || !r.has(c) || o.includes(i.id) && !o.includes(c)) return null;
      a.add(c), c = r.get(c).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: n, hung: o };
}
function Ll(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function Ld(e, t) {
  return Ll(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const ms = ["firstPrint", "secondPrint", "thirdPrint"], ws = {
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
  const n = { ...ws, route: t.route };
  for (const r of ms) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function $d(e = new URLSearchParams()) {
  const t = { ...ws };
  for (const r of ms) {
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
const El = ["answer", "arrive", "all-placed", "host"], _t = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), $l = /^[A-Za-z0-9][A-Za-z0-9_:.-]{0,127}$/;
function Pd(e) {
  if (!El.includes(e.after)) throw new Error("A reveal shows its notes after an answer, as a token arrives, once all are placed, or when the host says.");
  if (e.truth !== void 0 && typeof e.truth != "boolean") throw new Error("A reveal draws the truth or not: truth is true or false.");
  const t = { after: e.after };
  if (e.notes !== void 0 || e.truth !== !0) {
    if (!Array.isArray(e.notes) || e.notes.length < 1 || e.notes.length > _t.revealNotes)
      throw new Error("A reveal shows 1 to " + _t.revealNotes + " notes, or draws the truth.");
    const n = e.notes.map((r) => {
      if (typeof r != "string" || !$l.test(r)) throw new Error("A reveal names its notes by their IDs.");
      return r;
    });
    if (new Set(n).size !== n.length) throw new Error("A reveal names each note once.");
    t.notes = n;
  }
  return e.truth === !0 && (t.truth = !0), t;
}
function Rd(e, t) {
  if (typeof e.card != "string" || !t.cards.some((r) => r.id === e.card)) throw new Error("A write rule names a card that is on the board.");
  if (t.quiz?.questions.some((r) => r.cards.includes(e.card))) throw new Error("An answer chip moves; it is not written in. Name another card.");
  const n = e.maxChars;
  if (typeof n != "number" || !Number.isInteger(n) || n < _t.writeMin || n > _t.writeMax)
    throw new Error("A written answer has room for " + _t.writeMin + " to " + _t.writeMax + " characters.");
  if (e.private !== void 0 && typeof e.private != "boolean") throw new Error("A written answer is private or not.");
  return { card: e.card, maxChars: n, private: e.private !== !1 };
}
const Nl = (e, t) => e + " " + t + (e === 1 ? "" : "s");
function _d(e) {
  const t = e.after === "arrive" ? " until you arrive" : e.after === "all-placed" ? " until every chip is placed" : e.after === "host" ? " until the host shows " + (e.notes?.length === 1 && !e.truth ? "it" : "them") : " until you answer", n = e.notes?.length ? e.notes.length === 1 ? "One note stays hidden" : Nl(e.notes.length, "note") + " stay hidden" : "";
  return e.truth ? n ? n + t + "; then the true answers show beside yours." : "The true answers show beside yours" + (e.after === "answer" ? " once you answer" : t.replace(" until", " once")) + "." : n + t + ".";
}
function Wd(e, t) {
  const n = t.cards.find((o) => o.id === e.card), r = t.lanes.find((o) => o.id === n?.laneId)?.label;
  return (r ? "The card in " + r : "The card") + " is yours to write in, up to " + e.maxChars + " characters" + (e.private ? "; only you see it." : ".");
}
function Ai(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Jn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function Si(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, _t.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function Pl(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = Wl(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), _l(t), t;
}
function Rl(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function _l(e) {
  return e && Rl(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function Bo(e) {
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
function Wl(e) {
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
}, ql = "var(--slatebox-board-font, system-ui, sans-serif)", rr = "http://www.w3.org/2000/svg", Ci = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function ct(e, t, n) {
  const r = document.createElementNS(rr, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Ci(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Ci(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
const Oi = /* @__PURE__ */ new WeakMap();
function jl() {
  try {
    return !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  } catch {
    return !1;
  }
}
function Fo(e, t, n) {
  if (!n) return;
  const r = Oi.get(e) ?? /* @__PURE__ */ new Set();
  if (Oi.set(e, r), t.setAttribute("data-board-anim", n.kind), r.has(n.key) || (r.add(n.key), jl() || typeof t.animate != "function")) return;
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
function Jt(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, a = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const c = [];
  for (const l of t)
    if (l.t === "line") {
      const m = ct("line", {
        x1: l.x1,
        y1: l.y1,
        x2: l.x2,
        y2: l.y2,
        "stroke-width": l.width ?? 1,
        ...l.dash ? { "stroke-dasharray": l.dash } : {},
        ...l.role ? { "data-board-layer": l.role } : {}
      }, { stroke: l.color });
      e.appendChild(m), Fo(e, m, l.anim);
    } else if (l.t === "rect") {
      const m = ct("rect", {
        x: l.x,
        y: l.y,
        width: Math.max(0, l.w),
        height: Math.max(0, l.h),
        rx: l.rx ?? 0,
        ...l.opacity !== void 0 ? { opacity: l.opacity } : {},
        ...l.role ? { "data-board-layer": l.role } : {}
      }, { fill: l.color });
      e.appendChild(m), Fo(e, m, l.anim);
    } else if (l.t === "text") {
      const m = ct("text", {
        x: l.x,
        y: l.y,
        "font-size": l.size ?? 13,
        "text-anchor": l.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...l.bold ? { "font-weight": 600 } : {},
        ...l.role ? { "data-board-layer": l.role } : {},
        ...l.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: l.color, ...l.halo ? { stroke: l.halo } : {} });
      m.style.setProperty("font-family", l.font ?? ql), l.lines && l.lines.length > 1 ? l.lines.forEach((h, g) => {
        const b = ct("tspan", { x: l.x, dy: g ? l.lineHeight ?? Math.round((l.size ?? 13) * 1.25) : 0 });
        b.textContent = g < l.lines.length - 1 ? h + " " : h, m.appendChild(b);
      }) : m.textContent = l.text, e.appendChild(m);
    } else {
      if (l.unlink && n) {
        const { cardId: h, waitsOn: g, label: b } = l.unlink, C = g + ">" + h, x = r?.armed === C, O = ct("path", {
          d: l.d,
          fill: "none",
          "stroke-width": l.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": C,
          "aria-label": x ? b + ". " + (l.unlink.armed ?? "Tap again to remove it") + "." : b,
          role: "button",
          tabindex: 0,
          ...x ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: x ? Yt.refuse : "transparent" });
        let M = !1;
        O.addEventListener("pointerdown", (L) => {
          L.stopPropagation(), M = L.pointerType === "touch" || L.pointerType === "pen";
        }), O.addEventListener("click", (L) => {
          if (L.stopPropagation(), M && r && r.armed !== C) {
            r.arm(C);
            return;
          }
          r?.arm(null), n(h, g);
        }), O.addEventListener("keydown", (L) => {
          L.key !== "Enter" && L.key !== " " || (L.preventDefault(), L.stopPropagation(), n(h, g));
        }), O.addEventListener("focus", () => {
          O.style.setProperty("stroke", Yt.accept), O.setAttribute("opacity", "0.35");
        }), O.addEventListener("blur", () => {
          x || (O.style.setProperty("stroke", "transparent"), O.removeAttribute("opacity"));
        }), e.appendChild(O), c.push(O);
      } else if (l.pick && o) {
        const { key: h, label: g } = l.pick, b = ct("path", {
          d: l.d,
          fill: "none",
          "stroke-width": l.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": h,
          "data-board-pick": "",
          "aria-label": g,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        b.addEventListener("pointerdown", (C) => C.stopPropagation()), b.addEventListener("click", (C) => {
          C.stopPropagation(), o(h);
        }), b.addEventListener("keydown", (C) => {
          C.key !== "Enter" && C.key !== " " || (C.preventDefault(), C.stopPropagation(), o(h));
        }), b.addEventListener("focus", () => {
          b.style.setProperty("stroke", Yt.accept), b.setAttribute("opacity", "0.35");
        }), b.addEventListener("blur", () => {
          b.style.setProperty("stroke", "transparent"), b.removeAttribute("opacity");
        }), e.appendChild(b), c.push(b);
      }
      const m = ct(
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
      if (e.appendChild(m), Fo(e, m, l.anim), l.arrow) {
        const { x: h, y: g, angle: b } = l.arrow;
        e.appendChild(ct("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${h} ${g}) rotate(${b})`, "pointer-events": "none" }, { fill: l.color }));
      }
      if (l.unlink && r?.armed === l.unlink.waitsOn + ">" + l.unlink.cardId && l.arrow) {
        const h = l.arrow.note ?? { x: l.arrow.x - 6, y: l.arrow.y - 14 }, g = ct("text", {
          x: h.x,
          y: h.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Yt.refuse });
        g.textContent = l.unlink.armed ?? "Tap again to remove this link", e.appendChild(g);
      }
    }
  a && c.find((l) => l.getAttribute("data-board-link") === a)?.focus({ preventScroll: !0 });
}
function Mi(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function zl(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(rr, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(rr, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let a = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !a && i.parentNode === r && Mi(i) && r.appendChild(i);
  }) : null;
  c?.observe(r, { childList: !0 });
  let l = null, m;
  const h = {
    armed: null,
    arm(b) {
      clearTimeout(m), h.armed = b, b && (m = setTimeout(() => h.arm(null), 5e3), l?.[2].announce?.(l[2].boardFocused && l[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), l && g.draw(...l);
    }
  }, g = {
    draw(b, C, x) {
      if (a || !r) return;
      l = [b, C, x];
      const { origin: O } = x, M = t(C ?? b, x, b), L = (S) => S.t === "text" && (S.role === "clamp" || S.role === "refusal") || S.t === "rect" && !!S.role?.startsWith("grip-");
      for (const S of [o, i])
        S.setAttribute("transform", `translate(${O.x} ${O.y})`), S.toggleAttribute("data-workshop-focused", !!x.boardFocused);
      Jt(o, M.filter((S) => !L(S)), x.onUnlink, h, x.onPick), Jt(i, M.filter(L));
      const u = x.above && x.above.parentNode === r ? x.above : null, A = u ? u.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== u) && r.insertBefore(o, A === o ? o.nextSibling : A), i.firstChild && (i.parentNode !== r || Mi(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      a = !0, c?.disconnect(), clearTimeout(m), o.remove(), i.remove();
    }
  };
  return g;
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
}, Zn = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, Dl = (e) => e.replace(/\.$/, ""), Bl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Or(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return Fl(e);
  const t = [], n = Ml(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const a = i.severity === "warn" || void 0, c = (l) => t.push(a ? { ...l, warn: a } : l);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: Zn(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: Zn(e, i.into) + " needs " + (i.needs ?? []).map((l) => Bl[l] ?? l).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((l, m) => [r[m], l]) });
      else {
        const l = i.from, m = i.to.filter((h) => Math.abs(r.indexOf(h) - r.indexOf(l)) === 1).map((h) => [l, h]);
        c({ icon: "oneway", text: Zn(e, l) + " → " + i.to.map((h) => Zn(e, h)).join(" or ") + " only", seams: m });
      }
  }
  return t;
}
function Fl(e) {
  if (!$a()) return [];
  let t;
  try {
    t = je().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = Dl(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, a = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: a, text: Hl(o), ...i && { warn: i } });
  }
  return n;
}
function Hl(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const It = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function gs(e, t, n, r, o = 12) {
  const i = o / 12, a = (l) => l.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (m, h, g) => `A${+h * i} ${+g * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (m, h, g) => `${+(t + +h * i).toFixed(1)},${+(n + +g * i).toFixed(1)}`), c = (l, m = 1.6) => ({ t: "path", d: a(l), color: r, width: m * i });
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
function lo(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + It(e.text, 13 * t, n) + 10 * t);
}
function vn(e, t, n, r, o = {}) {
  const i = 24 * r, a = 10 * r, c = n.icon ? 17 * r : 0, l = o.width ?? lo(n, r, o.bold), m = o.ink ?? he.chipInk, h = [{
    t: "path",
    d: Mr(e, t, l, i, i / 2),
    color: n.warn ? he.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? he.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && h.push(...gs(n.icon, e + a, t + 6 * r, m, 12 * r));
  const g = o.width !== void 0 && !n.icon;
  return h.push({
    t: "text",
    x: g ? e + l / 2 : e + a + c,
    y: t + 16.5 * r,
    text: n.text,
    color: m,
    size: 13 * r,
    role: o.role ?? "legend",
    ...g && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), h;
}
const Gl = (e, t) => Math.round(24 * t + It(e.toUpperCase(), 13 * t, !0) * 1.22);
function Ti(e, t, n, r, o = ys) {
  return [
    { t: "path", d: Mr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...gs(e, t - 6, n - 6, o.badgeInk)
  ];
}
const ys = {
  title: he.title,
  chip: he.chip,
  chipInk: he.chipInk,
  kicker: he.focus,
  kickerInk: he.focusInk,
  badge: he.badge,
  badgeInk: he.badgeInk,
  badgeLine: he.badgeLine
};
function ir(e) {
  const t = e.appearance?.palette;
  if (!t) return ys;
  const n = Zi(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Ul = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function Ql(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), a = [];
  let c = "";
  for (const h of i) {
    const g = c ? c + " " + h : h;
    c && It(g, t, o) > n ? (a.push(c), c = h) : c = g;
  }
  if (c && a.push(c), a.length <= r) return a;
  const l = a.slice(0, r);
  let m = l[r - 1];
  for (; m.length > 1 && It(m + "…", t, o) > n; ) m = m.replace(/\s*\S+$/, "") || m.slice(0, -1);
  return l[r - 1] = m.replace(/[\s,.;:–-]+$/, "") + "…", l;
}
const Kl = "Preview · not added yet", Ln = 6, Yl = 2.5, sr = (e) => Math.round(Math.min(Ln, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, eo = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function ks(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Ln, Math.max(1, n.scale ?? 1)), a = i > Yl ? [] : Or(e), c = 18 * i, l = 30 * i, m = (Q, X) => {
    const Pe = (n.narrow && X <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (It(Q, 18 * X, !0) <= Pe) return Q;
    const ae = Math.max(3, Math.floor(Pe / (18 * X * 0.58)) - 1);
    return Q.slice(0, ae).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, h = e.callout, g = !h || !!h.text, b = Math.min(i, 1.6), C = 26 * b, x = Math.round(C * 1.24), O = 1.15 * b, M = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, L = h ? Ql(h.text ?? e.title, C, M, 4) : [], u = m(e.title, i), A = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), S = [], T = [g ? 2 + It(m(e.title, 1), 18, !0) + 14 : 2];
  n.narrow && a.length && (T[0] = 1 / 0, T.push(2));
  for (const Q of a) {
    const X = lo(Q, 1);
    let Pe = T.findIndex((ae) => ae + X <= A);
    Pe < 0 && (T.push(2), Pe = T.length - 1), S.push({ x: T[Pe], row: Pe, item: Q, width: X }), T[Pe] += X + 6;
  }
  const N = S.map((Q) => ({ x: r + Math.round(Q.x * i), row: Q.row, item: Q.item, width: lo(Q.item, i) })), F = !g && !N.length ? 0 : Math.max(1, ...N.map((Q) => Q.row + 1)), H = o - 14 * i - F * l, _ = 24 * O, D = h ? H - (F ? 6 * i : 0) - L.length * x - 10 * b - _ : H, te = h ? Gl(h.kicker, O) : 0, V = h ? r + 2 + Math.max(te, ...L.map((Q) => It(Q, C, !0))) : r, z = !!(n.focused || n.draft), G = n.narrow ? 8 : 16, Ie = z ? { x: r - G, y: D - 18 * i, width: t.width + 2 * G, height: o + t.height + G - (D - 18 * i) } : null, Ee = Math.max(i, n.tagScale ?? i), Ze = Ie ? Ie.y - 12 * Ee : D, Oe = Math.max(g ? r + 2 + It(u, c, !0) : r, V);
  return {
    k: i,
    tagK: Ee,
    legend: a,
    placed: N,
    rows: F,
    title: u,
    titleShown: g,
    titleY: H,
    titleSize: c,
    titleRight: Oe,
    rowH: l,
    frame: Ie,
    top: Ze,
    callout: h ? { kicker: h.kicker, y: D, kickerK: O, kickerH: _, kickerWidth: te, prompt: L, promptSize: C, promptLead: x, promptScale: b } : null
  };
}
function ar(e, t, n = {}) {
  const r = ks(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((h) => h.x + h.width)), a = o ? o.x : 0, c = r.top, l = Math.max(o ? o.x + o.width : t.width, i), m = o ? o.y + o.height : t.height;
  return { x: a, y: c, width: l - a, height: m - c };
}
function Li(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: a, titleShown: c, titleY: l, titleSize: m, rowH: h, frame: g, callout: b } = ks(e, t, n), C = t.x ?? 0, x = ir(e), O = [];
  if (g) {
    const M = Mr(g.x, g.y, g.width, g.height, 18);
    n.focused && O.push({ t: "path", d: M, color: he.focus, width: 12, strokeOpacity: 0.1, fill: he.focusTint, role: "focus-glow" }), O.push({
      t: "path",
      d: M,
      color: n.focused ? he.focus : he.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (b) {
    O.push(...vn(C + 2, b.y, { text: b.kicker.toUpperCase() }, b.kickerK, { fill: x.kicker, ink: x.kickerInk, bold: !0, role: "board-callout-kicker", width: b.kickerWidth }));
    const M = b.y + b.kickerH + 10 * b.promptScale + b.promptSize * 0.92;
    O.push({
      t: "text",
      x: C + 2,
      y: M,
      text: b.prompt.join(" "),
      lines: b.prompt,
      lineHeight: b.promptLead,
      color: x.title,
      size: b.promptSize,
      bold: !0,
      role: "board-callout",
      font: Ul
    });
  }
  c && O.push({ t: "text", x: C + 2, y: l + 19 * r, text: a, color: x.title, size: m, bold: !0, role: "board-title" });
  for (const M of i) O.push(...vn(M.x, l + M.row * h + 2 * r, M.item, r, { fill: x.chip, ink: x.chipInk }));
  if (g) {
    const M = g.y - 12 * o;
    if (n.focused) {
      const L = { text: "Editing" };
      O.push(...vn(g.x + 18, M, L, o, { fill: he.focus, ink: he.focusInk, bold: !0, role: "focus-tag" })), O.push(...vn(
        g.x + 18 + lo(L, o, !0) + 6 * o,
        M,
        { text: "Done" },
        o,
        { fill: he.halo, ink: he.focus, line: he.focus, bold: !0, role: "focus-done" }
      ));
    } else
      O.push(...vn(g.x + 18, M, { text: Kl }, o, { fill: he.previewFill, ink: he.previewInk, bold: !0, role: "draft-tag" }));
  }
  return O;
}
function Ei(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((a) => a.laneId === i);
  for (const i of Or(e)) {
    const a = i.lane ? o(i.lane) : void 0;
    if (a) {
      const { label: c, strip: l } = hs(a.x, a.y, 0);
      r.push(...Ti(i.icon, c.x + Rt / 2, l.y + l.height / 2, "badge-" + i.lane, ir(e)));
    }
    for (const [c, l] of i.seams ?? []) {
      const m = o(c), h = o(l);
      !m || !h || m.row !== h.row || r.push(...Ti(i.icon, (m.x + m.width + h.x) / 2, m.y + Cr + Il / 2, "seam-" + c + ">" + l, ir(e)));
    }
  }
  return r;
}
function Jl(e) {
  const t = Or(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const qd = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, $i = "http://www.w3.org/2000/svg";
function Ni(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function Zl(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS($i, "g") : null, r = typeof document < "u" ? document.createElementNS($i, "g") : null;
  for (const h of [n, r])
    h?.setAttribute("data-board-chrome", ""), h?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const a = (h) => ({ layout: h.layout, focused: h.focused, draft: h.draft, scale: h.scale, tagScale: h.tagScale, narrow: h.narrow, places: h.places, room: h.room }), c = (h, g) => {
    const b = ar(h.board, h.size, g);
    return { x: h.origin.x + b.x, y: h.origin.y + b.y, width: b.width, height: b.height };
  }, l = (h) => ({ ...a(h), focused: !1, draft: !1, scale: 1, tagScale: 1 }), m = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(h) {
      if (!i) return null;
      const g = Math.min(i.maxScale ?? Ln, sr(h));
      return c(i, { ...a(i), scale: g, tagScale: i.maxScale === 1 ? 1 : eo(h, !!(i.narrow && !i.draft), g) });
    },
    plainBox() {
      return i ? c(i, l(i)) : null;
    },
    paintPlain(h, g) {
      if (!i) return;
      const b = l(i);
      h.removeAttribute("data-workshop-focused"), Jt(h, Li(i.board, { width: i.size.width, height: i.size.height }, b)), g && (g.removeAttribute("data-workshop-focused"), Jt(g, Ei(i.board, b)));
    }
  };
  return Ni(e).add(m), {
    draw(h) {
      if (o || !t || !n || !r) return;
      i = h;
      const g = a(h);
      for (const x of [n, r])
        x.setAttribute("transform", `translate(${h.origin.x} ${h.origin.y})`), x.toggleAttribute("data-workshop-focused", !!h.focused), x.toggleAttribute("data-workshop-draft", !!h.draft), x.setAttribute("data-board-scope", h.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", Jl(h.board)), Jt(n, Li(h.board, { width: h.size.width, height: h.size.height }, g)), Jt(r, Ei(h.board, g));
      const b = n.querySelector('[data-board-layer="focus-done-box"]');
      if (b && h.onDone) {
        const x = h.onDone;
        b.setAttribute("role", "button"), b.setAttribute("tabindex", "0"), b.setAttribute("aria-label", "Done changing " + h.board.title), b.setAttribute("pointer-events", "all"), b.setAttribute("cursor", "pointer"), b.addEventListener("pointerdown", (O) => O.stopPropagation()), b.addEventListener("click", (O) => {
          O.stopPropagation(), x();
        }), b.addEventListener("keydown", (O) => {
          const M = O.key;
          M !== "Enter" && M !== " " || (O.preventDefault(), O.stopPropagation(), x());
        });
      }
      const C = h.under && h.under.parentNode === t ? h.under : null;
      C ? n.nextSibling !== C && t.insertBefore(n, C) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const h = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], g = h.length ? h : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let b = !1;
      for (const C of g)
        typeof C.animate == "function" && (C.style.setProperty("transform-box", "fill-box"), C.style.setProperty("transform-origin", "left center"), C.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), b = !0);
      return b;
    },
    destroy() {
      o = !0, Ni(e).delete(m), n?.remove(), r?.remove();
    }
  };
}
const lr = "handle-_link-", cr = "handle-_route-", En = 40, bs = 44;
function Ho(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(En, Math.ceil(bs / t)));
}
function vs(e) {
  if (e.startsWith(lr)) return { kind: "link", from: e.slice(lr.length) };
  if (e.startsWith(cr)) {
    const [t, n] = e.slice(cr.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const xs = (e) => !!e.lanes[0]?.station, At = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Tr(e) {
  const { places: t } = dt(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function Pi(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, a = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, l = a ? e.height / 2 / Math.abs(a) : 1 / 0, m = Math.min(c, l), h = Math.hypot(i, a) || 1;
  return { x: r + i * m + i / h * n, y: o + a * m + a / h * n };
}
function Is(e) {
  if (!xs(e)) return [];
  const t = Tr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const a = t.get(i);
        if (!a) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, l = { x: a.x + a.width / 2, y: a.y + a.height / 2 }, m = Pi(o, l, -8), h = Pi(a, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: m.x, y1: m.y, x2: h.x, y2: h.y });
      }
  }
  return n;
}
function Vl(e, t) {
  for (const [n, r] of Tr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function As(e, t, n = En) {
  if (!xs(e)) return [];
  const r = Tr(e), o = n / En, i = (c, l, m, h, g) => ({ options: {
    id: c,
    name: h,
    text: g ? "+" : "",
    xPos: t.x + l - n / 2,
    yPos: t.y + m - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: ft(n, n, n / 2),
    backgroundColor: g ? "#2f5fd0" : "#fffef8",
    foregroundColor: g ? "#ffffff" : "#2f5fd0",
    borderColor: g ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), a = [];
  for (const c of e.lanes) {
    const l = r.get(c.id);
    l && a.push(i(lr + c.id, l.x + l.width, l.y + l.height, "Draw a path from " + c.label, !0));
  }
  for (const c of Is(e))
    a.push(i(cr + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + At(e, c.from) + " to " + At(e, c.to), !1));
  return a;
}
function Xl(e, t) {
  const n = vs(t);
  return n ? n.kind === "link" ? `Draw a path from ${At(e, n.from)}: drag it onto another step.` : `End of the path from ${At(e, n.from)} to ${At(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function ec(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((a) => a.id === t.from);
  if (!r?.station || !e.lanes.some((a) => a.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${At(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((a) => a !== t.to) : r.station.next, i = e.lanes.map((a) => a.id === r.id ? { ...a, station: { ...a.station, next: [...o, n] } } : a);
  return { next: { ...e, lanes: i } };
}
function tc(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((c) => c.id === o.id)?.station?.next ?? [], a = o.station?.next ?? [];
    for (const c of i) a.includes(c) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: c } });
    for (const c of a) i.includes(c) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: c } });
  }
  return [...n, ...r];
}
function nc(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? En, i = Math.max(24, o * bs / En);
  for (const a of Is(e)) {
    const c = At(e, a.from) + " to " + At(e, a.to), l = `M ${a.x1} ${a.y1} L ${a.x2} ${a.y2}`, m = !r && t.picked === a.key;
    n.push(r ? { t: "path", d: l, color: "transparent", width: 3, hit: i, unlink: { cardId: a.to, waitsOn: a.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: l, color: m ? Yt.accept : "transparent", width: m ? 5 : 3, hit: i, pick: { key: a.key, label: "Path from " + c + (m ? ", selected" : "") } });
  }
  if (t.clamp) {
    const a = As(e, { x: 0, y: 0 }, o).find((m) => m.options.id === t.clamp.name)?.options, c = a ? a.xPos + o + 6 : 0, l = a ? a.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: l, text: t.clamp.text, color: Yt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let Ss = null;
const dr = /* @__PURE__ */ new Set();
function jd(e) {
  Ss = e;
  for (const t of dr) t();
}
const Ri = "#1f7a5c", _i = "#5b9a85", Go = "#c2410c", oc = "#a8761b", rc = {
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
}, Wi = { canMove: !1, canSelect: !1 }, Uo = "A card's line joins notes and cards on its own board.", xn = /* @__PURE__ */ new WeakMap();
function ic(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function zd(e, t, n = {}) {
  const r = _n(n.scope);
  let o = ie(t);
  const i = n.kit, a = (s) => !!de(s) && !i;
  if (a(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? zl(e, nc) : void 0), l = n.chrome === !1 ? null : Zl(e);
  let m = 1, h = 1, g = null, b = null, C = /* @__PURE__ */ new Set(), x = null, O = null;
  const M = !!n.draft, L = !!n.still, u = Number(n.chromeMaxScale), A = L ? 1 : Math.min(Ln, Math.max(1, Number.isFinite(u) ? u : Ln));
  let S = !!n.readOnly || M || L;
  const T = !!n.answering, N = (s) => !!o.quiz?.questions.some((d) => d.cards.includes(s)) || o.kind === "axis" && Sn(o).includes(s);
  let F = n.release ?? null;
  const H = n.earlier ?? null, _ = (s) => T && !!i?.cardOfPart && N(i.cardOfPart(o, s) ?? ""), D = (s) => T && Jn(o).has(s), te = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, d]) => [s, String(d)]));
  let V = S || a(o), z = !1;
  const G = /* @__PURE__ */ new Map(), Ie = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map(), Ze = /* @__PURE__ */ new Map(), Oe = /* @__PURE__ */ new Map();
  let Q = null, X = null, Pe = null, ae = null, pe = null;
  const Ae = /* @__PURE__ */ new Map(), on = /* @__PURE__ */ new Map(), Dt = /* @__PURE__ */ new Map();
  let ue = null, Me = null;
  function ot(s, d) {
    Me && clearTimeout(Me.timer), Me = { name: s, reason: d, timer: setTimeout(() => {
      Me = null, z || K(O ?? o);
    }, 3e3) };
  }
  let Ge = Promise.resolve(), Ve = null, ye = ji(n.layout), Te = ye;
  const Re = { ...n.style };
  let We = /* @__PURE__ */ new Map(), Bt = /* @__PURE__ */ new Set(), Wr = null, Ue = !1, Wn = n.controls ?? "off", Ct = null, ko = null;
  const qr = () => Ut();
  dr.add(qr);
  let rn = Ho(1), qn = null, sn = null, Ot = null, jn = !1;
  const _e = /* @__PURE__ */ new Map();
  at(o);
  const ee = n.origin ? { x: n.origin.x, y: n.origin.y } : ac(e), zn = r ? r + ":" : "", qe = (s) => Oe.get(s) ?? (zn ? s.startsWith(zn) ? s.slice(zn.length) : null : s), jr = (s) => Le(s)?.kind === "column" && !/^column-q-/.test(qe(s) ?? ""), Le = (s) => {
    const d = qe(s);
    return d === null ? null : ic(d);
  };
  function ve(s) {
    const d = Ze.get(s);
    if (d) return d;
    const f = zn + s;
    if (G.has(f) && !Oe.has(f) || !e.nodes.one?.(f)) return f;
    const w = Ks(f, (y) => !!e.nodes.one?.(y) || Oe.has(y));
    return Ze.set(s, w), Oe.set(w, s), console.warn(`WORKSHOP: the slate already has a note named "${f}". It stays the slate's own; the workshop draws its note as "${w}".`), w;
  }
  function an(s, d = 1) {
    let f = [];
    try {
      f = n.avoid?.() ?? [];
    } catch (w) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", w);
    }
    return f.length ? Gc(s, f, d) : { x: s.x, y: s.y };
  }
  function Vs(s) {
    if (!s?.dayWidth) return s;
    let d = [];
    try {
      d = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", p);
    }
    const { width: f, height: w } = i ? i.places(o, ye) : at(o);
    let y = 1 / 0;
    for (const p of d)
      [p.x, p.y, p.width, p.height].every(Number.isFinite) && p.x >= ee.x + f && p.y < ee.y + w && p.y + p.height > ee.y && (y = Math.min(y, p.x - 32 - ee.x));
    return Number.isFinite(y) ? { ...s, maxWidth: y } : s;
  }
  function Xs(s) {
    let d = [];
    try {
      d = n.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", f);
    }
    return d.some((f) => [f.x, f.y, f.width, f.height].every(Number.isFinite) && s.x < f.x + f.width && s.x + s.width > f.x && s.y < f.y + f.height && s.y + s.height > f.y);
  }
  function ea(s, d) {
    const f = [...xn.get(e) ?? []].filter((I) => I !== vo);
    if (!f.length) return null;
    const { id: w, note: y } = Xr(s, d), p = { id: w, options: y }, k = Yo(o, s).some((I) => o.cards.some((v) => v.id !== s && (v.id === I.parentId || v.id === I.childId)));
    for (const I of f) {
      let v = null;
      try {
        v = I.verdict(p, d);
      } catch (E) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", E);
      }
      if (v) return { board: I, ...v, reason: k ? Uo : v.reason };
    }
    return null;
  }
  function ta(s, d, f, w) {
    const { added: y, answer: p } = Fn(d, f, "", !0), k = an(f), I = () => {
      if (!y || e.nodes.one(y.id) !== y) return;
      let v;
      try {
        v = s.take(y, w, k);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const E = Math.round(k.x), $ = Math.round(k.y);
      y.position?.(E, $, () => e.updateSelectionResizeRotate?.(), void 0, bn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Bo({ ...y.options, x: E, y: $ })] });
    };
    !p || typeof p.then != "function" ? I() : p.then((v) => {
      v === !0 && !z && I();
    }, () => {
    });
  }
  const Xe = {
    governs(s) {
      if (G.get(s.id) !== s) return null;
      const d = Le(s.id)?.kind;
      return d === "card" && T && D(Le(s.id).key) ? { canMove: !1, canEditText: !V && !O, canConnect: !1, viewOnlyEdit: !0 } : d === "card" && T ? { canMove: !V && N(Le(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : d === "card" ? { canMove: !V, canEditText: !V && !O && o.kind !== "release-plan", canConnect: fn() } : d === "lane" ? { canMove: !1, canEditText: !V && !O && !T } : d === "handle" && T ? _(qe(s.id)) ? { canMove: !V && !O, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : Wi : d === "handle" ? { canMove: !V && !O && !T, canEditText: !1, ...!ye.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ye.narrow && { edgePan: !1 } } : Wi;
    },
    onStart(s, d) {
      const f = Le(s.id), w = { x: d.x - (s.options.x ?? 0), y: d.y - (s.options.y ?? 0) };
      if (f.kind === "handle") {
        const k = V || O ? null : i ? i.handleDrag(o, qe(s.id), w, ye) : Ia(qe(s.id));
        return k ? (me(), mt(), Me && (clearTimeout(Me.timer), Me = null), x = { name: qe(s.id), follow: k, last: null }, !0) : !1;
      }
      const y = f.key;
      if (V || O || !o.cards.some((k) => k.id === y) || T && !N(y)) return !1;
      me(), mt();
      let p = null;
      try {
        p = (i?.chooser ?? n.chooseCandidate)?.(o, y, w, ye) ?? null;
      } catch (k) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", k);
      }
      return Q = { cardId: y, evaluate: p, grab: w, outcome: { kind: "home" } }, K(o, { skip: y }), !0;
    },
    onMove(s, d) {
      if (x) {
        x.last = x.follow(wt(d)), K(x.last.next, { grip: x.name, layout: Vs(x.last.layout) }), J(n.onPreview, x.last.next === o ? null : x.last.next);
        return;
      }
      if (!Q) return;
      const f = Hr(Q.cardId, d, Q.evaluate);
      if (sc(f, Q.outcome)) return;
      Q.outcome = f;
      const w = f.kind === "candidate" ? f.next : null;
      K(w ?? o, { skip: Q.cardId }), J(n.onPreview, w);
    },
    onEnd(s, d) {
      if (x) {
        const { follow: k, name: I } = x, v = k(wt(d));
        if (x = null, J(n.onPreview, null), v.refusal) {
          ot(I, v.refusal), K(o), e.announce?.(v.refusal), J(n.onRefuse, { laneId: null, reason: v.refusal });
          const $ = v.override && qi(v.override.edit);
          $ && mn($, o.cards.find((W) => W.id === $)?.laneId ?? "", v.refusal, v.override);
        } else Gn(v.next, {}) || K(o);
        const E = Ro(o, qe(s.id));
        return E ? { accept: !0, settle: E } : { accept: !1 };
      }
      if (!Q) return { accept: !1 };
      const { cardId: f, evaluate: w } = Q, y = Hr(f, d, w), p = o.cards.find((k) => k.id === f);
      if (Q = null, J(n.onPreview, null), y.kind === "candidate" && i) {
        if (!Gn(y.next, { cardId: f, laneId: y.laneId }, f))
          return K(o, { skip: f }), { accept: !1 };
        y.said && (ot("card-" + f, y.said), e.announce?.(y.said));
        const k = Ro(o, qe(s.id));
        return k ? { accept: !0, settle: k } : { accept: !0 };
      }
      if (y.kind === "candidate") {
        o = y.next, K(o, { skip: f });
        const k = o.lanes.find((v) => v.id === y.laneId);
        e.announce?.(`${oe(p)} moved to ${k.label}. ${kt(o, k.id)}.`), J(n.onChange, Be(o), { cardId: f, laneId: y.laneId });
        const I = Ro(o, qe(s.id));
        return I ? { accept: !0, settle: I } : { accept: !0 };
      }
      if (y.kind === "refused") {
        const k = y.override ? y.override.to ?? i?.overrideWords?.(o, y.override.edit) : void 0;
        ga(oe(p), { cardId: f, laneId: y.laneId, reason: y.reason }, k ?? (i && y.laneId === p.laneId ? "there" : void 0)), y.near && ot("card-" + f, y.reason), i ? y.override && mn(f, y.laneId, y.reason, y.override) : y.near || mn(f, y.laneId, y.reason);
      } else if (y.kind === "outside" && Ko() && !rt() && !T) {
        const k = to(o, f);
        if (!k) {
          const I = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = ea(f, d);
          if (v?.reason)
            return K(o, { skip: f }), v.board.flash(v.laneId, v.reason), e.announce?.(`${oe(p)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), J(n.onRefuse, { cardId: f, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return ta(v.board, f, I, d), { accept: !0 };
          const E = Xs(I);
          return Fn(f, E ? an(I) : I, E ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        K(o, { skip: f }), e.announce?.(k), J(n.onRefuse, { cardId: f, laneId: null, reason: k });
      } else
        K(o, { skip: f }), y.kind === "outside" && (e.announce?.(`${oe(p)} was not dropped on a lane. It stays where it was.`), J(n.onRefuse, { cardId: f, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (x) {
        x = null, J(n.onPreview, null), K(o);
        return;
      }
      const d = Q && o.cards.find((f) => f.id === Q.cardId);
      Q = null, J(n.onPreview, null), K(o, { skip: Le(s.id)?.key }), d && e.announce?.(`Move cancelled. ${oe(d)} stays where it was.`);
    },
    onTextCommit(s, d, f) {
      const w = Le(s.id);
      if (w?.kind === "card" && D(w.key)) {
        if (V || O) return !1;
        const B = Jn(o).get(w.key), j = Si(B, d === Oo(w.key, !0) ? "" : d), re = te.get(w.key) ?? "";
        return j === re ? (K(o), !1) : (j ? te.set(w.key, j) : te.delete(w.key), e.announce?.(j ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), J(n.onChange, Be(o), { cardId: w.key, write: { cardId: w.key, text: j } }), K(o), Oo(w.key));
      }
      if (!w || V || O || T) return !1;
      const y = w.kind === "card" ? wr(o.cards.find((B) => B.id === w.key) ?? {}) : null;
      y && (d = d.split(`
`).filter((B) => B.trim() !== y).join(`
`));
      let p = d.replace(/\s+/g, " ").trim();
      const k = w.kind === "card" ? Jn(o).get(w.key) : void 0;
      k && (p = Si({ ...k, private: !1 }, p));
      const I = w.kind === "lane" ? o.lanes.find((B) => B.id === w.key)?.label : void 0;
      I && p.endsWith("…") && I !== p && I.startsWith(p.slice(0, -1).trimEnd()) && (p = I);
      const v = [], E = de(o), $ = E && w.kind === "card" ? ze(E).renamed(o, w.key, p) : null;
      $ && (p = $.label, v.push(...$.edits));
      const W = w.kind === "lane" ? { laneId: w.key, label: p } : { cardId: w.key, label: p };
      v.unshift(w.kind === "lane" ? { kind: "rename_lane", lane: { id: w.key }, label: p } : { kind: "rename_card", card: { id: w.key }, label: p });
      const Z = Ke(o, v);
      if ("refused" in Z) {
        const { reason: B } = Z.refused;
        return e.announce?.(`${f} keeps its name. ${B}`), J(n.onRefuse, { ...w.kind === "lane" ? { laneId: w.key } : { cardId: w.key }, rename: W, reason: B }), !1;
      }
      if (JSON.stringify(Z.workshop) === JSON.stringify(o))
        return K(o), !1;
      const q = w.kind === "card";
      return q && e.beginHostStep?.(), o = Z.workshop, w.kind === "card" && on.set(w.key, p), q && e.endHostStep?.(), K(o), e.announce?.($ ? Z.report.edits.map((B) => B.said).join(" ") : `${f} renamed to ${p}.`), J(n.onChange, Be(o), { rename: W, ...i ? { edits: v } : {} }), $ ? !1 : p;
    },
    onKeyDown(s, d) {
      const f = Le(s.id);
      if (V || O || Q || x || d.ctrlKey || d.metaKey || d.altKey) return !1;
      if (ae && (ae.node !== s.id || !["Enter", "Escape"].includes(d.key) && d.key.toLowerCase() !== ae.key) && Ur(), ae && d.key === "Escape")
        return d.preventDefault(), Ur(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (ae && d.key === "Enter") {
        d.preventDefault();
        const k = ae.choices[ae.at];
        return ae = null, J(n.onPreview, null), o = k.next, K(o), e.announce?.(k.done), J(n.onChange, Be(o), { ...f?.kind === "card" ? { cardId: f.key } : {}, edits: k.edits }), !0;
      }
      const w = i?.keyChoices?.(o, qe(s.id), d.key);
      if (w) {
        d.preventDefault();
        const k = [], I = [];
        for (const $ of typeof w == "string" ? [] : w) {
          const W = Ke(o, $.edits);
          "refused" in W ? I.push(`${$.said}: ${W.refused.reason}`) : k.push({ ...$, next: W.workshop, done: W.report.edits.map((Z) => Z.said).join(" ") });
        }
        if (!k.length)
          return e.announce?.(typeof w == "string" ? w : I.join(" ")), !0;
        const v = ae && ae.node === s.id ? (ae.at + 1) % k.length : 0;
        ae = { node: s.id, key: d.key.toLowerCase(), choices: k, at: v }, K(k[v].next), J(n.onPreview, k[v].next);
        const E = k.length > 1 ? ` (${v + 1} of ${k.length}). Press ${d.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${k[v].said}${E} Enter to make it, Escape to cancel.`), !0;
      }
      const y = i?.keyEdit?.(o, qe(s.id), { key: d.key, shiftKey: d.shiftKey });
      if (y) {
        d.preventDefault();
        const k = Ke(o, y);
        if ("refused" in k) {
          e.announce?.(k.refused.reason), J(n.onRefuse, { laneId: k.refused.laneId, ...f?.kind === "card" ? { cardId: f.key } : {}, reason: k.refused.reason });
          const I = y.length === 1 && k.refused.overridable ? qi(y[0]) : null;
          I && mn(I, o.cards.find((v) => v.id === I)?.laneId ?? "", k.refused.reason, { edit: y[0] });
        } else Gn(k.workshop, f?.kind === "card" ? { cardId: f.key } : {});
        return !0;
      }
      if (f?.kind !== "card") return !1;
      const p = o.cards.find((k) => k.id === f.key);
      if (!p) return !1;
      if (d.key === "ArrowLeft" || d.key === "ArrowRight")
        return d.preventDefault(), Gr(p.id, d.key === "ArrowLeft" ? -1 : 1), !0;
      if ((d.key === "ArrowUp" || d.key === "ArrowDown") && ra())
        return d.preventDefault(), Gr(p.id, d.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (X?.cardId !== p.id) return !1;
      if (d.key === "Enter") {
        d.preventDefault();
        const { laneId: k, next: I, spot: v } = X;
        if (X = null, k === null)
          return J(n.onPreview, null), Fn(p.id, v), !0;
        const E = o;
        o = I, K(o), pt(k), J(n.onPreview, null);
        const $ = o.lanes.find((W) => W.id === k);
        return e.announce?.(`${oe(p)} moved to ${$.label}. ${kt(o, k)}.`), J(n.onChange, Be(o), { cardId: p.id, laneId: k, ...i ? { edits: i.editsBetween(E, o) } : {} }), !0;
      }
      return d.key === "Escape" ? (d.preventDefault(), mt(), e.announce?.(`Move cancelled. ${oe(p)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((d) => G.get(d.id) === d).map((d) => d.id);
      jn = s.length === 1, G.clear(), Ie.clear(), Ee.clear(), _e.clear(), Ze.clear(), Oe.clear(), Q = null, X = null, K(O ?? o, { animate: !1 }), s.length === 1 && (Ge = Ge.then(() => {
        jn = !1;
        const d = G.get(s[0]);
        if (!z && d && !(e.getSelectedNodes?.() ?? []).length) {
          const f = () => e.selectNodes?.([d]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
        }
        Ft();
      }));
    }
  };
  Xe.onFreeMove = (s, d) => {
    if (!ln() || s.options?.isComment) return xo();
    const f = cn(d), w = dn(s), y = un(s), p = o.lanes.filter((v) => !y && $t(o, v.id, w) === null).map((v) => v.id), k = f && i?.noteUnder?.(o, wt(d), ye);
    k && (w.under = k), No(w, d);
    const I = f ? y ?? $t(o, f, w) : null;
    pe && pe.noteId === s.id && pe.laneId === f && pe.refusal === I || (pe = { noteId: s.id, laneId: f, refusal: I, open: p }, it());
  }, Xe.onFreeDrop = (s, d, f) => {
    if (xo(), !ln() || s.options?.isComment) return;
    const w = cn(d);
    if (!w) return;
    const y = dn(s), p = i?.noteUnder?.(o, wt(d), ye);
    p && (y.under = p), $o(y, d), No(y, d);
    const k = o.lanes.find((v) => v.id === w), I = un(s) ?? $t(o, w, y);
    return I ? (me(!1), ue = { laneId: w, reason: I, timer: setTimeout(() => me(), 1500) }, it(), e.announce?.(`${Io(y.label)} can't go in ${k.label}. ${I}`), J(n.onRefuse, { noteId: s.id, laneId: w, reason: I }), "refused") : (Co([{ node: s, offer: y, from: f }], w), "taken");
  }, Xe.onFreeGroupDrop = (s, d, f) => {
    if (xo(), !ln() || s.some((I) => I.options?.isComment)) return;
    const w = cn(d);
    if (!w) return;
    const y = o.lanes.find((I) => I.id === w), p = s.map((I) => ({ node: I, offer: $o(dn(I), d) })), k = aa(p, w);
    if (k) {
      me(!1), ue = { laneId: w, reason: k, timer: setTimeout(() => me(), 1500) }, it(), e.announce?.(`${Qr(p.map((I) => Io(I.offer.label)))} can't go in ${y.label}. ${k}`);
      for (const { node: I } of p) J(n.onRefuse, { noteId: I.id, laneId: w, reason: k });
      return "refused";
    }
    return Co(p.map((I, v) => ({ ...I, from: f?.[v] })), w), "taken";
  }, Xe.onFreeTextCommit = (s) => {
    if (!ln() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const d = s.options ?? {}, f = { x: (d.x ?? 0) + (d.width ?? 0) / 2, y: (d.y ?? 0) + (d.height ?? 0) / 2 }, w = cn(f);
    if (!w) return;
    const y = $o(dn(s), f), p = o.lanes.find((W) => W.id === w), k = un(s) ?? $t(o, w, y);
    if (!k) {
      Co([{ node: s, offer: y }], w);
      return;
    }
    me(!1), ue = { laneId: w, reason: k, timer: setTimeout(() => me(), 1500) }, it(), e.announce?.(`${Io(y.label)} can't go in ${p.label}. ${k} It is beside the board.`), J(n.onRefuse, { noteId: s.id, laneId: w, reason: k });
    const { width: I } = at(o), v = an({ x: ee.x + I + 32, y: d.y ?? ee.y, width: d.width ?? 0, height: d.height ?? 0 }), E = Math.round(v.x), $ = Math.round(v.y);
    s.position(E, $, () => e.updateSelectionResizeRotate?.(), void 0, bn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Bo({ ...s.options, x: E, y: $ })] });
  }, Xe.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...Ae], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Xe.onUndoRestore = (s, d) => {
    if (z) return;
    const f = new Map((s?.cards ?? []).map((p) => [p.id, p])), w = new Map(s?.pairs ?? []), y = (p) => Ae.get(p) ?? w.get(p) ?? p;
    for (const p of d.added) {
      const k = y(p), I = o.cards.find((E) => E.id === k);
      if (!I || f.has(k)) continue;
      o = ie({ ...o, cards: o.cards.filter((E) => E !== I), lines: Kt(o.lines, k, p) }), K(o);
      const v = J(n.onChange, Be(o), { cardId: k, cardToNote: { noteId: p }, via: "undo" });
      e.holdTrade?.(p, v), Qo(v);
    }
    for (const p of d.removed) {
      const k = y(p), I = f.get(k);
      if (!I || o.cards.some((j) => j.id === k)) continue;
      const v = (s?.lines ?? []).filter((j) => j.parentId === k || j.childId === k), E = yr(o, I), $ = {
        id: k,
        label: E,
        ...I.look ? { look: I.look } : {},
        ...I.asNote ? { asNote: I.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [I.laneId, ...o.lanes.map((j) => j.id)].find((j) => In(o, j, $));
      if (!W) {
        e.announce?.(`${oe(I)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = pa(In(o, W, $), k, s?.cards ?? []), k !== p && Ae.set(p, k), K(o);
      const Z = o.cards.findIndex((j) => j.id === k), q = o.cards.slice(Z + 1).find((j) => j.laneId === W)?.id, B = J(n.onChange, Be(o), { cardId: k, laneId: W, noteToCard: {
        noteId: p,
        label: E,
        ...I.look ? { look: I.look } : {},
        ...I.asNote ? { asNote: I.asNote } : {},
        ...q ? { before: q } : {},
        ...v.length ? { lines: Kt(v, k, p) } : {}
      }, via: "undo" });
      e.holdTrade?.(p, B), Qo(B);
    }
    for (const p of f.values()) {
      const k = o.cards.find((E) => E.id === p.id);
      if (!k || k.label === p.label || on.get(p.id) !== k.label) continue;
      const I = [{ kind: "rename_card", card: { id: p.id }, label: p.label }], v = Ke(o, I);
      "refused" in v || (o = v.workshop, on.set(p.id, p.label), K(o), e.announce?.(`${oe(k)} is called ${oe(p)} again.`), J(n.onChange, Be(o), { rename: { cardId: p.id, label: p.label }, ...i ? { edits: I } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && ha(s.lines);
  };
  let bo = !1;
  Xe.onNodeAdded = (s) => {
    z || G.get(s.id) === s || (Ai(o)?.notes?.includes(s.id) && (st.delete(s.id), queueMicrotask(() => {
      z || Promise.resolve(s.ready).then(() => {
        z || Mo(wn ?? o);
      }, () => {
      });
    })), !bo && (o.lines ?? []).some((d) => d.parentId === s.id || d.childId === s.id) && (bo = !0, queueMicrotask(() => {
      bo = !1, z || it();
    })));
  }, Xe.onLine = (s, d) => {
    z || queueMicrotask(() => {
      z || ua(s, d);
    });
  };
  const na = e.setDragPolicy(Xe), vo = {
    verdict(s, d) {
      if (!ln()) return null;
      const f = cn(d);
      if (!f) return null;
      const w = dn(s), y = i?.noteUnder?.(o, wt(d), ye);
      return y && (w.under = y), No(w, d), { laneId: f, laneLabel: o.lanes.find((p) => p.id === f).label, reason: un(s) ?? $t(o, f, w) };
    },
    take: (s, d, f) => Xe.onFreeDrop?.(s, d, f),
    flash(s, d) {
      z || !o.lanes.some((f) => f.id === s) || (me(!1), ue = { laneId: s, reason: d, timer: setTimeout(() => me(), 1500) }, it());
    }
  };
  xn.has(e) || xn.set(e, /* @__PURE__ */ new Set()), xn.get(e).add(vo);
  const oa = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    Ft(), si(), Wn === "selected" && Ut();
  }) : void 0;
  let Dn = null;
  const zr = (s) => {
    const f = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, w = f && G.has(f) ? ri(f) : null;
    w !== Dn && (Dn = w, si());
  };
  c && e.element?.addEventListener?.("pointerover", zr);
  const Dr = (s) => {
    if (X && mt(), b && !s?.target?.closest?.("[data-board-pick]") && (b = null, De && Tt(De), queueMicrotask(Ft)), sn = null, Ot && (clearTimeout(Ot), Ot = null), !s || z || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const d = new Set(o.lanes.map((p) => ve(se.lane(p.id))));
    if ((e.getSelectedNodes?.() ?? []).some((p) => !d.has(p?.id))) return;
    const f = o.lanes.flatMap((p) => [se.caption(p.id), se.column(p.id)]).map((p) => G.get(ve(p))).filter(Boolean), w = f.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), f, { padding: 0 }) : null, y = w ? Le(w.id) : null;
    y && (sn = { pointerId: s.pointerId, laneId: y.key, x: s.clientX, y: s.clientY });
  }, Br = (s) => {
    const d = sn;
    sn = null, !(!d || s.pointerId !== d.pointerId || Math.hypot(s.clientX - d.x, s.clientY - d.y) > 6) && (Ot = setTimeout(() => {
      if (Ot = null, z || Q || x || !o.lanes.some((w) => w.id === d.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const f = G.get(ve(se.lane(d.laneId)));
      f && e.selectNodes?.([f]);
    }, 350));
  }, Fr = () => {
    sn = null;
  };
  e.element?.addEventListener?.("pointerdown", Dr, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Br, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Fr, !0), ba(), K(o, { animate: !1 });
  function Hr(s, d, f) {
    const w = o.cards.find(($) => $.id === s);
    if (!w) return { kind: "outside" };
    if (i) {
      const $ = wt(d), W = i.refusalAt(o, s, Q?.grab ?? { x: 0, y: 0 }, $, ye);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: Z, height: q } = at(o), B = $.y >= 0 && $.y <= q;
      if (W?.override && B && ($.x < -40 || $.x > Z + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if ($.x < -40 || $.y < -40 || $.x > Z + 40 || $.y > q + 40) return { kind: "outside" };
      let j = o;
      try {
        j = f?.($) ?? o;
      } catch (re) {
        console.warn("WORKSHOP: the board kit's chooser threw", re);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((re) => re.id === s)?.laneId ?? w.laneId, next: j, ...W && { said: W.reason } };
    }
    const y = o.lanes.map(($) => G.get(ve(se.column($.id)))).filter(Boolean), p = e.hitTestNodes(d, y, { padding: 6 }), k = p ? Le(p.id).key : null;
    if (!k) return { kind: "outside" };
    if (k === w.laneId) return { kind: "home" };
    const I = Wt(o, s, k);
    if (!I) return { kind: "refused", laneId: k, reason: ut(o, s, k) ?? "That move is not available." };
    if (!f) return { kind: "candidate", laneId: k, next: I };
    let v = null;
    try {
      v = f({ x: d.x - ee.x, y: d.y - ee.y });
    } catch ($) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", $), { kind: "candidate", laneId: k, next: I };
    }
    const E = v?.cards.find(($) => $.id === s)?.laneId;
    return !v || !E || E === w.laneId ? { kind: "home" } : { kind: "candidate", laneId: E, next: v };
  }
  function ra() {
    return i ? !1 : new Set(dt(o, { layout: ye }).places.map((s) => s.row)).size > 1;
  }
  function Gr(s, d, f = !1) {
    const w = o.cards.find((q) => q.id === s), y = Di(o, s), p = X?.cardId === s && X.laneId === null ? X.side : void 0;
    if (p !== void 0) {
      if (f || d === p) return;
      const q = p > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (mt(), q.id === w.laneId) {
        pt(q.id, O ?? o), e.announce?.(`${oe(w)} is back in ${q.label}.`);
        return;
      }
      if (y.includes(q)) {
        const j = Wt(o, s, q.id);
        X = { cardId: s, laneId: q.id, next: j }, K(j), pt(q.id, j), J(n.onPreview, j), e.announce?.(`${oe(w)} to ${q.label}: ${kt(j, q.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = ut(o, s, q.id) ?? "That move is not available.";
      me(), ue = { laneId: q.id, reason: B, timer: setTimeout(() => me(), 1500) }, K(O ?? o), pt(q.id, O ?? o), e.announce?.(`${oe(w)} can't move to ${q.label}. ${B}`), J(n.onRefuse, { cardId: s, laneId: q.id, reason: B });
      return;
    }
    const k = X?.cardId === s ? X.laneId : w.laneId;
    let I;
    if (f) {
      const { places: q } = dt(o, { layout: ye }), B = q.find((j) => j.laneId === k);
      I = q.filter((j) => j.column === B.column && (j.row - B.row) * d > 0).sort((j, re) => (j.row - re.row) * d).map((j) => o.lanes.find((re) => re.id === j.laneId));
    } else {
      const q = o.lanes.findIndex((B) => B.id === k);
      I = d > 0 ? o.lanes.slice(q + 1) : o.lanes.slice(0, q).reverse();
    }
    const v = I[0] && !y.includes(I[0]) ? I[0] : null, E = v !== null && Pe?.cardId === s && Pe.laneId === v.id;
    if (Pe = null, v && !E) {
      const q = ut(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !V && !O && !rt() && !T && (i ? !("refused" in Ke(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : $n(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        me(), mt(), ue = { laneId: v.id, reason: q, timer: setTimeout(() => me(), 1500) }, K(O ?? o), pt(v.id, O ?? o), e.announce?.(`${oe(w)} can't move to ${v.label} by this board's rules. ${q} Move it anyway? Cancel, then press the arrow again to pass over it.`), Pe = { cardId: s, laneId: v.id }, mn(s, v.id, q, B);
        return;
      }
    }
    const $ = I.find((q) => y.includes(q)), W = v && $ ? `${oe(w)} can't go in ${v.label}: ${ut(o, s, v.id) ?? "that move is not available."} ` : "";
    if (me(), !$) {
      const q = I[0];
      if (!q) {
        if (!f && Ko()) {
          const j = to(o, s);
          if (j) {
            e.announce?.(j), J(n.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          ia(w, d);
          return;
        }
        e.announce?.(`${oe(w)} has no lane to move to on that side.`);
        return;
      }
      const B = ut(o, s, q.id) ?? "That move is not available.";
      ue = { laneId: q.id, reason: B, timer: setTimeout(() => me(), 1500) }, K(X?.next ?? O ?? o), pt(q.id, X?.next ?? O ?? o), e.announce?.(`${oe(w)} can't move to ${q.label}. ${B}`), J(n.onRefuse, { cardId: s, laneId: q.id, reason: B });
      return;
    }
    if ($.id === w.laneId) {
      mt(), pt($.id, O ?? o), e.announce?.(`${oe(w)} is back in ${$.label}.`);
      return;
    }
    const Z = Wt(o, s, $.id);
    X = { cardId: s, laneId: $.id, next: Z }, K(Z), pt($.id, Z), J(n.onPreview, Z), e.announce?.(`${W}${oe(w)} to ${$.label}: ${kt(Z, $.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function pt(s, d = o) {
    const f = i ? va(d, se.column(s)) : dt(d, { layout: ye, rows: ni() }).places.find((v) => v.laneId === s), w = e.canvas?.viewbox?.();
    if (!f || !w || !(w.width > 0) || !(w.height > 0)) return;
    const y = 16, p = (v, E, $, W) => E + y * 2 >= W || v - y < $ ? v - y - $ : v + E + y > $ + W ? v + E + y - ($ + W) : 0, k = p(ee.x + f.x, f.width, w.x, w.width), I = p(ee.y + f.y, f.height, w.y, w.height);
    (k || I) && e.panBy?.({ x: k, y: I });
  }
  function Ft() {
    if (!n.onSelect || jn) return;
    const s = z ? [] : e.getSelectedNodes?.() ?? [], d = s.length === 1 && G.get(s[0].id) === s[0] ? Le(s[0].id) : null;
    b && s.some((k) => !C.has(k.id)) && (b = null, De && Tt(De));
    const [f, w] = b ? b.split(">") : [], y = d?.kind === "card" ? { cardId: d.key } : d?.kind === "lane" ? { laneId: d.key } : f && w && !d ? { path: { from: f, to: w } } : null, p = y ? JSON.stringify(y) : null;
    p !== Wr && (Wr = p, J(n.onSelect, y));
  }
  function Ur() {
    ae && (ae = null, K(o), J(n.onPreview, null));
  }
  function mt() {
    X && (X = null, J(n.onPreview, null), K(O ?? o));
  }
  function ia(s, d) {
    const { width: f } = at(o), w = G.get(ve(se.card(s.id)))?.options, y = w?.width ?? 228, p = an({
      x: d > 0 ? ee.x + f + 32 : ee.x - y - 32,
      y: w?.y ?? ee.y,
      width: y,
      height: w?.height ?? 76
    }, d), k = Hi(o, s.id);
    X = { cardId: s.id, laneId: null, side: d, spot: p, next: o }, K(o), J(n.onPreview, k), e.announce?.(`${oe(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function rt() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function ln() {
    return !z && !V && !O && !Q && !rt() && !T && Ko();
  }
  function xo() {
    pe && (pe = null, z || it());
  }
  function cn(s) {
    const d = o.lanes.map((w) => G.get(ve(se.column(w.id)))).filter(Boolean), f = e.hitTestNodes(s, d, { padding: 6 });
    return f ? Le(f.id)?.key ?? null : null;
  }
  function dn(s) {
    const d = s.options ?? {}, f = Ts({
      backgroundColor: d.backgroundColor,
      textColor: d.fontColor,
      fontFamily: d.fontFamily,
      fontSize: d.fontSize,
      borderColor: d.borderColor,
      borderWidth: d.borderWidth
    }), w = String(d.text ?? ""), y = w.replace(/\s+/g, " ").trim(), p = {};
    w.trim() !== y && w.length <= 4e3 && (p.text = w.trim()), typeof d.shape == "string" && /^[a-z]{1,24}$/i.test(d.shape) && (p.shape = d.shape);
    for (const I of ["width", "height"]) Number.isFinite(d[I]) && d[I] >= 10 && d[I] <= 4e3 && (p[I] = Math.round(d[I]));
    if (hr(d.image)) {
      p.image = { src: d.image };
      for (const [I, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(d[v]) && d[v] >= 1 && d[v] <= 2e4 && (p.image[I] = d[v]);
    }
    d.link?.data && zi({ ...d.link.type ? { type: d.link.type } : {}, data: d.link.data, ...typeof d.link.show == "boolean" ? { show: d.link.show } : {} }) && (p.link = { ...d.link.type ? { type: d.link.type } : {}, data: d.link.data, ...typeof d.link.show == "boolean" ? { show: d.link.show } : {} });
    const k = sa(s);
    return { id: s.id, label: y, ...f ? { look: f } : {}, ...Object.keys(p).length ? { asNote: p } : {}, ...k.length ? { lines: k } : {} };
  }
  function sa(s) {
    const d = /* @__PURE__ */ new Map(), f = (w) => typeof w == "string" && !!G.get(w) && G.get(w) === e.nodes.one(w);
    for (const w of s.relationships?.getAssociations?.() ?? [])
      (w.targetPoint || !f(w.childId)) && d.set(w.id, hn(w));
    for (const w of e.nodes?.allNodes ?? [])
      if (!(w === s || f(w.id)))
        for (const y of w.relationships?.getAssociations?.() ?? [])
          y.childId === s.id && !y.targetPoint && d.set(y.id, hn(y));
    for (const w of Yo(o, s.id)) d.set(w.id, w);
    return [...d.values()];
  }
  function Qr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function aa(s, d) {
    for (const { node: p } of s) {
      const k = un(p);
      if (k) return k;
    }
    const f = o.lanes.find((p) => p.id === d), w = St(o, d);
    if (f.capacity !== void 0 && !f.station && w + s.length > f.capacity) {
      const p = f.capacity - w;
      return p > 0 ? `It has room for ${p} more ${p === 1 ? "card" : "cards"}.` : `It already holds ${w} of ${f.capacity} ${f.capacity === 1 ? "card" : "cards"}.`;
    }
    let y = o;
    for (const { offer: p } of s) {
      const k = $t(y, d, p);
      if (k) return k;
      y = In(y, d, p);
    }
    return null;
  }
  function un(s) {
    if (s.options?.image && !hr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const d = s.options?.link;
    return d?.data && !zi({ ...d.type ? { type: d.type } : {}, data: d.data }) ? "A note with this link stays a note." : la(s) ? Uo : null;
  }
  function Ht(s) {
    return !!s && G.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function la(s) {
    for (const d of s.relationships?.getAssociations?.() ?? [])
      if (!d.targetPoint && Ht(e.nodes.one(d.childId))) return !0;
    for (const d of e.nodes?.allNodes ?? [])
      if (!(d === s || !Ht(d))) {
        for (const f of d.relationships?.getAssociations?.() ?? []) if (f.childId === s.id && !f.targetPoint) return !0;
      }
    return !1;
  }
  const Io = (s) => s || "This note", oe = (s) => s.label || "The empty card", Kr = (s) => {
    const d = String(s ?? "").toLowerCase();
    return d === "" || d === "rectangle" || d === "roundedrectangle" ? null : rc[d] ?? "shape";
  }, Ao = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, Yr = (s) => {
    const d = s.flatMap((f) => {
      const w = Kr(f.asNote?.shape);
      return w ? [{ card: f, word: w }] : [];
    });
    if (!d.length) return "";
    if (s.length === 1) {
      const { word: f } = d[0];
      return f === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Ao(f)}: drag it off the board to get its ${f} back.`;
    }
    return " " + d.map(({ card: f, word: w }) => w === "shape" ? `${oe(f)} had its own shape` : `${oe(f)} was ${Ao(w)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, ca = (s) => {
    const d = Kr(s);
    return d ? d === "shape" ? " It has its shape back." : ` It is ${Ao(d)} again.` : "";
  };
  function fn() {
    return !z && !V && !O && !rt() && !T && Cc(o);
  }
  function hn(s) {
    const d = { id: s.id, parentId: s.parentId, childId: s.childId };
    for (const w of [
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
      const y = s[w];
      y != null && y !== "" && (d[w] = y);
    }
    for (const w of ["sourceAnchor", "targetAnchor"]) {
      const y = s[w];
      y && Number.isFinite(y.x) && Number.isFinite(y.y) && (d[w] = { x: y.x, y: y.y });
    }
    const f = s.targetPoint;
    return f && Number.isFinite(f.x) && Number.isFinite(f.y) && (d.targetPoint = { x: f.x, y: f.y }, delete d.targetAnchor), d;
  }
  function Jr(s, d) {
    const f = { ...s };
    return f.showParentArrow = d.showChildArrow ?? !0, f.showChildArrow = d.showParentArrow ?? !1, delete f.sourceAnchor, delete f.targetAnchor, d.targetAnchor && (f.sourceAnchor = d.targetAnchor), d.sourceAnchor && (f.targetAnchor = d.sourceAnchor), f;
  }
  function Zr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (G.get(s.id) === s) {
      const d = Le(s.id);
      return d?.kind === "card" && o.cards.some((f) => f.id === d.key) ? d.key : null;
    }
    return s.options?.isComment || Ht(s) ? null : s.id;
  }
  function So(s, d) {
    if (s.cards.some((w) => w.id === d)) {
      const w = G.get(ve(se.card(d)));
      return w?.relationships && w.svgGroup ? w : null;
    }
    const f = e.nodes.one(d);
    return f && G.get(d) !== f && !Ht(f) && f.svgGroup ? f : null;
  }
  function Vr(s) {
    const d = [];
    for (const f of s) {
      const w = e.nodes.one(f.parentId);
      if (!w?.relationships || G.get(w.id) === w || w.relationships.hasAssociationId?.(f.id)) continue;
      if (f.targetPoint) {
        const k = w.relationships.addFloatingAssociation(f.targetPoint, kn(f));
        d.push({ type: "addRelationship", data: { ...k } });
        continue;
      }
      const y = e.nodes.one(f.childId);
      if (!y || G.get(y.id) === y) continue;
      const p = w.relationships.addAssociation(y, kn(f));
      d.push({ type: "addRelationship", data: { ...p } });
    }
    return d;
  }
  function da(s) {
    const d = /* @__PURE__ */ new Set();
    for (const f of s.lines ?? []) {
      if (f.targetPoint) {
        const W = So(s, f.parentId);
        if (!W || G.get(W.id) !== W) continue;
        const Z = { ...f, parentId: W.id }, q = JSON.stringify(Z);
        d.add(f.id);
        const B = _e.get(f.id);
        if (B && B.key === q && B.holder === W && !B.other && W.relationships.hasAssociationId?.(f.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(f.id), W.relationships.addFloatingAssociation(f.targetPoint, kn(Z)), _e.set(f.id, { holder: W, other: null, swapped: !1, key: q });
        continue;
      }
      const w = So(s, f.parentId), y = So(s, f.childId);
      if (!w || !y || w === y) continue;
      const p = G.get(w.id) !== w, k = p ? y : w, I = p ? w : y, v = p ? Jr({ ...f, parentId: k.id, childId: I.id }, f) : { ...f, parentId: k.id, childId: I.id }, E = JSON.stringify(v);
      d.add(f.id);
      const $ = _e.get(f.id);
      $ && $.key === E && $.holder === k && $.other === I && k.relationships.hasAssociationId?.(f.id) || ($ && e.nodes.one($.holder.id) === $.holder && $.holder.relationships?.removeAssociation?.(f.id), k.relationships.addAssociation(I, kn(v)), _e.set(f.id, { holder: k, other: I, swapped: p, key: E }));
    }
    for (const [f, w] of [..._e])
      d.has(f) || (e.nodes.one(w.holder.id) === w.holder && w.holder.relationships?.hasAssociationId?.(f) && w.holder.relationships.removeAssociation(f), _e.delete(f));
  }
  function Bn(s) {
    const d = s.parentId ? e.nodes.one(s.parentId) : null, f = s.id ?? s.childId;
    !d?.relationships || !f || e.withPolicyAuthority(() => {
      (d.relationships.hasAssociationId?.(f) || !s.id) && d.relationships.removeAssociation(f);
    });
  }
  let pn = null;
  function ua(s, d) {
    if (s === "addRelationship") {
      if (_e.get(d?.id)?.holder.id === d?.parentId) return;
      const f = !!d?.targetPoint, w = e.nodes.one(d?.parentId), y = f ? null : e.nodes.one(d?.childId), p = Zr(w), k = f ? null : Zr(y);
      if (Ht(w)) return;
      const I = pn?.lineId === d?.id ? o.lines?.find((Z) => Z.id === d?.id) : void 0;
      I && (pn = null);
      const v = (Z) => {
        Bn(d), I && K(O ?? o), e.announce?.(Z), J(n.onRefuse, { reason: Z, laneId: null });
      };
      if (!fn()) {
        Bn(d), I && K(O ?? o);
        return;
      }
      if (Ht(y)) return v(Uo);
      if (!p || !k && !f) return v(I ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const E = f ? String(d.childId) : k;
      if (I) {
        const Z = o.cards.some((re) => re.id === p), q = !f && o.cards.some((re) => re.id === k);
        if (!Z && !q) return Mt({ remove: I.id });
        const B = { ...hn(d), id: I.id, parentId: p, childId: E }, j = Cn(o, B);
        if (j) return v(j);
        Bn(d), Mt({ set: B });
        return;
      }
      const $ = Bs(o, p, E, hn(d)), W = Cn(o, $);
      if (W) return v(W);
      Bn(d), Mt({ set: $ });
      return;
    }
    if (s === "removeRelationship") {
      const f = [..._e].find(([y, p]) => (y === d?.id || !d?.id && p.other?.id === d?.childId) && p.holder.id === d?.parentId)?.[0];
      if (!f) return;
      const w = _e.get(f);
      if (_e.delete(f), e.nodes.one(w.holder.id) !== w.holder || w.other && e.nodes.one(w.other.id) !== w.other || !fn())
        return fn() || z ? void 0 : K(O ?? o);
      pn = { lineId: f }, queueMicrotask(() => {
        z || pn?.lineId !== f || (pn = null, Mt({ remove: f }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const f of Array.isArray(d) ? d : [d]) {
        const w = [..._e].find(([$, W]) => $ === f?.associationId && W.holder.id === f?.id);
        if (!w) continue;
        const [y, p] = w, k = o.lines?.find(($) => $.id === y), I = p.holder.relationships?.getAssociations?.().find(($) => $.id === y);
        if (!k || !I) continue;
        if (!fn()) {
          K(O ?? o);
          continue;
        }
        const v = hn(I), E = p.swapped ? Jr({ ...v, id: k.id, parentId: k.parentId, childId: k.childId }, v) : { ...v, id: k.id, parentId: k.parentId, childId: k.childId };
        JSON.stringify(fa(E)) !== JSON.stringify(k) && (_e.set(y, { ...p, key: "" }), Mt({ set: E }));
      }
  }
  function fa(s) {
    return no({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Mt(s) {
    const d = o.lines?.find((I) => I.id === ("set" in s ? s.set.id : s.remove)), f = "set" in s ? no(o, s.set) : Gi(o, s.remove);
    if (!f || f === o) return;
    e.beginHostStep?.(), o = f, e.endHostStep?.(), K(O ?? o);
    const w = "set" in s ? s.set : d, y = [w.parentId, w.childId].map((I) => o.cards.find((v) => v.id === I)?.label ?? e.nodes.one(I)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), p = (I) => y[I] || (I === 1 && w.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? d ? `The line from ${p(0)} to ${p(1)} changed.` : w.targetPoint ? `${p(0)} has a line to a point on the canvas.` : `${p(0)} is joined to ${p(1)}.` : `The line from ${p(0)} to ${p(1)} was taken away.`);
    const k = J(n.onChange, Be(o), { line: s });
    Qo(k, () => {
      if (z || o !== f) return;
      const I = d ? no(o, d) : "set" in s ? Gi(o, s.set.id) : null;
      I && (o = I, K(O ?? o));
    });
  }
  function ha(s) {
    const d = new Map(s.map((w) => [w.id, w])), f = new Map((o.lines ?? []).map((w) => [w.id, w]));
    for (const w of f.keys()) d.has(w) || Mt({ remove: w });
    for (const [w, y] of d)
      JSON.stringify(f.get(w)) !== JSON.stringify(y) && Cn(o, y) === null && Mt({ set: y });
  }
  function Co(s, d) {
    let f = o;
    const w = /* @__PURE__ */ new Map(), y = s.map(({ node: v, offer: E, from: $ }) => {
      let W = E.lines;
      for (const [B, j] of w) W = Kt(W, B, j);
      f = In(f, d, { ...E, ...W ? { lines: W } : {} });
      const Z = f.cards[f.cards.length - 1];
      Z.id !== v.id && w.set(v.id, Z.id);
      const q = { ...v.options ?? {}, ...$ ? { x: $.x, y: $.y } : {} };
      return { node: v, card: Z, kept: q, lines: Kt(W ?? [], v.id, Z.id), under: E.under, day: E.day };
    });
    e.beginHostStep?.(), o = f;
    let p = o;
    for (const { node: v, card: E } of y)
      E.id !== v.id && Ae.set(v.id, E.id), Dt.set(ve(se.card(E.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Gt(() => e.removeNode(v.id));
    e.endHostStep?.(), K(o), ma(ve(se.card(y[0].card.id)));
    const k = y.length === 1 && Fi(o, y[0].card) === "" && y[0].card.label ? y[0].card : null;
    k && wa(ve(se.card(k.id)), k.label);
    const I = o.lanes.find((v) => v.id === d);
    e.announce?.(y.length === 1 ? `${oe(y[0].card)} is now a card in ${I.label}. ${kt(o, d)}.${Yr([y[0].card])}` : `${Qr(y.map(({ card: v }) => oe(v)))} are now cards in ${I.label}. ${kt(o, d)}.${Yr(y.map(({ card: v }) => v))}`);
    for (const { node: v, card: E, kept: $, lines: W, under: Z, day: q } of y) {
      const B = { cardId: E.id, laneId: d, noteToCard: {
        noteId: v.id,
        label: yr(o, E),
        ...Z && { under: Z },
        ...q !== void 0 && { day: q },
        ...E.look ? { look: E.look } : {},
        ...E.asNote ? { asNote: E.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, j = () => {
        o !== p || !o.cards.some((ce) => ce.id === E.id) || (o = ie({ ...o, cards: o.cards.filter((ce) => ce.id !== E.id), lines: Kt(o.lines, E.id, v.id) }), p = o, K(o));
      }, re = J(n.onChange, Be(o), B);
      e.holdTrade?.(v.id, re), ei(re, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!z) {
          if (j(), !e.nodes.one($.id)) {
            e.beginHostStep?.();
            const ce = Gt(() => e.addNode({ ...$ }));
            ce && (ce.announcedByCreator = !0), e.endHostStep?.();
            const gt = Kt(W, E.id, v.id).filter((fe) => !o.cards.some((ke) => ke.id === fe.parentId || ke.id === fe.childId));
            ce?.ready?.then?.(() => {
              z || Gt(() => Vr(gt));
            });
          }
          e.announce?.(`${oe(E)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        z || (j(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${oe(E)} on the board first.`));
      });
    }
  }
  function Xr(s, d) {
    const f = o.cards.find(($) => $.id === s), w = Ie.get(ve(se.card(s))) ?? {}, y = Cs(f), p = e.nodes.one(y) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : y, k = (Re.cornerRadius ?? 0) > 0, I = f.asNote, v = Fi(o, f), E = {
      id: p,
      x: Math.round(d.x),
      y: Math.round(d.y),
      width: I?.width ?? w.width ?? 228,
      height: I?.height ?? w.height ?? 76,
      text: v,
      shape: I?.shape ?? (k ? "roundedrectangle" : "rectangle"),
      backgroundColor: f.look?.backgroundColor ?? w.backgroundColor,
      fontColor: f.look?.textColor ?? w.foregroundColor,
      fontSize: f.look?.fontSize ?? w.fontSize,
      borderColor: f.look?.borderColor ?? w.borderColor,
      borderWidth: f.look?.borderWidth ?? w.borderWidth,
      ...f.look?.fontFamily ?? w.fontFamily ? { fontFamily: f.look?.fontFamily ?? w.fontFamily } : {}
    };
    I?.image && Object.assign(E, {
      image: I.image.src,
      ...I.image.width ? { imageOrigWidth: I.image.width } : {},
      ...I.image.height ? { imageOrigHeight: I.image.height } : {}
    }), I?.link && (E.link = { ...I.link });
    for (const $ of Object.keys(E)) E[$] === void 0 && delete E[$];
    return { id: p, note: E };
  }
  function Fn(s, d, f = "", w = !1) {
    const y = o.cards.find((fe) => fe.id === s), p = o.lanes.find((fe) => fe.id === y.laneId), k = o.cards.findIndex((fe) => fe.id === s), I = o.cards.slice(k + 1).find((fe) => fe.laneId === y.laneId)?.id, { id: v, note: E } = Xr(s, d), $ = y.asNote, W = Yo(o, s), { leave: Z } = Lc(o, s, v), q = Hi(o, s, v);
    e.beginHostStep?.(), o = q;
    const B = o;
    v !== s ? Ae.set(v, s) : Ae.delete(v);
    const j = Gt(() => e.addNode(E));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), K(o);
    const re = Promise.resolve(j?.ready).then(() => z || !j || e.nodes.one(v) !== j ? [] : Gt(() => Vr(Z))).catch(() => []);
    j?.ready?.then?.(() => {
      if (z || e.nodes.one(v) !== j) return;
      const fe = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(fe) : fe();
    }), w || e.announce?.(`${oe(y)} is now a note on the canvas.${f} ${p.label}: ${kt(o, p.id)}.${ca($?.shape)}`);
    const ce = () => {
      e.nodes.one(v) === j && (e.beginHostStep?.(), Gt(() => e.removeNode(v)), e.endHostStep?.());
    }, gt = J(n.onChange, Be(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, gt), ei(gt, () => {
      re.then((fe) => {
        j && e.nodes.one(v) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: Bo(j.options) } }, ...fe]);
      });
    }, () => {
      if (!z) {
        if (ce(), o === B && !o.cards.some((fe) => fe.id === s)) {
          const fe = {
            id: s,
            label: y.label,
            ...y.look ? { look: y.look } : {},
            ...y.asNote ? { asNote: y.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, ke = In(o, y.laneId, fe, I);
          ke && (o = ke, K(o));
        }
        e.announce?.(`${oe(y)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      z || (ce(), e.keepTrade?.(v), e.announce?.(`Someone else took ${oe(y)} off the lanes first.`));
    }), { added: j, answer: gt };
  }
  function pa(s, d, f) {
    const w = f.map((v) => v.id), y = w.indexOf(d), p = s.cards.find((v) => v.id === d);
    if (y < 0 || !p) return s;
    const k = s.cards.filter((v) => v !== p), I = k.findIndex((v) => w.indexOf(v.id) > y);
    return k.splice(I < 0 ? k.length : I, 0, p), ie({ ...s, cards: k });
  }
  function ma(s) {
    Ge = Ge.then(() => {
      const d = G.get(s);
      if (z || !d) return;
      const f = () => e.selectNodes?.([d]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
    });
  }
  function wa(s, d) {
    Ge = Ge.then(() => {
      const f = G.get(s);
      z || V || T || !f?.editor?.startInline || f.editor.startInline({ text: d, caret: "all" });
    });
  }
  function Gt(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function ei(s, d, f, w) {
    if (!s || typeof s.then != "function") return d();
    const y = s.then((p) => {
      p === !0 ? d() : p === !1 ? f() : p === "taken" && w();
    }, () => f());
    e.holdUntil?.(y);
  }
  function mn(s, d, f, w) {
    if (!n.confirmOverride || V || O || rt() || T) return;
    const y = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, p = (q, B) => {
      if (!w) {
        const re = $n(q, s, d, B);
        return re && { next: re };
      }
      const j = Ke(q, [{ ...w.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((re) => re.said).join(" ") };
    }, k = p(o, y);
    if (!k) return;
    const I = o.cards.find((q) => q.id === s), v = o.lanes.find((q) => q.id === d);
    if (!I) return;
    const E = k.next.cards.find((q) => q.id === s)?.override?.sentence ?? f, $ = w?.to ?? (w && i?.overrideWords?.(o, w.edit));
    let W;
    const Z = { cardId: s, laneId: d, card: I.label, lane: v?.label ?? "", reason: E, ...$ && { to: $ } };
    try {
      W = n.confirmOverride(Z);
    } catch (q) {
      console.error("WORKSHOP: confirmOverride threw", q);
      return;
    }
    Promise.resolve(W).then((q) => {
      if (q !== !0 || z || V || O || rt()) return;
      const B = o.cards.find((ce) => ce.id === s), j = B && p(o, { by: J(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !j) {
        e.announce?.(`${B ? oe(B) : "That card"} can't be moved ${$ ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = j.next, K(o), e.announce?.(j.said ?? `${oe(B)} moved to ${v?.label ?? ""} anyway. ${E}`);
      const re = o.cards.find((ce) => ce.id === s)?.laneId ?? d;
      J(n.onChange, Be(o), { cardId: s, laneId: re, override: !0, reason: E, ...w && { edits: [{ ...w.edit, override: !0 }] } });
    }, () => {
    });
  }
  function ga(s, d, f) {
    me(!1), ue = { laneId: d.laneId, reason: d.reason, timer: setTimeout(() => me(), 1500) }, K(o, { skip: d.cardId });
    const w = o.lanes.find((y) => y.id === d.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${f ?? "to " + (w?.label ?? "that lane")}. ${d.reason}`), J(n.onRefuse, d);
  }
  function me(s = !0) {
    ue && (clearTimeout(ue.timer), ue = null, s && !z && it());
  }
  function it() {
    K(Q && Q.outcome.kind === "candidate" ? Q.outcome.next : X?.next ?? O ?? o, { skip: Q?.cardId });
  }
  function Oo(s, d = !1) {
    const f = o.cards.find((w) => w.id === s)?.label ?? "";
    return d ? f : te.get(s) || f;
  }
  const st = /* @__PURE__ */ new Map();
  function Mo(s) {
    const d = Ai(s), f = new Set(z ? [] : d?.notes ?? []), w = T || V, y = s.kind === "axis" ? Sn(s).every((v) => s.cards.find((E) => E.id === v)?.at !== void 0) : s.quiz ? s.quiz.questions.every((v) => v.cards.every((E) => s.cards.find(($) => $.id === E)?.laneId !== s.quiz.tray)) : !0, p = d?.after === "host" ? !!F : d?.after === "all-placed" ? y : s.kind === "axis" ? Sn(s).some((v) => s.cards.find((E) => E.id === v)?.at !== void 0) && y : ds(s), k = [];
    for (const v of /* @__PURE__ */ new Set([...st.keys(), ...f])) {
      const E = e.nodes?.one?.(v);
      if (!E) {
        f.has(v) || st.delete(v);
        continue;
      }
      const $ = f.has(v) ? w ? p ? 1 : 0 : 0.55 : 1, W = st.get(v) ?? 1;
      $ !== W && (E.setNoteOpacity?.($, { duration: W === 0 && $ === 1 && !bn() ? 420 : 0 }), W === 0 && $ === 1 && k.push(String(E.options?.text ?? "").trim())), E.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", f.has(v)), f.has(v) ? st.set(v, $) : st.delete(v);
    }
    const I = k.filter(Boolean).join(" ");
    I && e.announce?.("Revealed: " + I);
  }
  function ti(s) {
    const d = ai(s, ni()), f = new Map(d.map((p) => [p.options.id, p.options]));
    if (T) for (const p of Jn(s).keys()) {
      const k = f.get(se.card(p));
      if (!k) continue;
      const I = te.get(p);
      if (k.text = Oo(p), k.textYAlign = I ? "top" : "middle", k.textXAlign = I ? "left" : "center", !I) {
        k.textOpacity = 0.62;
        continue;
      }
      delete k.textOpacity;
      const v = s.cards.find((ke) => ke.id === p), E = s.cards.filter((ke) => ke.laneId === v?.laneId), $ = Math.max(13, Math.min(Number(k.fontSize) || 15, Te.writeCardHeight ? 20 : 15)), W = Number(k.width) || 0, Z = Number(k.height) || 0, q = Math.max(1, Math.floor((W - 24) / ($ * 0.47))), B = I.split(/\s+/).reduce((ke, yn) => {
        const _o = ke[ke.length - 1];
        return _o && (_o + " " + yn).length <= q ? ke[ke.length - 1] = _o + " " + yn : ke.push(yn), ke;
      }, []).reduce((ke, yn) => ke + Math.max(1, Math.ceil(yn.length / q)), 0), j = Math.ceil(B * $ * 1.3 + 24);
      if (k.fontSize = $, j <= Z || E[E.length - 1]?.id !== p) continue;
      const re = (ke) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(ke ?? ""))?.[1] ?? 0);
      k.height = j, k.vectorPath && (k.vectorPath = ft(W, j, re(k.vectorPath)));
      const ce = v && f.get(se.column(v.laneId));
      if (!ce) continue;
      const gt = Number(k.yPos) + j + 10, fe = Number(ce.yPos);
      gt > fe + Number(ce.height) && (ce.height = gt - fe, ce.vectorPath && (ce.vectorPath = ft(Number(ce.width), ce.height, re(ce.vectorPath))));
    }
    const w = (p, k, I, v = !1) => {
      const E = f.get(se.column(p));
      E && (E.borderColor = k, E.borderWidth = I, delete E.borderStyle);
      const $ = v && f.get(se.lane(p));
      $ && ($.borderColor = k, $.borderWidth = I);
    }, y = Q?.cardId ?? X?.cardId;
    if (We = /* @__PURE__ */ new Map(), y) {
      const p = o.cards.find((v) => v.id === y)?.laneId, k = Di(o, y);
      if (!i || i.laneCues)
        for (const v of k) v.id !== p && (w(v.id, _i, 2), We.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!k.includes(v)) {
          const E = f.get(se.column(v.id));
          E && (E.backgroundColor = "#e9e8e2"), We.set(v.id, "closed");
        }
      }
      const I = Q ? Q.outcome : X?.laneId ? { kind: "candidate", laneId: X.laneId } : null;
      I?.kind === "candidate" && (w(I.laneId, Ri, 3, !0), We.set(I.laneId, "over")), I?.kind === "refused" && (w(I.laneId, Go, 3), We.set(I.laneId, "refused"));
    }
    if (pe && !y) {
      for (const p of pe.open) p !== pe.laneId && (w(p, _i, 2), We.set(p, "open"));
      pe.laneId && !pe.refusal && (w(pe.laneId, Ri, 3, !0), We.set(pe.laneId, "over")), pe.laneId && pe.refusal && (w(pe.laneId, Go, 3), We.set(pe.laneId, "refused"));
    }
    if (X?.laneId === null && X.spot) {
      const p = f.get(se.card(X.cardId));
      p && (p.xPos = X.spot.x, p.yPos = X.spot.y);
    }
    if (ue) {
      We.set(ue.laneId, "refused"), w(ue.laneId, Go, 3, !0);
      const p = f.get(se.caption(ue.laneId));
      if (p && (p.text = ue.reason, p.foregroundColor = "#b42318", !i)) {
        const k = f.get(se.column(ue.laneId));
        k && (p.xPos = k.xPos + 6, p.width = k.width - 12, p.height = 30, p.vectorPath = ft(p.width, 30, 0), p.backgroundColor = "transparent");
      }
    }
    if (Bt = /* @__PURE__ */ new Set(), O && s === O) {
      const p = (I, v) => JSON.stringify(I) === JSON.stringify(v), k = (I) => {
        const v = f.get(I);
        v && (v.borderStyle = "dashed", v.borderColor = oc, v.borderWidth = 2, Bt.add(ve(I)));
      };
      for (const I of s.cards) p(I, o.cards.find((v) => v.id === I.id)) || k(se.card(I.id));
      for (const I of s.lanes) p(I, o.lanes.find((v) => v.id === I.id)) || k(se.lane(I.id));
    }
    for (const p of d) {
      p.options.id = ve(p.options.id);
      for (const k of p.relationships.associations)
        k.parentId = ve(k.parentId), k.childId = ve(k.childId);
    }
    return d;
  }
  function ni() {
    return Q || X ? o.lanes.map((s) => o.cards.filter((d) => d.laneId === s.id).length) : void 0;
  }
  function K(s, d = {}) {
    if (z) return;
    Te = d.layout ?? ye, Ve = { model: s, skip: d.skip, grip: d.grip, animate: d.animate !== !1 };
    const f = ti(s), w = [];
    for (const { options: p } of f) {
      const k = p.id;
      if (G.has(k)) continue;
      const I = Dt.get(k);
      Dt.delete(k);
      const v = I && d.animate !== !1 && !bn() ? { ...p, xPos: I.x, yPos: I.y } : p, E = e.nodes.add(Pl(v));
      G.set(k, E), Ie.set(k, { ...v }), E.ready && w.push(E.ready.then(() => {
        if (G.get(k) !== E) return;
        E.applyGovernance?.(), jr(k) && E.toBack?.(!1), Le(k)?.kind === "handle" && E.svgGroup?.front?.();
        const $ = li(Ve?.model ?? s, k);
        $ && E.svgGroup?.node?.setAttribute("aria-label", $);
      }).catch(() => {
      }));
    }
    const y = Ve;
    Ge = Promise.all([Ge, ...w]).then(() => {
      z || Ve !== y || ya(ti(y.model), y);
    }).catch((p) => console.warn("WORKSHOP: could not draw the workshop", p));
  }
  function ya(s, d) {
    const f = new Set(s.map((y) => y.options.id)), w = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [p, k] of [...G]) {
        if (f.has(p)) continue;
        for (const [v, E] of [...Ee])
          E.parentId !== p && E.childId !== p || (E.parent.relationships?.removeAssociation(v), Ee.delete(v));
        e.deselectNode?.(k), k.editor?.cancelInline?.(), G.delete(p), Ie.delete(p);
        const I = Oe.get(p);
        I && (Oe.delete(p), Ze.delete(I)), e.nodes.remove(p);
      }
      for (const { options: p } of s) {
        const k = p.id, I = G.get(k);
        if (!I?.svgGroup) continue;
        const v = Ie.get(k) ?? {}, E = I.editor?.isInlineEditing?.();
        (p.fontSize !== v.fontSize || p.foregroundColor !== v.foregroundColor || p.fontWeight !== v.fontWeight || p.textOpacity !== v.textOpacity || p.textYAlign !== v.textYAlign || p.textXAlign !== v.textXAlign) && (I.options.fontSize = p.fontSize, I.options.fontColor = p.foregroundColor, I.options.fontWeight = p.fontWeight, p.textOpacity !== v.textOpacity && (I.options.textOpacity = p.textOpacity ?? 1), p.textYAlign !== v.textYAlign && (I.options.textYAlign = p.textYAlign), p.textXAlign !== v.textXAlign && (I.options.textXAlign = p.textXAlign ?? "center"), I.applyTextStyle?.()), (p.width !== v.width || p.height !== v.height) && (p.vectorPath ? (I.options.width = p.width, I.options.height = p.height, I.setShape?.(I.options.shape, p.vectorPath), jr(k) && I.toBack?.(!1)) : I.setSize?.(p.width, p.height)), p.text !== v.text && !E && I.setText?.(p.text), p.backgroundColor !== v.backgroundColor && I.setColors?.(p.backgroundColor), (p.borderColor !== v.borderColor || p.borderWidth !== v.borderWidth || p.borderStyle !== v.borderStyle) && (I.options.borderColor = p.borderColor, I.options.borderWidth = p.borderWidth, I.options.borderStyle = p.borderStyle, I.applyBorder?.());
        const $ = p.xPos !== v.xPos || p.yPos !== v.yPos || Math.abs((I.options.x ?? 0) - p.xPos) > 0.5 || Math.abs((I.options.y ?? 0) - p.yPos) > 0.5;
        if (k !== (d.skip && ve(se.card(d.skip))) && k !== (d.grip && ve(d.grip)) && $) {
          const q = d.animate && !bn() ? 180 : 0, B = w.includes(I) ? () => {
            !z && G.get(k) === I && (e.getSelectedNodes?.() ?? []).includes(I) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && q && w.length === 1 && I.resizeRotate?.disable?.(), I.position(p.xPos, p.yPos, B, void 0, q);
        }
        const W = li(d.model, k);
        W && I.svgGroup.node.getAttribute("aria-label") !== W && I.svgGroup.node.setAttribute("aria-label", W), Bt.has(k) ? I.svgGroup.node.setAttribute("data-workshop-proposed", "") : I.svgGroup.node.removeAttribute("data-workshop-proposed"), I.svgGroup.node.toggleAttribute?.("data-workshop-focused", Ue), I.svgGroup.node.toggleAttribute?.("data-workshop-draft", M);
        const Z = Le(k);
        if (Z?.kind === "column") {
          const q = We.get(Z.key);
          q ? I.svgGroup.node.setAttribute("data-workshop-drop", q) : I.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Z?.kind === "handle" && I.svgGroup.front?.(), Ie.set(k, { ...p });
      }
      const y = /* @__PURE__ */ new Map();
      for (const p of s) for (const k of p.relationships.associations) y.set(k.id, k);
      for (const [p, k] of [...Ee])
        y.has(p) && G.get(k.parentId) === k.parent && G.get(k.childId) === k.child || (k.parent.relationships?.removeAssociation(p), Ee.delete(p));
      for (const [p, k] of y) {
        if (Ee.has(p)) continue;
        const I = G.get(k.parentId), v = G.get(k.childId);
        !I?.relationships || !v?.svgGroup || (I.relationships.addAssociation(v, kn(k)), Ee.set(p, { parentId: k.parentId, childId: k.childId, parent: I, child: v }));
      }
      da(d.model);
    }), Tt(d.model), wn = d.model, Lo(), Mo(d.model), e.notifyNodeChanged?.();
  }
  let wn = null;
  function gn() {
    return !!Te.narrow || Te.lanesPerRow === 1;
  }
  function To() {
    let s;
    try {
      s = Hc(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: Te, focused: Ue, draft: M, scale: m, tagScale: h, narrow: gn(), room: s };
  }
  function oi() {
    if (A === 1) return [1, 1];
    const s = Po(), d = Math.min(A, sr(s));
    return [d, Math.round(eo(s, gn() && !M, d) * 20) / 20];
  }
  function Lo() {
    if (!l || z) return;
    [m, h] = oi();
    const s = wn ?? o, d = i ? i.places(s, Te) : dt(s, { layout: Te }), f = i || s.lanes[0]?.station ? void 0 : d.places;
    let w = null;
    for (const k of G.values()) {
      const I = k.svgGroup?.node;
      I?.parentNode && (!w || I.compareDocumentPosition(w) & 4) && (w = I);
    }
    l.draw({
      board: s,
      scope: r,
      origin: ee,
      size: { width: d.width, height: d.height },
      ...To(),
      places: f,
      under: w,
      maxScale: A,
      ...n.onFocusDone && { onDone: () => J(n.onFocusDone) }
    });
    const y = i ? Ol(d.parts, d.width, d.height).places : void 0;
    ko = { places: f?.map((k) => ({ ...k, ...Zs(s, k, Re) })) ?? y, width: d.width, height: d.height }, Ut();
  }
  function ka() {
    return (z ? [] : e.getSelectedNodes?.() ?? []).some((d) => G.get(d.id) === d);
  }
  function Ut() {
    const s = Ss, d = wn ?? o;
    if (!!!(s && ko && !z && !V && !M && !L && !O && !T && Wn !== "off" && (Wn === "always" || Ue || ka()))) {
      Ct?.remove(), Ct = null;
      return;
    }
    let w;
    try {
      w = s.controls(d, ko, { scale: Math.min(2, m), finger: gn() });
    } catch {
      w = [];
    }
    Ct ? Ct.update(w, ee) : Ct = s.draw(e, r ?? "main", w, {
      origin: ee,
      announce: (y) => e.announce?.(y),
      onRuleEdit: (y, p) => {
        if (z || V || !n.onRuleEdit) return !1;
        const k = J(n.onRuleEdit, y, p);
        return k instanceof Promise ? k.then(Boolean, () => !1) : !!k;
      }
    });
  }
  function ba() {
    const s = e.canvas?.node, d = oi;
    if ([m, h] = d(), A === 1 || !l || !s || typeof MutationObserver > "u") return;
    let f = null;
    const w = new MutationObserver(() => {
      f && clearTimeout(f), f = setTimeout(() => {
        f = null;
        const [y, p] = d();
        z || y === m && p === h || (m = y, h = p, Lo());
      }, 120);
    });
    w.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), g = () => {
      w.disconnect(), f && clearTimeout(f);
    };
  }
  let De = null;
  function ri(s) {
    const d = Le(s);
    return d ? d.kind === "card" ? d.key : i?.cardOfPart?.(o, qe(s)) ?? null : null;
  }
  function ii() {
    if (x) return i?.cardOfPart?.(o, x.name) ?? null;
    if (Q) return Q.cardId;
    if (Dn) return Dn;
    const s = z ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && G.get(s[0].id) === s[0] ? ri(s[0].id) : null;
  }
  let Eo = null;
  function si() {
    z || !c || !De || ii() !== Eo && Tt(De);
  }
  function Tt(s) {
    if (c) {
      De = s, Eo = ii();
      const d = o.lanes.map((y) => G.get(ve(se.column(y.id)))?.svgGroup?.node).reduce((y, p) => p && (!y || y.compareDocumentPosition(p) & 4) ? p : y, null), f = e.canvas?.viewbox?.(), w = f && [f.x, f.y, f.width, f.height].every(Number.isFinite) ? { x: f.x - ee.x, y: f.y - ee.y, width: f.width, height: f.height } : null;
      c.draw(o, s === o ? null : s, {
        origin: ee,
        layout: Te,
        above: d,
        view: w,
        announce: (y) => e.announce?.(y),
        focus: Eo,
        boardFocused: Ue,
        picked: b,
        onPick: Aa,
        gripSize: rn,
        release: F,
        earlier: H,
        answering: T,
        clamp: x?.last?.clampedReason ? { name: x.name, text: x.last.clampedReason } : Q?.outcome.kind === "candidate" && Q.outcome.said ? { name: "card-" + Q.cardId, text: Q.outcome.said } : !x && Me ? { name: Me.name, text: Me.reason } : null,
        refused: !!x?.last?.refusal || !x && !!Me,
        onUnlink: (y, p) => {
          if (V || O || Q || x || rt()) return;
          const k = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: p }, to: { id: y } } : { kind: "unlink_tasks", card: { id: y }, waitsOn: { id: p } }, I = Ke(o, [k]);
          "refused" in I ? e.announce?.(I.refused.reason) : Gn(I.workshop, o.lanes[0]?.station ? { laneId: p } : { cardId: y });
        }
      });
    }
  }
  function wt(s) {
    return { x: s.x - ee.x, y: s.y - ee.y };
  }
  function $o(s, d) {
    const f = i?.noteDay?.(o, wt(d), Te);
    return typeof f == "number" && Number.isFinite(f) && (s.day = f), s;
  }
  function No(s, d) {
    const f = i?.noteCell?.(o, wt(d), Te);
    return f ? s.cell = f : delete s.cell, s;
  }
  function at(s) {
    return i ? i.places(s, Te) : { ...dt(s, { layout: ye }), parts: [] };
  }
  function va(s, d) {
    const f = i.places(s, Te).parts.find((w) => w.name === d);
    return f ? { x: f.x, y: f.y, width: f.width, height: f.height } : void 0;
  }
  function Po() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function xa() {
    qn?.(), qn = null, rn = Ho(Po());
    const s = e.canvas?.node;
    if (!Hn() || !s || typeof MutationObserver > "u") return;
    let d = null;
    const f = () => {
      if (d = null, z || !Hn()) return;
      if (x || Q) {
        d = setTimeout(f, 250);
        return;
      }
      const y = Ho(Po());
      Math.abs(y - rn) < 2 || (rn = y, K(O ?? o));
    }, w = new MutationObserver(() => {
      d && clearTimeout(d), d = setTimeout(f, 200);
    });
    w.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), qn = () => {
      w.disconnect(), d && clearTimeout(d);
    };
  }
  function Hn() {
    return !i && !!o.lanes[0]?.station && Ue && !V && !O && !rt();
  }
  function Ia(s) {
    const d = vs(s);
    if (!d || !Hn()) return null;
    const f = o;
    return (w) => {
      const y = Vl(f, w), p = ec(f, d, d.kind === "link" && y === d.from ? null : y);
      return p.next ? { next: p.next } : { next: f, clampedReason: p.refusal, refusal: p.refusal };
    };
  }
  function Aa(s) {
    if (z || Ue) return;
    const d = e.getSelectedNodes?.() ?? [];
    C = new Set(d.map((p) => p.id)), b = s, d.length && e.clearSelection?.(), De && Tt(De), Ft();
    const [f, w] = s.split(">"), y = (p) => o.lanes.find((k) => k.id === p)?.label ?? p;
    e.announce?.(`Path from ${y(f)} to ${y(w)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function ai(s, d) {
    if (!i) {
      const f = Fc(s, { native: !0, origin: ee, rows: d, layout: ye, style: Re }).nodes;
      return Hn() ? [...f, ...As(o, ee, rn)] : f;
    }
    return i.notes(s, Te, ee, Re);
  }
  function Gn(s, d, f) {
    const w = i ? i.editsBetween(o, s) : tc(o, s);
    if (!w.length) return !1;
    const y = Ke(o, w);
    return "refused" in y ? (e.announce?.(y.refused.reason), J(n.onRefuse, { ...d, laneId: y.refused.laneId, reason: y.refused.reason }), !1) : (o = y.workshop, K(o, { skip: f }), e.announce?.(y.report.edits.map((p) => p.said).join(" ")), J(n.onChange, Be(o), { ...d, edits: w }), !0);
  }
  function li(s, d) {
    const f = Le(d);
    if (f?.kind === "lane" || f?.kind === "caption") {
      if (f.kind === "caption" && s.lanes.some((y) => y.station)) return null;
      const w = s.lanes.find((y) => y.id === f.key);
      return w ? `${w.label}, ${kt(s, w.id)}` : null;
    }
    if (f?.kind === "card") {
      const w = s.cards.find((k) => k.id === f.key), y = w && i?.cardName?.(s, w.id);
      if (y) return y;
      const p = w && s.lanes.find((k) => k.id === w.laneId);
      return w && p ? `${w.label || "Empty card"}, in ${p.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return f?.kind === "handle" ? i ? i.label?.(s, qe(d)) ?? null : Xl(s, qe(d)) : null;
  }
  function Ro(s, d) {
    const f = ai(s).find((w) => w.options.id === d)?.options;
    return f ? { x: f.xPos, y: f.yPos } : null;
  }
  function Lt() {
    (Q || x) && e.cancelGovernedDrag?.("host"), Q = null, x = null, X && (X = null, J(n.onPreview, null)), me(!1);
  }
  return {
    toCanvas(s) {
      if (z || V || rt() || T) return "This workshop is view-only here.";
      if (!o.cards.some((p) => p.id === s)) return "That card is no longer on the board.";
      const d = to(o, s);
      if (d) return d;
      X && mt(), O && (Lt(), O = null, K(o), e.refreshGovernance?.());
      const { width: f } = at(o), w = G.get(ve(se.card(s)))?.options, y = o.cards.find((p) => p.id === s);
      return Fn(s, an({
        x: ee.x + f + 32,
        y: w?.y ?? ee.y,
        width: y?.asNote?.width ?? w?.width ?? 228,
        height: y?.asNote?.height ?? w?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...ee };
    },
    get layout() {
      return { ...ye };
    },
    get bounds() {
      const { width: s, height: d } = at(o);
      return { x: ee.x, y: ee.y, width: s, height: d };
    },
    get frame() {
      const { width: s, height: d } = at(o);
      if (!l) return { x: ee.x, y: ee.y, width: s, height: d };
      const f = ar(o, { width: s, height: d }, { ...To(), scale: 1, tagScale: eo(1, gn() && !M) });
      return { x: ee.x + f.x, y: ee.y + f.y, width: f.width, height: f.height };
    },
    frameAt(s) {
      const { width: d, height: f } = at(o);
      if (!l) return { x: ee.x, y: ee.y, width: d, height: f };
      const w = Math.min(A, sr(s)), y = ar(o, { width: d, height: f }, { ...To(), scale: w, tagScale: A === 1 ? 1 : Math.round(eo(s, gn() && !M, w) * 20) / 20 });
      return { x: ee.x + y.x, y: ee.y + y.y, width: y.width, height: y.height };
    },
    get focused() {
      return Ue;
    },
    setRelease(s) {
      z || (F = s ?? null, Mo(wn ?? o), De && Tt(De));
    },
    setFocused(s) {
      if (z) return;
      const d = Ue;
      Ue = !!s;
      for (const f of G.values()) f.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Ue);
      d !== Ue && (b && (b = null, queueMicrotask(Ft)), !i && o.lanes[0]?.station ? (Lt(), xa(), K(O ?? o)) : De && Tt(De), Lo());
    },
    pulse() {
      return !z && !!l?.pulse();
    },
    get written() {
      return Object.fromEntries(te);
    },
    setControls(s) {
      z || (Wn = s === "always" || s === "selected" ? s : "off", Ut());
    },
    setLayout(s) {
      if (z) throw new Error("This workshop has been detached.");
      const d = ji(s);
      i ? i.places(o, d) : dt(o, { layout: d }), JSON.stringify(d) !== JSON.stringify(ye) && (Lt(), ye = d, K(O ?? o));
    },
    whenDrawn: () => Ge,
    update(s) {
      if (z) throw new Error("This workshop has been detached.");
      const d = ie(s);
      Lt(), o = d;
      const f = V;
      V = S || a(o), K(O ?? o), V !== f && e.refreshGovernance?.();
    },
    preview(s) {
      if (z) throw new Error("This workshop has been detached.");
      const d = s ? ie(s) : null;
      Lt(), O = d, Ut(), K(O ?? o), e.refreshGovernance?.();
    },
    refuse(s, d) {
      const f = o.lanes.find((w) => w.id === s);
      z || !f || (me(!1), ue = { laneId: s, reason: d, timer: setTimeout(() => me(), 1500) }, it(), e.announce?.(`${f.label}: ${d}`));
    },
    setReadOnly(s) {
      S = !!s;
      const d = S || a(o);
      z || V === d || (Lt(), V = d, Ut(), K(O ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!z) {
        Lt(), z = !0, xn.get(e)?.delete(vo), qn?.(), g?.(), l?.destroy(), dr.delete(qr), Ct?.remove(), Ct = null, Me && clearTimeout(Me.timer), e.element?.removeEventListener?.("pointerdown", Dr, !0), Ot && clearTimeout(Ot), e.element?.ownerDocument?.removeEventListener?.("pointerup", Br, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Fr, !0), oa?.();
        for (const [s, d] of st) d !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of st.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        st.clear(), c && e.element?.removeEventListener?.("pointerover", zr), e.withPolicyAuthority(() => {
          for (const [s, d] of _e) e.nodes.one(d.holder.id) === d.holder && d.holder.relationships?.removeAssociation?.(s);
          for (const [s, d] of Ee) d.parent.relationships?.removeAssociation(s);
          for (const [s, d] of G)
            e.deselectNode?.(d), d.editor?.cancelInline?.(), e.nodes.one(s) === d && e.nodes.remove(s);
        }), Ee.clear(), _e.clear(), G.clear(), Ie.clear(), Ze.clear(), Oe.clear(), na(), c?.destroy(), jn = !1, Ft(), e.notifyNodeChanged?.();
      }
    }
  };
}
function Be(e) {
  if (!e.tally) return e;
  const { tally: t, ...n } = e;
  return n;
}
function J(e, ...t) {
  try {
    return e?.(...t);
  } catch (n) {
    console.error("WORKSHOP: a host callback threw", n);
    return;
  }
}
function Qo(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function qi(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function sc(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function ji(e) {
  const t = {};
  return e?.lanesPerRow !== void 0 && (t.lanesPerRow = e.lanesPerRow), e?.narrow && (t.narrow = !0), e?.width !== void 0 && (t.width = e.width), e?.laneWidth !== void 0 && (t.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (t.writeCardHeight = e.writeCardHeight), t;
}
function ac(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function lc(e) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s callout is an object.");
  const t = e, n = Object.keys(t).find((i) => i !== "kicker" && i !== "text");
  if (n) throw new Error("A board’s callout does not take " + n + ".");
  const r = (i, a, c) => {
    if (typeof i != "string" || !i.trim() || i.trim().length > a || /[\u0000-\u0008\u000b-\u001f\u007f]/.test(i)) throw new Error(c + " has 1 to " + a + " characters of plain text.");
    return i.replace(/\s+/g, " ").trim();
  }, o = { kicker: r(t.kicker, 24, "A callout’s kicker") };
  return t.text !== void 0 && (o.text = r(t.text, 300, "A callout’s prompt")), o;
}
const cc = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"];
function de(e) {
  return cc.includes(e.kind) ? e.kind : void 0;
}
function Ne(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ye(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function dc(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = po(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function po(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Vn(e) {
  const t = de(e);
  return t ? ze(t).cards[0] : Es;
}
const mo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function ur(e) {
  if (typeof e != "string" || !mo.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function Cs(e) {
  return e.noteId ?? e.id;
}
function wo(e) {
  const t = po(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function Os(e) {
  const t = Ne(e);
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
const Ms = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, uc = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function fr(e) {
  const t = Ne(e), n = {}, r = (i) => {
    if (typeof i != "string" || !Ms.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, a, c) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < a || i > c) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !uc.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function Ts(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        fr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return fr(t);
}
function hr(e) {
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
function zi(e) {
  try {
    return !!co({ link: e });
  } catch {
    return !1;
  }
}
function co(e) {
  const t = Ne(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Ne(t.image);
    if (!hr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = Ne(t.link), o = r.data;
    if (!(typeof o == "string" ? o.length <= 2048 : !!o && typeof o == "object" && !Array.isArray(o) && JSON.stringify(o).length <= 2048 && Object.values(o).every((a) => typeof a == "string")) || r.type !== void 0 && (typeof r.type != "string" || !/^[A-Za-z]{1,40}$/.test(r.type)) || r.show !== void 0 && typeof r.show != "boolean") throw new Error("A card keeps a link as a note does.");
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
const en = 96, fc = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, hc = ["solid", "dashed", "dotted"], pc = 1e7;
function tn(e) {
  const t = Ne(e);
  if (typeof t.id != "string" || !fc.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: ur(t.parentId), childId: ur(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, a) => {
    const c = t[o];
    if (c != null) {
      if (typeof c != "number" || !Number.isFinite(c) || c < i || c > a) throw new Error("A line's look is out of range.");
      n[o] = c;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !Ms.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!hc.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = Ne(t.targetPoint), i = (a) => typeof a == "number" && Number.isFinite(a) && Math.abs(a) <= pc;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((a) => a !== "x" && a !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const a = Ne(i), c = (l) => typeof l == "number" && Number.isFinite(l) && l >= 0 && l <= 1;
    if (!c(a.x) || !c(a.y) || Object.keys(a).some((l) => l !== "x" && l !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: a.x, y: a.y };
  }
  return n;
}
function mc(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(tn).map((r) => Ls(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (bt(n.map((r) => r.id), "line ID"), n.length > en) throw new Error(`A workshop holds up to ${en} lines.`);
  return n;
}
function Ls(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function bt(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function Lr({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function wc(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Vt = (e) => "lane-" + e, ht = (e) => "card-" + e, uo = (e) => "image-" + e;
function Dd(e, t = {}) {
  const n = wc(e), r = se.of(t.scope);
  return Lr(e).map((o) => {
    const i = e.cards.filter((l) => l.laneId === o.id), a = n.filter((l) => l.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: a, nodeIds: [...c, ...i.map((l) => r.card(l.id))] };
  });
}
const Er = 5, Es = 24, pr = 3;
function gc(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (a, c) => typeof a == "string" && a.trim().length > 0 && a.length <= c && !/[\u0000-\u001f\u007f<>]/.test(a), i = r.was === void 0 ? void 0 : yc(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((a) => !["by", "at", "sentence", "from", "was"].includes(a)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function yc(e) {
  const t = () => new Error("A move made anyway says what it changed as it was before.");
  if (!e || typeof e != "object" || Array.isArray(e)) throw t();
  const n = e, r = Object.keys(n);
  if (!r.length || r.some((i) => !["lag", "duration", "parentId"].includes(i))) throw t();
  const o = {};
  for (const i of ["lag", "duration"]) {
    if (n[i] === void 0) continue;
    const a = n[i];
    if (typeof a != "number" || !Number.isInteger(a) || Math.abs(a) > 1e3) throw t();
    o[i] = a;
  }
  if (n.parentId !== void 0) {
    if (n.parentId !== null && (typeof n.parentId != "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(n.parentId))) throw t();
    o.parentId = n.parentId;
  }
  return o;
}
function ie(e) {
  const t = Ne(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !de(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = de(t), o = r ? ze(r) : void 0, i = { id: Qe }, a = Ye(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, l = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((M) => M?.kind === "write");
  if (!Array.isArray(t.lanes) || t.lanes.length < (l ? 1 : 2) || t.lanes.length > Er + (c ? 1 : 0))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const m = o?.cards ?? [Es, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > m[0]) throw new Error(m[1]);
  const h = t.lanes.map((M) => {
    const L = Ne(M), u = { id: Qe(L.id), label: Ye(L.label) };
    if (L.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (L.capacity !== void 0) {
      const A = n ? 576 : 24;
      if (typeof L.capacity != "number" || !Number.isInteger(L.capacity) || L.capacity < 1 || L.capacity > A)
        throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
      u.capacity = L.capacity;
    }
    if (o?.readLane?.(L, u, i), L.station !== void 0) {
      const A = Ne(L.station), S = (N) => {
        if (typeof N != "number" || !Number.isInteger(N) || N < 0 || N >= pr)
          throw new Error("Use map coordinates from 0 to 2.");
        return N;
      };
      if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const T = A.next.map(Qe);
      bt(T, "onward stop"), u.station = { column: S(A.column), row: S(A.row), next: T, outcome: Ye(A.outcome, 160) }, A.image !== void 0 && (u.station.image = Os(A.image));
    }
    return u;
  }), g = h.map((M) => M.id);
  bt(g, "lane ID");
  const b = t.weigh === void 0 ? void 0 : kc(t.weigh, g, !!(n || r || t.experience !== void 0 || h.some((M) => M.station)));
  if (r && h.some((M) => M.station)) throw new Error("A business board has no map stations.");
  if ((n || h.some((M) => M.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (h.some((M) => M.station) && t.cards.every((M) => M?.free === !0))
    throw new Error("A map needs at least one token.");
  if (h.some((M) => M.station)) {
    if (!h.every((M) => M.station)) throw new Error("Give every station on the map a position.");
    bt(h.map((M) => M.station.column + "," + M.station.row), "map position");
    for (const M of h)
      if (M.station.next.some((L) => L === M.id || !g.includes(L))) throw new Error("Connect each stop to another station on this map.");
  }
  const C = t.cards.map((M) => {
    const L = Ne(M), u = { id: Qe(L.id), label: r ? Ye(L.label) : dc(L.label), laneId: Qe(L.laneId) };
    if (!g.includes(u.laneId)) throw new Error("Card refers to an unknown lane.");
    if (L.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      u.override = gc(L.override, g, u.laneId);
    }
    if (L.allowedLaneIds !== void 0) {
      if (!Array.isArray(L.allowedLaneIds) || L.allowedLaneIds.length > h.length) throw new Error("Invalid allowed lanes.");
      if (u.allowedLaneIds = L.allowedLaneIds.map(Qe), bt(u.allowedLaneIds, "allowed lane"), !u.allowedLaneIds.includes(u.laneId) && !u.override || !u.allowedLaneIds.every((A) => g.includes(A)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (L.look !== void 0) {
      const A = fr(L.look);
      A && (u.look = A);
    }
    if (L.asNote !== void 0) {
      const A = co(L.asNote);
      A && (u.asNote = A);
    }
    if (L.noteId !== void 0 && L.noteId !== u.id && (u.noteId = ur(L.noteId)), L.free !== void 0) {
      if (L.free !== !0 || !h.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
      u.free = !0;
    }
    if (o?.readCard(L, u, i), b && L.points !== void 0 && (u.points = bc(L.points)), n) {
      if (typeof L.points != "number" || !Number.isInteger(L.points) || L.points < 1 || L.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (u.points = L.points, L.dependsOn !== void 0) {
        if (!Array.isArray(L.dependsOn) || L.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        u.dependsOn = L.dependsOn.map(Qe), bt(u.dependsOn, "dependency");
      }
    }
    return u;
  });
  bt(C.map((M) => M.id), "card ID");
  const x = { version: 1, title: a, lanes: h, cards: C };
  if (b && (x.weigh = b), t.experience !== void 0) {
    const M = Ne(t.experience);
    if (M.version !== 1 || M.kind !== "customer-interviews" && M.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    x.experience = { version: 1, kind: M.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    x.signals = t.signals.map((M) => {
      const L = Ne(M), u = Qe(L.cardId), A = Qe(L.laneId);
      if (!C.some((S) => S.id === u) || !g.includes(A))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Qe(L.id),
        label: Ye(L.label),
        cardId: u,
        laneId: A,
        whenPresent: Ye(L.whenPresent, 160),
        whenAbsent: Ye(L.whenAbsent, 160)
      };
    }), bt(x.signals.map((M) => M.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const M = mc(t.lines, new Set(C.map((L) => L.id)));
    M.length && (x.lines = M);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    x.presentationOrder = Lr({ lanes: h, presentationOrder: t.presentationOrder }).map((M) => M.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    if (n || r || t.experience !== void 0 || h.some((M) => M.station)) throw new Error("Only a board of plain columns can be a knowledge check.");
    x.quiz = Va(t.quiz, g, C.map((M) => M.id));
  }
  t.tally !== void 0 && t.tally !== null && (x.tally = cs(t.tally, g));
  const O = lc(t.callout);
  if (O && (x.callout = O), t.behaviour !== void 0 && (x.behaviour = je().validate(t.behaviour, { ...x, kind: t.kind })), t.appearance !== void 0) {
    const M = Ca(t.appearance, Oa({ lanes: h, kind: t.kind, nest: t.nest }));
    M && (x.appearance = M);
  }
  if (n)
    return x.kind = "release-plan", La(x), x;
  if (r && o) {
    x.kind = r, o.readBoard(t, x, i);
    const M = o.validate(x);
    if (M) throw new Error(M);
    return x;
  }
  for (const M of h)
    if (St({ cards: C.filter((L) => !L.override) }, M.id) > (M.capacity ?? 1 / 0))
      throw new Error(`Lane "${M.label}" exceeds its capacity.`);
  return x;
}
function St(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function kc(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Ne(e), o = (a) => {
    const c = Qe(a);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function bc(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > Tn) throw new Error("A card weighs from 1 to " + Tn + ".");
  return e;
}
const $s = 65536;
function Bd(e) {
  const t = JSON.stringify(ie(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > $s) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function Fd(e) {
  if (e.length > $s) throw new Error("This workshop is too large to open from a link.");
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
function $r(e, t, n) {
  const r = de(e);
  return r ? ze(r).planMove(e, t, n) : void 0;
}
function fo(e, t) {
  if (de(e)) return e.lanes.filter((r) => $r(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Nn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && St(e, r.id) < (r.capacity ?? 1 / 0));
}
function mr(e, t, n) {
  const r = e.cards.find((i) => i.id === t), o = $r(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const i = Nn(e, r, n);
    if (!i) throw new Error("Move is unavailable.");
    return i;
  }
  if (!r || !fo(e, r).some((i) => i.id === n)) throw new Error("Move is unavailable.");
  return r.laneId === n ? e : { ...e, cards: e.cards.map((i) => i === r ? go({ ...r, laneId: n }) : i) };
}
function vc(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? go(c) : c) };
  let i = !1;
  try {
    ie(o);
  } catch {
    i = !0;
  }
  const a = de(e);
  return !i && a && (i = ze(a).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in je().check(e, o)), i ? t : o;
}
function go(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function Wt(e, t, n) {
  const r = Nr(e, t, n);
  if (!r || r === e) return r;
  const o = vc(e, r, t);
  return e.behaviour && "refused" in je().check(e, o) ? null : o;
}
function xc(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function Hd(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Ic(e, t) {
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
function Qd(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || Wt(e, t, n) || $n(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : ut(e, t, n) ?? "That move is not available.";
}
function Ns(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Ac(e, t, n, r) {
  return { ...Ns(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function $n(e, t, n, r) {
  const o = e.cards.find((m) => m.id === t);
  if (!o || o.laneId === n || !e.lanes.some((m) => m.id === n) || !xc(e) || Wt(e, t, n)) return null;
  const i = ut(e, t, n) ?? "That move is not available.", a = Nr(e, t, n), c = a && a !== e ? a : de(e) ? { ...e, cards: [...e.cards.filter((m) => m.id !== t), o] } : e, l = Ac(o, i, r);
  try {
    return ie({ ...c, cards: c.cards.map((m) => m.id === t ? { ...go(m), laneId: n, override: l } : m) });
  } catch {
    return null;
  }
}
function Kd(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const a = r.get(i.id), c = go(i);
    if (!a) return c;
    const l = a.laneId !== i.laneId, m = (a.lag ?? 0) !== (i.lag ?? 0) || a.duration !== i.duration || (a.parentId ?? null) !== (i.parentId ?? null);
    if (!l && !m) return a.override ? { ...c, override: a.override } : c;
    if (!i.override) return c;
    if (l && !m) {
      const x = $n(e, i.id, i.laneId, n)?.cards.find((O) => O.id === i.id)?.override;
      return x ? { ...c, override: x } : c;
    }
    const h = e.kind === "launch-plan" || e.kind === "hiring-plan", g = de(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : h ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...l ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!g.length) return c;
    const b = Ke(e, g, { actor: { by: Ns(n).by, via: "chat" }, now: n.at }), C = "refused" in b ? void 0 : b.workshop.cards.find((x) => x.id === i.id);
    return C?.override && C.laneId === i.laneId && (C.lag ?? 0) === (i.lag ?? 0) && C.duration === i.duration && (C.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: C.override } : c;
  });
  return { ...t, cards: o };
}
const Sc = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function wr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Sc[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Nr(e, t, n) {
  const r = e.cards.find((a) => a.id === t);
  if (!r || !e.lanes.some((a) => a.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Nn(e, r, n);
  const o = $r(e, t, n);
  if (o !== void 0) return o;
  const i = Uc(e, t, n);
  return i || (n === "prototype" && zt(e) === "customer-interviews" ? null : fo(e, r).some((a) => a.id === n) ? mr(e, t, n) : null);
}
function Di(e, t) {
  return e.lanes.filter((n) => Wt(e, t, n.id) !== null);
}
function ut(e, t, n) {
  const r = Nr(e, t, n);
  if (r !== null) {
    const g = r === e || !e.behaviour ? null : je().check(e, r);
    return g && "refused" in g ? g.refused.sentence : null;
  }
  const o = e.cards.find((g) => g.id === t), i = e.lanes.find((g) => g.id === n);
  if (!o || !i) return "That move is not available.";
  const a = de(e), c = a && ze(a).refusal;
  if (c) return c(e, t, n);
  const l = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return l;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return l;
    const g = qt(e, n), b = { ...e, lanes: e.lanes.map((x) => x === i ? { id: i.id, label: i.label } : x) }, C = Nn(b, o, n);
    return C ? `Needs ${qt(C, n) - g} points. It already holds ${g} of ${i.capacity} points.` : l;
  }
  const m = e.lanes.find((g) => g.id === o.laneId);
  if (m?.station && !o.free && !m.station.next.includes(n)) return `${i.label} can't be reached from ${m.label}.`;
  const h = St(e, n);
  if (i.capacity !== void 0 && h >= i.capacity && !(m?.station && o.free)) {
    const g = m?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${h} of ${i.capacity} ${g}.`;
  }
  return l;
}
function Ko(e) {
  return !0;
}
function Cc(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !zt(e);
}
function Oc(e) {
  const t = zt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Mc(e) {
  const t = po(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Tc = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function nn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Tc.test(t) && !n.has(t) ? t : Rn(e, "card");
}
function $t(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Oc(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Vn(e) ? `This board is at its size limit of ${Vn(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : qs(e, t, n) ? null : ut(Ws(e, t, n), nn(e, n.id), t);
  if (de(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = js(e, t, n);
    return typeof c == "string" ? c : Bi(e, c);
  }
  if (e.cards.length >= Vn(e)) return `This board is at its size limit of ${Vn(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const a = St(e, t);
  if (r.capacity !== void 0 && !i && a >= r.capacity) return `It already holds ${a} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = Rs(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const l = new Set((e.lines ?? []).map((m) => m.id));
    if ((e.lines?.length ?? 0) + c.filter((m) => !l.has(m.id)).length > en)
      return `A workshop holds up to ${en} lines.`;
  }
  return Bi(e, { ...e, cards: [...e.cards, { id: nn(e, n.id), label: wo(Pr(n) || jt(e)), laneId: t }] });
}
function Bi(e, t) {
  if (!e.behaviour) return null;
  const n = je().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function Ps(e) {
  try {
    return e && typeof e == "object" ? Ts(e) : void 0;
  } catch {
    return;
  }
}
function gr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      co({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? co(t) : void 0;
}
function Rs(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = tn(r);
    } catch {
      const i = (c) => {
        const { id: l, parentId: m, childId: h, targetPoint: g } = Ne(r);
        return tn({ id: l, parentId: m, childId: h, ...c ? { targetPoint: g } : {} });
      }, a = r?.targetPoint !== void 0 && r?.targetPoint !== null;
      try {
        o = i(!0);
      } catch {
        try {
          o = a ? null : i(!1);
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
function yo(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Kt(e, t, n) {
  return e && e.map((r) => yo(r, t, n));
}
function _s(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function In(e, t, n, r) {
  if ($t(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return qs(e, t, n, r);
  if (de(e)) {
    const M = js(e, t, n), L = M.cards[M.cards.length - 1], u = r === void 0 ? -1 : e.cards.findIndex((A) => A.id === r && A.laneId === t);
    return u < 0 ? M : { ...M, cards: [...e.cards.slice(0, u), L, ...e.cards.slice(u)] };
  }
  const o = Ps(n.look), i = Pr(n), a = i || jt(e);
  let c = gr(n.asNote);
  i || (c = { ...c, text: "" }), a.length > 80 && c?.text === void 0 && a.length <= 4e3 && (c = { ...c, text: a });
  const l = nn(e, n.id), m = l !== n.id && typeof n.id == "string" && mo.test(n.id) ? n.id : void 0, h = e.lanes.some((M) => M.station), g = e.weigh && !c?.text ? Tl(a) : void 0, b = {
    id: l,
    label: wo(g?.weight ? g.label : a),
    laneId: t,
    ...g?.weight ? { points: g.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...m ? { noteId: m } : {},
    ...h ? { free: !0 } : {}
  }, C = r === void 0 ? -1 : e.cards.findIndex((M) => M.id === r && M.laneId === t), x = C < 0 ? [...e.cards, b] : [...e.cards.slice(0, C), b, ...e.cards.slice(C)], O = n.lines === void 0 ? void 0 : _s(e, Rs(n.lines).map((M) => yo(M, n.id, b.id)));
  return ie({ ...e, cards: x, ...O ? { lines: O } : {} });
}
function Ws(e, t, n, r) {
  const { label: o, points: i } = Mc(typeof n.label == "string" ? n.label : ""), a = nn(e, n.id), c = a !== n.id && typeof n.id == "string" && mo.test(n.id) ? n.id : void 0, l = { id: a, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, m = r === void 0 ? -1 : e.cards.findIndex((h) => h.id === r && h.laneId === t);
  return { ...e, cards: m < 0 ? [...e.cards, l] : [...e.cards.slice(0, m), l, ...e.cards.slice(m)] };
}
function qs(e, t, n, r) {
  const o = Ws(e, t, n, r), i = nn(e, n.id), a = o.cards.find((l) => l.id === i);
  if (a.laneId === t) return ie(o);
  const c = Nn(o, a, t);
  return c ? ie(c) : null;
}
function js(e, t, n) {
  const r = Pr(n), o = ze(de(e)).fromNote(e, r, jt(e, n.under), n);
  if (typeof o == "string") return o;
  const i = Ke(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const a = i.workshop.cards, c = nn(e, n.id), l = c !== n.id && typeof n.id == "string" && mo.test(n.id) ? n.id : void 0, m = Ps(n.look), h = r ? gr(n.asNote) : { ...gr(n.asNote), text: "" };
  a[a.length - 1] = {
    ...a[a.length - 1],
    id: c,
    ...l ? { noteId: l } : {},
    ...m ? { look: m } : {},
    ...h ? { asNote: h } : {}
  };
  const g = ze(de(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && g.landNote ? g.landNote(i.workshop, c, n.day) : i.workshop;
}
function Pr(e) {
  return typeof e?.label == "string" ? po(e.label) : "";
}
function Fi(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === jt(e, t.parentId) || t.label === jt(e)) ? "" : n !== void 0 && n !== "" && wo(n) === t.label ? n : yr(e, t);
}
function zs(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = wr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = de(e), r = wr(t), o = n ? ze(n).cardText(e, t) : t.label;
  return r ? o + `
` + r : o;
}
function yr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = de(e);
  return n ? ze(n).noteText(e, t) : t.label;
}
function to(e, t) {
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
    const r = n.allowedLaneIds.map((i) => e.lanes.find((a) => a.id === i).label), o = r.length > 1 ? r.slice(0, -1).join(", ") + " or " + r.at(-1) : r[0];
    return `${n.label} may only be in ${o}, so it stays a card.`;
  }
  return null;
}
function Hi(e, t, n = Ds(e, t)) {
  if (to(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const a = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return a.dependsOn.length || delete a.dependsOn, a;
  }), o = e.lines?.map((i) => yo(i, t, n));
  return ie({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Lc(e, t, n = Ds(e, t)) {
  const r = new Set(e.cards.filter((a) => a.id !== t).map((a) => a.id)), o = (e.lines ?? []).filter((a) => a.parentId === t || a.childId === t).map((a) => yo(a, t, n)), i = (a) => r.has(a.parentId) || r.has(a.childId);
  return { stay: o.filter(i), leave: o.filter((a) => !i(a)) };
}
function Ds(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? Cs(n) : t;
}
function Yo(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function Cn(e, t) {
  if (e.kind) return Ec;
  let n;
  try {
    n = tn(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = Ls(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= en ? `A workshop holds up to ${en} lines.` : null;
}
const Ec = "Lines join the cards of a lane workshop to notes and to each other.";
function no(e, t) {
  return Cn(e, t) !== null ? null : ie({ ...e, lines: _s(e, [tn(t)]) });
}
function Gi(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? ie({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function Bs(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((a) => a.id));
  let i = `${t}->${n}`;
  for (let a = 2; o.has(i); a++) i = `${t}->${n}~${a}`;
  return tn({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function $c(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function Fs(e, t) {
  return Hs(e, t, !1);
}
function kt(e, t) {
  return Hs(e, t, !0);
}
function Hs(e, t, n) {
  const r = e.lanes.find((C) => C.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const C = qt(e, t);
    return r.capacity ? C + (n ? " of " : " / ") + r.capacity + " points" : C + " points";
  }
  const o = de(e);
  if (o) return ze(o).caption(e, t);
  const i = Qc(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const a = kl(e, t, n);
  if (a !== null) return a;
  const c = e.cards.filter((C) => C.laneId === t).length, l = e.behaviour ? je().laneLimit(e, t) : r.capacity, m = St(e, t), h = (C) => C + (C === 1 ? " card" : " cards");
  if (n) {
    const C = Ui(e, t) ? ", weighing " + or(e, t) : "";
    return l !== void 0 && m !== c ? m + " of " + l + " · " + h(c - m) + C : (l !== void 0 ? c + " of " + l : h(c)) + C;
  }
  const g = l !== void 0 && m !== c ? m + " / " + l + " · +" + (c - m) : l !== void 0 ? c + " / " + l : String(c);
  if (!Ui(e, t)) return g;
  const b = (e.weigh.for === t ? "+" : "−") + or(e, t);
  return l !== void 0 ? g + " · " + b : b;
}
const Ui = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function Nc(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || de(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? je().laneLimit(e, t) : n.capacity;
  return r !== void 0 && St(e, t) >= r;
}
const He = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, nt = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Gs(e, t = He, n = 28, r) {
  const { pitch: o, row: i, top: a } = t, c = !!e.lanes[0].station, l = e.lanes.map((g) => e.cards.filter((b) => b.laneId === g.id).length), m = a + Math.max(1, ...r ?? l) * i + 36, h = e.lanes.map((g, b) => ({
    x: c ? g.station.column * (o + n) : b * o,
    y: c ? g.station.row * m : 0
  }));
  return {
    points: h,
    width: Math.max(...h.map((g) => g.x)) + o,
    height: Math.max(...h.map((g, b) => g.y + a + (c ? Math.max(1, l[b]) : l[b] + 1) * i))
  };
}
function Yd() {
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
function Us(e) {
  const t = ie(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function Pc(e, t) {
  const n = Us(e), r = Rn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), ie(n);
}
function Rc(e, t, n) {
  const r = Us(e);
  return r.cards.push({
    id: Rn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), ie(r);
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
function Qi(e, t, n) {
  const r = ie(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((h) => h.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Er) throw new Error("A map can have up to five stations.");
  const i = Ye(n?.label), a = Ye(n?.outcome, 160), c = Rn(r, "station");
  let l, m = 1 / 0;
  for (let h = 0; h < pr; h++)
    for (let g = 0; g < pr; g++) {
      if (r.lanes.some((C) => C.station.column === g && C.station.row === h)) continue;
      const b = Math.abs(o.station.column - g) + Math.abs(o.station.row - h);
      b < m && (m = b, l = { column: g, row: h });
    }
  if (!l) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...l, next: [], outcome: a, ...n.image === void 0 ? {} : { image: Os(n.image) } } }), r.presentationOrder?.push(c), r;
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
}, kr = (e) => "caption-" + e, Zt = (e) => "column-" + e, Ki = "rules-board";
function _n(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Vd(e, t) {
  const n = _n(t);
  return n ? n + ":" + e : e;
}
const se = {
  lane: Vt,
  card: ht,
  image: uo,
  caption: kr,
  column: Zt,
  rules: Ki,
  of(e) {
    const t = _n(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Vt(r)),
      card: (r) => n(ht(r)),
      image: (r) => n(uo(r)),
      caption: (r) => n(kr(r)),
      column: (r) => n(Zt(r)),
      rules: n(Ki)
    };
  }
};
function Qs(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function Ks(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function ft(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Yi(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Ji(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, l) => c + Math.max(1, Math.ceil(l.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const Ys = 152, br = Ys + 12, _c = 12;
function Wc(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function qc(e) {
  const t = e?.laneWidth;
  if (t === void 0) return He.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function Js(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function Rr(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function jc(e, t, n, r = Rr(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - He.height) : 0;
}
function dt(e, t = {}) {
  const n = ie(e), { row: r, top: o } = He, i = !!n.lanes[0].station, a = i ? He.pitch : qc(t.layout), c = i ? 0 : Js(t.layout), l = Rr(n), m = n.lanes.map((O) => n.cards.filter((M) => M.laneId === O.id).length), h = (O) => Math.max(m[O], (Array.isArray(t.rows) ? t.rows[O] : t.rows) ?? 0), g = !!n.lanes[0].station, b = n.lanes.some((O) => O.station?.image), C = Wc(t.layout, n.lanes.length), x = [];
  if (g) {
    const { points: O } = Gs(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((M, L) => x.push({
      laneId: M.id,
      x: O[L].x,
      y: O[L].y + (b ? M.station.row * br : 0),
      width: a,
      height: o + (M.station.image ? br : 0) + Math.max(1, h(L)) * r,
      column: M.station.column,
      row: M.station.row
    }));
  } else {
    let O = 0;
    for (let M = 0; M < n.lanes.length; M += C) {
      const L = n.lanes.slice(M, M + C), u = o + (Math.max(...L.map((A, S) => h(M + S))) + 1) * r + Math.max(0, ...L.map((A) => jc(n, A.id, c, l)));
      L.forEach((A, S) => x.push({ laneId: A.id, x: S * a, y: O, width: a, height: u, column: S, row: M / C })), O += u + _c;
    }
  }
  return { places: x, width: Math.max(...x.map((O) => O.x + O.width)), height: Math.max(...x.map((O) => O.y + O.height)) };
}
function Zs(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? Nt.fontSize) - 1), o = Fs(e, t.laneId), i = (t.width ?? He.pitch) - (He.pitch - He.width), a = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: m, counter: h } = Sl(t.x, t.y, a, i, xi(r), Dc(e, n, i));
    return { label: m, value: h };
  }
  const { label: c, counter: l } = hs(t.x, t.y, a, i, xi(r), Al(e));
  return { label: c, value: l };
}
const zc = He.top - 6 - 4;
function Dc(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? Nt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((a) => Cl(a.label, r, o))));
  return i > 1 ? Math.min(zc, Math.ceil(i * r * 1.3 + 10)) : xt;
}
function Bc(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: a } = He, c = t.origin ?? { x: 0, y: 0 }, l = !!e.lanes[0].station, { places: m } = dt(e, t), h = t.style ?? {}, g = h.textColor ?? Nt.fontColor, b = h.borderColor ?? Nt.borderColor, C = h.borderWidth ?? Nt.borderWidth, x = h.cornerRadius ?? 0, O = h.fontSize ?? Nt.fontSize, M = h.laneFontSize ?? O + 2, L = h.captionFontSize ?? Math.max(11, O - 1), u = l ? 0 : Js(t.layout), A = Rr(e), S = [], T = /* @__PURE__ */ new Map(), N = Object.fromEntries(Object.entries({
    backgroundColor: h.backgroundColor,
    textColor: h.textColor,
    fontFamily: h.fontFamily,
    borderColor: h.borderColor,
    borderWidth: h.borderWidth,
    cornerRadius: h.cornerRadius
  }).filter(([, _]) => _ !== void 0));
  N.backgroundColor && !N.borderColor && (N.borderColor = us(N.backgroundColor) ?? vi.borderColor);
  const F = (_) => {
    const D = { options: {
      shapeHint: "rectangle",
      vectorPath: ft(_.width, _.height, x),
      foregroundColor: g,
      borderColor: b,
      borderWidth: C,
      ...h.fontFamily ? { fontFamily: h.fontFamily } : {},
      ..._
    }, relationships: { associations: [] } };
    return S.push(D), D;
  };
  if (e.lanes.forEach((_, D) => {
    const te = m[D], V = c.x + te.x, z = c.y + te.y, G = _.station?.image, Ie = l ? n : te.width, Ee = l ? r : Ie - (n - r);
    F({
      id: Zt(_.id),
      text: "",
      name: _.label,
      xPos: V + 2,
      yPos: z,
      width: Ie - 4,
      height: te.height,
      vectorPath: ft(Ie - 4, te.height, x ? x + 2 : 0),
      backgroundColor: l ? "#fcf9ed" : Yi(nt[D % nt.length], 0.6),
      borderColor: l ? "#a8b5aa" : Yi(nt[D % nt.length], 0.1),
      borderWidth: 1,
      ...l ? { borderStyle: "dashed" } : {}
    });
    const Ze = l ? null : Zs(e, te, h), Oe = Ze?.label ?? { x: V + 8 - c.x, y: z + 6 - c.y, width: Ee, height: 58 }, Q = Ii(_.label, M, Oe.width - 16, Oe.height - 8);
    F({
      id: Vt(_.id),
      text: Q.text,
      name: _.label,
      xPos: c.x + Oe.x,
      yPos: c.y + Oe.y,
      width: Oe.width,
      height: Oe.height,
      backgroundColor: nt[D % nt.length],
      fontSize: Q.fontSize
    });
    const X = l ? "" : Fs(e, _.id), Pe = L, ae = Ze?.value ?? { x: V + 8 - c.x, y: z + 68 - c.y, width: Ee, height: 22 };
    F({
      id: kr(_.id),
      text: X,
      name: _.label,
      xPos: c.x + ae.x,
      yPos: c.y + ae.y,
      width: ae.width,
      height: ae.height,
      vectorPath: ft(ae.width, ae.height, l ? 0 : Math.round(ae.height / 2)),
      backgroundColor: l ? "transparent" : Nc(e, _.id) ? nt[D % nt.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: Pe
    }), G && S.push({ options: {
      id: uo(_.id),
      name: G.alt,
      text: "",
      xPos: V + 8,
      yPos: z + a,
      width: r,
      height: Ys,
      shapeHint: "rectangle",
      image: G.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let pe = 0;
    e.cards.filter((Ae) => Ae.laneId === _.id).forEach((Ae, on) => {
      const Dt = zs(e, Ae), ue = u > i && A.has(Ae.id), Me = l ? r - 20 : Ee, ot = l ? i - 6 : ue ? u : i, Ge = pe;
      ue && (pe += u - i);
      const Ve = l && !Ae.free, Te = !Ve && !Ae.look && !h.card && !h.plainCards ? { ...vi, ...N } : h.card, Re = Ve ? {} : { ...Te, ...Ae.look }, We = Ve ? x : Te?.cornerRadius ?? x, Bt = Ve || Ae.look ? void 0 : Te?.effect;
      T.set(ht(Ae.id), We), F({
        id: ht(Ae.id),
        text: Dt,
        name: Ae.label,
        xPos: V + (l ? 18 : 8),
        yPos: z + a + (G ? br : 0) + on * o + Ge,
        width: Me,
        height: ot,
        ...We !== x ? { vectorPath: ft(Me, ot, We) } : {},
        backgroundColor: Ve ? "#ffda75" : Re.backgroundColor ?? h.backgroundColor ?? Nt.backgroundColor,
        ...Re.textColor ? { foregroundColor: Re.textColor } : {},
        ...Re.fontFamily ? { fontFamily: Re.fontFamily } : {},
        ...Re.borderColor ? { borderColor: Re.borderColor } : {},
        ...Re.borderWidth !== void 0 ? { borderWidth: Re.borderWidth } : {},
        ...Bt ? { filters: { vect: Bt } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...ue ? { textInset: { left: 0.025, right: 0.025, top: 18 / ot, bottom: 12 / ot } } : {},
        fontSize: Ji(Dt, Re.fontSize ?? O, Me - 16, ot - 8)
      });
    });
  }), e.appearance) for (const { options: _ } of S) {
    const D = Ma(e.appearance, _.id, {
      fill: _.backgroundColor,
      line: _.borderColor,
      lineWidth: _.borderWidth,
      fontSize: _.fontSize,
      height: _.height
    });
    if (D.height !== _.height && (_.vectorPath = ft(_.width, D.height, T.get(_.id) ?? h.card?.cornerRadius ?? x), D.fontSize = Ji(String(_.text ?? ""), D.fontSize ?? O, _.width - 16, D.height - 8)), /^lane-/.test(_.id) && D.fontSize !== _.fontSize && D.fontSize) {
      const te = Ii(String(_.name ?? _.text ?? ""), D.fontSize, _.width - 16, _.height - 8);
      D.fontSize = te.fontSize, _.text = te.text;
    }
    Object.assign(
      _,
      { backgroundColor: D.fill, borderColor: D.line, borderWidth: D.lineWidth, fontSize: D.fontSize, height: D.height },
      D.weight && { fontWeight: D.weight },
      D.ink && { foregroundColor: D.ink }
    );
  }
  for (const { options: _ } of S) /^caption-/.test(_.id) && !String(_.text ?? "").trim() && (_.backgroundColor = "transparent");
  const H = new Map(S.map((_) => [_.options.id, _]));
  for (const _ of e.lanes)
    _.station && (H.get(Zt(_.id)).relationships.associations = _.station.next.map((D) => ({
      id: _.id + "-to-" + D,
      parentId: Zt(_.id),
      childId: Zt(D),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const _ of e.cards)
      for (const D of _.dependsOn ?? []) {
        const te = ht(D), V = ht(_.id);
        H.get(te).relationships.associations.push({
          id: `dependency-${D.length}-${D}-${_.id}`,
          parentId: te,
          childId: V,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Qs(S, _n(t.scope)), t.beside) {
    const _ = new Set(t.beside), D = new Set(S.map((z) => z.options.id)), te = /* @__PURE__ */ new Map();
    for (const z of [...D]) {
      if (!_.has(z)) continue;
      const G = Ks(z, (Ie) => _.has(Ie) || D.has(Ie));
      D.add(G), te.set(z, G);
    }
    const V = (z) => te.get(z) ?? z;
    for (const z of S) {
      z.options.id = V(z.options.id);
      for (const G of z.relationships.associations)
        G.parentId = V(G.parentId), G.childId = V(G.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: S };
}
function Xd(e, t, n = {}) {
  return e.behaviour ? je().note(e, t, n) : null;
}
function Fc(e, t) {
  const n = ie(e), r = _n(t?.scope);
  if (t?.native) return Bc(n, t);
  const { width: o, row: i, height: a, top: c } = He, l = [];
  function m(x, O, M, L, u, A) {
    l.push({ options: {
      id: x,
      text: O,
      name: O,
      xPos: M,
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
  const { points: h } = Gs(n), g = 152, b = g + 12, C = n.lanes.some((x) => x.station?.image);
  n.lanes.forEach((x, O) => {
    const M = h[O].x, L = h[O].y + (C ? (x.station?.row ?? 0) * b : 0), u = x.station?.image, A = n.kind === "release-plan" ? x.label + `
` + (x.capacity ? qt(n, x.id) + " / " + x.capacity + " points" : qt(n, x.id) + " points") : x.label;
    m(Vt(x.id), A, M, L, c - 12, nt[O % nt.length]), u && l.push({ options: {
      id: uo(x.id),
      name: u.alt,
      text: "",
      xPos: M,
      yPos: L + c,
      width: o,
      height: g,
      shapeHint: "rectangle",
      image: u.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((S) => S.laneId === x.id).forEach((S, T) => m(ht(S.id), zs(n, S), M, L + c + (u ? b : 0) + T * i, a, "#fffdf6"));
  });
  for (const x of n.lanes) {
    if (!x.station) continue;
    const O = l.find((M) => M.options.id === Vt(x.id));
    O.relationships.associations = x.station.next.map((M) => ({ id: x.id + "-to-" + M, parentId: O.options.id, childId: Vt(M), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), O.options.text = x.label + `
` + x.station.outcome, O.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const x = new Map(l.map((O) => [O.options.id, O]));
    for (const O of n.cards)
      for (const M of O.dependsOn ?? []) {
        const L = ht(M), u = ht(O.id);
        x.get(L).relationships.associations.push({
          id: `dependency-${M.length}-${M}-${O.id}`,
          parentId: L,
          childId: u,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return Qs(l, r), { options: { name: n.title }, shareId: "", nodes: l };
}
function Hc(e, t = {}, n) {
  const r = ie(e), o = t.narrow ? void 0 : t.width;
  if (de(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: l } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: l };
  }
  const { width: i, height: a } = dt(r, {});
  return { width: Math.max(Er * He.pitch, i), height: a };
}
function Gc(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((a) => [a.x, a.y, a.width, a.height].every(Number.isFinite));
  for (let a = 0; a <= i.length; a++) {
    const c = i.find((l) => o < l.x + l.width + r && o + e.width > l.x - r && e.y < l.y + l.height + r && e.y + e.height > l.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const eu = {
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
}, vr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], _r = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function tu() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: vr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: vr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function nu() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ..._r.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function zt(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ..._r.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => vr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function Uc(e, t, n) {
  const r = zt(e), o = e.cards.find((a) => a.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const a = e.cards.find((c) => c.laneId === n);
    if (a) {
      if (!fo(e, a).some((c) => c.id === "interviews")) return null;
      i = mr(e, a.id, "interviews");
    }
  }
  return fo(i, o).some((a) => a.id === n) ? mr(i, t, n) : null;
}
function Qc(e, t) {
  if (zt(e) !== "experiment-budget") return null;
  const n = _r.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  Yl as CHROME_CHIPS_MAX_SCALE,
  Ln as CHROME_MAX_SCALE,
  vi as DEFAULT_CARD_LOOK,
  Nt as DEFAULT_NOTE_STYLE,
  Kl as DRAFT_TAG,
  xl as H,
  xt as L,
  Cd as PLAIN_CARD_FILL,
  Xi as WORKSHOP_BOARD_KINDS,
  Xn as WorkshopReferenceError,
  xd as a,
  Qi as addWorkshopBranch,
  Rc as addWorkshopCard,
  Pc as addWorkshopLane,
  od as appearanceChips,
  nd as appearanceEditsBetween,
  Oa as appearanceKeys,
  Ma as appearanceLook,
  Xt as appearancePalette,
  oo as appearanceQuadrants,
  wd as applyPlacements,
  Ke as applyWorkshopEdits,
  zd as attachWorkshop,
  fo as availableLanes,
  Sn as axisAnswerCards,
  ns as axisDistance,
  dd as axisFraction,
  fd as axisSnapValue,
  ud as axisValueAt,
  hd as axisValueText,
  vd as b,
  Xd as behaviourNote,
  yt as blend,
  Ei as boardBadgeShapes,
  ar as boardChromeBox,
  Jl as boardChromeLabel,
  ks as boardChromeLayout,
  Li as boardChromeShapes,
  qd as boardChromeStyles,
  Or as boardLegend,
  Zi as boardPalette,
  cc as businessBoardKinds,
  de as businessKind,
  Rt as c,
  Ll as canHangPanel,
  us as cardEdge,
  _r as channels,
  Ga as checkWorkshopReplacement,
  he as chromeInk,
  sr as chromeScaleAt,
  eo as chromeTagScaleAt,
  Zo as contrast,
  Pa as countWord,
  zl as createBoardLayer,
  nu as createBudgetWorkshop,
  tu as createInterviewWorkshop,
  Yd as createLaneWorkshop,
  Jd as createWorkshopMap,
  vt as d,
  Fd as decodeWorkshopFragment,
  Nd as describeFocusDarkroom,
  cd as describeWorkshopEdits,
  Od as e,
  Bd as encodeWorkshopFragment,
  Ii as f,
  yd as gradeQuiz,
  rl as gradeResponse,
  Xc as handoffSummary,
  Ld as hangGalleryPanel,
  eu as industrialWorkshop,
  $d as initialFocusDarkroom,
  vr as interviews,
  Wa as isRuleEdit,
  cl as kendallTauDistance,
  Al as l,
  nt as laneColors,
  os as laterQuestionTypes,
  Yt as layerInk,
  _t as learnRuleLimits,
  Pt as listed,
  Un as listeningRoom,
  td as listeningRoomCaption,
  Jo as luminance,
  bd as markQuizResults,
  Tn as maxCardWeight,
  Es as maxWorkshopCards,
  en as maxWorkshopLines,
  $e as mix,
  Md as moonGallery,
  mr as moveWorkshopCard,
  ld as named,
  Rn as nextWorkshopId,
  Zd as nightTransfer,
  Ed as normalizeFocusDarkroom,
  ed as normalizeListeningRoom,
  Td as normalizeMoonGallery,
  Jc as normalizeOfflineHandoff,
  Yc as offlineHandoff,
  Uc as planStartupMove,
  Ra as pointing,
  ms as printFields,
  Pn as quizAnswerRule,
  Se as quizLimits,
  yi as quizMarkLook,
  Qa as quizQuestionTypes,
  Ya as quizResponseTags,
  kd as quizScoreText,
  gd as quizStageBoard,
  Ol as r,
  pd as readAnswerQuestions,
  Ca as readAppearance,
  lc as readCallout,
  Ar as readPlacements,
  Va as readQuiz,
  md as readQuizKey,
  is as readQuizKeyEntry,
  Id as readResponse,
  as as readResponseKeyEntry,
  Pd as readRevealBody,
  cs as readTally,
  Ad as readTallyBody,
  ml as readTallyShow,
  Rd as readWriteBody,
  ci as readableOn,
  jd as registerRuleControls,
  ad as registerRulebook,
  id as registerWorkshopRules,
  qt as releaseLoad,
  rd as releasePlan,
  Jt as renderLayerShapes,
  Vc as resolveHandoff,
  wc as resolveWorkshopSignals,
  Ka as responseQuestionTypes,
  El as revealAfters,
  Ai as revealRule,
  _d as revealRuleSentence,
  Zc as reviewHandoff,
  ft as roundedBox,
  je as rulebook,
  $a as rulebookLoaded,
  R as said,
  zt as startupExperienceKind,
  ds as tallyAnswered,
  pl as tallyAses,
  kl as tallyCaption,
  yl as tallyCounts,
  gl as tallyRule,
  Sd as tallyRuleSentence,
  hl as tallyShows,
  xr as unquoted,
  ie as validateWorkshop,
  Ta as withAppearance,
  io as workshopBoardKind,
  _n as workshopBoardScope,
  Qc as workshopBudgetResult,
  Wt as workshopCandidate,
  Hi as workshopCardAsNote,
  to as workshopCardAsNoteRefusal,
  wo as workshopCardLabelOf,
  Lc as workshopCardLines,
  Ts as workshopCardLookOf,
  yr as workshopCardNoteText,
  Fi as workshopCardNoteWords,
  zs as workshopCardText,
  ps as workshopCardWeight,
  Di as workshopDestinations,
  er as workshopEditKinds,
  Vo as workshopFinder,
  Gc as workshopFreeSpot,
  Ic as workshopFreshOverride,
  Qd as workshopHardLimit,
  Hd as workshopHasMarks,
  zi as workshopKeepsLink,
  hr as workshopKeepsPicture,
  Fs as workshopLaneCaption,
  Nc as workshopLaneFull,
  Zs as workshopLaneHeader,
  St as workshopLaneHeld,
  Ud as workshopLaneOverridden,
  dt as workshopLanePlaces,
  kt as workshopLaneSpoken,
  or as workshopLaneWeight,
  He as workshopLayout,
  Ml as workshopLean,
  Cn as workshopLineRefusal,
  Yo as workshopLinesOf,
  Ec as workshopLinesSentence,
  jt as workshopNewCardName,
  Bs as workshopNewLine,
  se as workshopNodeIds,
  In as workshopNoteCandidate,
  Cs as workshopNoteIdOf,
  $t as workshopNoteRefusal,
  $n as workshopOverrideCandidate,
  wr as workshopOverrideLine,
  Ac as workshopOverrideMark,
  Gd as workshopOverrideUndone,
  Gs as workshopPositions,
  Lr as workshopPresentationLanes,
  Dd as workshopPresentationScenes,
  za as workshopReferences,
  ut as workshopRefusal,
  Kt as workshopRenamedLines,
  Hc as workshopReserve,
  pi as workshopRuleSchema,
  ze as workshopRules,
  sd as workshopRulesLoaded,
  Vd as workshopScopedId,
  vc as workshopShedMark,
  Kd as workshopStampOverrides,
  Ks as workshopStandInId,
  Cc as workshopTakesLines,
  Ko as workshopTakesNotes,
  Fc as workshopToSlate,
  Tl as workshopWeightOf,
  no as workshopWithLine,
  $c as workshopWithoutCardLines,
  Gi as workshopWithoutLine,
  Wd as writeRuleSentence,
  Jn as writeRules,
  Si as writtenText
};
