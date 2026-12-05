import { N as _o, D as Nt } from "./NoteDefaults-BjVBa8YH.mjs";
const vd = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function xd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: c } = e, f = (g) => typeof g == "string" && g.trim().length > 0 && g.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(g);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: c.trim() };
}
function Id(e) {
  return { ...e, stage: "review", choice: null };
}
function Ad(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function Sd(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const Bn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function Cd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, d = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function Od({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === Bn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === Bn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === Bn.leftLabel && n === Bn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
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
}, Xn = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, ma = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function wa(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(ma))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((d) => !["ink", "paper", "accent"].includes(d));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const d of ["ink", "paper", "accent"]) if (!An(o[d])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, d] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof d != "string" || !Xt[d]) throw new Error("Use a color such as " + Object.keys(Xt).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function ga(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Xn) : []];
}
const An = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function kt(e, t) {
  if (!An(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Ee(e, t, n) {
  if (!An(e) || !An(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function Qo(e) {
  if (!An(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function Vn(e, t) {
  const [n, r] = [Qo(e), Qo(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function eo(e, ...t) {
  return t.reduce((n, r) => Vn(r, e) > Vn(n, e) ? r : n, t[0]);
}
function Ir(e) {
  const t = Qo(e.paper) < 0.18, n = t ? Ee(e.paper, e.ink, 0.06) : Ee(e.paper, e.accent, 0.05), r = t ? Ee(e.paper, e.ink, 0.15) : Ee(e.paper, e.accent, 0.15), o = t ? Ee(e.ink, "#ffffff", 0.35) : Ee(e.paper, "#ffffff", 0.75), i = (d) => {
    const c = eo(d, e.ink, e.paper);
    return Vn(c, d) >= 4.5 ? c : eo(d, "#111111", "#ffffff");
  };
  return {
    dark: t,
    column: n,
    columnLine: t ? Ee(e.paper, e.ink, 0.2) : Ee(e.paper, e.accent, 0.3),
    header: r,
    headerInk: i(r),
    headerLine: t ? Ee(e.paper, e.ink, 0.3) : Ee(e.paper, e.accent, 0.4),
    counter: e.accent,
    counterInk: i(e.accent),
    card: o,
    cardInk: i(o),
    cardLine: Ee(o, e.accent, 0.55),
    title: i(e.paper),
    chip: Ee(e.paper, e.ink, t ? 0.14 : 0.08),
    chipInk: i(Ee(e.paper, e.ink, t ? 0.14 : 0.08)),
    kicker: e.accent,
    kickerInk: i(e.accent),
    badge: Ee(e.paper, e.ink, t ? 0.18 : 0.04),
    badgeInk: i(Ee(e.paper, e.ink, t ? 0.18 : 0.04)),
    badgeLine: Ee(e.paper, e.accent, 0.5)
  };
}
function ya(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, d] = r, c = { ...n };
  if (o.palette) {
    const g = Ir(o.palette);
    return i === "column" ? Object.assign(c, { fill: g.column, line: g.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: g.header, ink: g.headerInk, line: g.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(c, { fill: g.counter, ink: g.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: g.title }) : i === "card" && Object.assign(c, { fill: g.card, ink: g.cardInk, line: g.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const f = o.colors?.[d] && Xt[o.colors[d]];
  return i === "column" ? (f ? (c.fill = kt(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = kt(f, -0.25)) : o.fill && (c.fill = kt(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = kt(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = kt(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (c.fill = f), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = kt(c.fill, -0.12), c.lineWidth = 2, c.line = kt(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = kt(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
function di(e, t, n, r = "") {
  const o = e?.palette, i = o && /^(lane|caption)-(.+)$/.exec(t);
  if (!i) return n;
  const d = Ir(o), [, c, f] = i, g = (x, ...S) => {
    const E = eo(x, ...S);
    return Vn(E, x) >= 4.5 ? E : eo(x, "#111111", "#ffffff");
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
function ka(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const S of Object.keys(ci)) {
    const E = o[S];
    E !== void 0 && (i.push(ci[S][String(E)]), E === "normal" || E === !1 ? delete r[S] : r[S] = E);
  }
  const d = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, g = JSON.stringify(f ?? {}) !== c, y = { ...e, appearance: f };
  f || delete y.appearance;
  const x = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: y, changed: g, said: g ? "The board now has " + x + "." : "The board already has " + x + "." };
}
function Ld(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) n[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function Md(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, c, f, g, y) => ({ id: "look:" + d, label: c, on: f, said: g + ". " + c + " now.", edit: { kind: "set_appearance", ...y } }), i = Object.keys(Xt);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((d) => {
      const c = e.lanes.find((y) => y.id === d)?.label ?? Xn[d], f = n.colors?.[d], g = i[i.indexOf(f) + 1];
      return c && (e.nest?.layout !== "matrix" || Xn[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? Xt[f] : "#ffffff",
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
function ba(e) {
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
function Mn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((x, S) => [x.id, S])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), d = /* @__PURE__ */ new Set([t.id]), c = [t];
  for (; c.length; ) {
    const x = c.pop();
    for (const S of e.cards) {
      if (d.has(S.id)) continue;
      const E = r.get(S.laneId);
      (i ? E > o && x.dependsOn?.includes(S.id) : E < o && S.dependsOn?.includes(x.id)) && (d.add(S.id), c.push(S));
    }
  }
  if (e.cards.filter((x) => d.has(x.id)).some((x) => x.allowedLaneIds && !x.allowedLaneIds.includes(n))) return null;
  const g = { ...e, cards: e.cards.map((x) => d.has(x.id) ? { ...x, laneId: n } : x) }, y = e.lanes[o].capacity;
  return y !== void 0 && Wt(g, n) > y ? null : g;
}
const Td = {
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
}, uo = /* @__PURE__ */ new Map(), va = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function Ed(e) {
  uo.set(e.kind, e);
}
function $d(e) {
  return typeof e == "string" && uo.has(e);
}
function zt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? uo.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Ge(e) {
  const t = uo.get(e);
  if (!t) throw new Error(`The ${va[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let to = null;
function Pd(e) {
  to = e;
}
function xa() {
  return to !== null;
}
function _e() {
  if (!to) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return to;
}
const N = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Rt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], ui = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Ar = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Sr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), Nd = (e) => Ar(Sr(e)), Ia = [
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
], Aa = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Ia.indexOf(e.toLowerCase()), Sa = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Yi(e, t) {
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
const Wo = "[^\\p{L}\\p{N}]", fi = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + ui(t) + "(?:$|" + Wo + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + Wo + ")" + ui(t) + "(?:$|" + Wo + ")", "u").test(e)
], hi = ["first", "second", "third", "fourth", "fifth"];
function Ca(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + hi.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Ar(Sr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? hi.indexOf(o) : Aa(o) - 1;
  return e[i] ?? null;
}
function zo(e, t, n, r, o) {
  const i = Yi(t, n);
  if (i.some((c) => Sa.test(c))) {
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
      const y = e.filter((x) => f(x.label.toLowerCase(), g.toLowerCase()));
      if (y.length === 1) return { item: y[0], rank: c };
      if (y.length > 1) return { several: y };
    }
  const d = o ? Ca(e, t, n) : null;
  return d ? { item: d, rank: fi.length } : {};
}
class Yn extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function Zo(e, t, n, r, o = !1) {
  return { find: (f) => {
    const g = zo(e, f, t, r, o);
    if (g.item) return g.item;
    const y = Yi(f, t), x = y[y.length - 1];
    if (g.pointing) throw new Yn("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (g.several) {
      const E = [...new Set(g.several.map((I) => I.label))];
      throw new Yn(E.length === 1 ? g.several.length + " " + n + "s are called " + N(E[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + N(x) + ": " + Rt(E.slice(0, 6).map(N)) + ". Use the whole name.", "ambiguous", g.several.map((I) => I.id));
    }
    const S = e.map((E) => E.label);
    throw new Yn("There is no " + n + " called " + N(x) + " here." + (S.length && S.length <= 6 ? " The " + n + "s are " + Rt(S.map(N)) + "." : S.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((E) => E.id));
  }, attempt: (f) => zo(e, f, t, r, o).item ?? null, rank: (f) => zo(e, f, t, r, o).rank ?? 1 / 0 };
}
let no = null;
function Rd(e) {
  no = e;
}
const Oa = () => no !== null;
function ie() {
  if (!no) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
  return no;
}
const pi = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function La(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function Ji(e, t) {
  return !!t.free || La(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const Qi = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Ve = [...Qi], Gt = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], Zi = Qi.slice(5);
function oo(e) {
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
}, Xo = {
  "launch-plan": K.launchLanes,
  pipeline: K.pipelineLanes,
  budget: K.budgetLanes,
  "hiring-plan": K.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, xe = (e, t) => Object.fromEntries(Ve.filter((n) => !e.includes(n)).map((n) => [n, t])), Ce = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), de = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), be = (e) => ({ type: "ref", of: "card", about: e }), jo = (e) => ({ map: e }), lt = xe(["map"], K.notMap), Xe = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), Vo = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Ce(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: de("The lane or step."), label: Ce(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: be("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Ce(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": K.releaseLanes, "customer-interviews": K.keepsLanes, "experiment-budget": K.keepsLanes, map: K.mapAddLane, ...Xo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: de("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": K.releaseLanes, "customer-interviews": K.keepsLanes, "experiment-budget": K.keepsLanes, ...Xo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: de("The lane or step it starts in."),
      label: Ce(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Xe("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Xe("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Xe("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...Zi],
    refusals: { "release-plan": K.releaseCards, "customer-interviews": K.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: be("The card or token.") },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: be("The card or token."),
      lane: de("Where it goes."),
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
    fields: { card: be("The token.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: de("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Ve.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": K.launchLanes, budget: K.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: be("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Gt,
    refusals: { ...jo(K.mapCardLanes), ...xe([...Gt, "map"], K.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: be("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...xe(["release-plan", "lanes"], K.notPoints), map: K.mapPoints }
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
    refusals: xe(["lanes"], K.notWeighing)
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
    refusals: { ...xe(["release-plan"], K.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: be("The card."),
      lane: de("The lane."),
      whenPresent: Ce(160, "What it says when the card is there."),
      whenAbsent: Ce(160, "What it says otherwise."),
      label: Ce(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Gt,
    refusals: { ...jo(K.mapOutcome), ...xe([...Gt, "map"], K.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: be("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Gt,
    refusals: { ...jo(K.mapOutcome), ...xe([...Gt, "map"], K.businessCards) }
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
    fields: { lane: de("The lane or step."), before: de("Present it just before this one.", !0), after: de("Present it just after this one.", !0) },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: de("The step it follows."), label: Ce(80, "The new step’s name."), outcome: Ce(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: de("The step it goes in front of."),
      from: de("Only the path from this step is taken over.", !0),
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
    fields: { from: de("Where the path starts."), to: de("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: de("Where the path starts."), to: de("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: de("The step."), outcome: Ce(160, "What it says.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: de("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: de("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: de("The step."), alt: Ce(240, "What the picture shows.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: be("The card the line starts at."), to: be("The card it points to."), label: Ce(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: be("One card."), to: be("The other card.") },
    boards: ["lanes"],
    refusals: Dn()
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
    refusals: Dn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: be("The card."), note: Ce(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: be("The task."),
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
    fields: { card: be("The task that waits."), waitsOn: be("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], K.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: be("The task that waits."), waitsOn: be("The task it waits on.") },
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
    fields: { card: be("The deal or line item."), amount: Xe("Whole currency units.") },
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
    fields: { from: de("The team giving."), to: de("The team receiving."), amount: Xe("Whole currency units.", 1e9, 1) },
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
    refusals: xe(["lanes", "pipeline"], K.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Ce(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: xe(["lanes", "pipeline"], K.noRules) },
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
      lane: de("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: $t([...Object.keys(Xt), "none"], "With lane: its color, or none for its own.")
    },
    boards: Ve,
    refusals: {}
  }
];
function $t(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Dn() {
  return { ...xe(["lanes"], K.businessLines), "release-plan": K.lines, "customer-interviews": K.lines, "experiment-budget": K.lines, map: K.lines };
}
const Ma = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", mi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, Ta = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function Ea(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: Ta(e.max, t) }, e.nullable), description: e.about };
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
const Xi = (e) => "optional" in e && e.optional === !0;
function _d(e) {
  const t = e ? oo(ae(e)) : void 0;
  return Vo.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, d]) => !Xi(d)).map(([d]) => d)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, c]) => [d, Ea(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? K.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const Fn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function $a(e, t) {
  const n = !!e.lanes[0]?.station, r = Zo(e.lanes, n ? Fn.step : Fn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = Zo(e.cards, n ? Fn.token : Fn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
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
function ro(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function wi(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function te(e, t, n = null, r) {
  try {
    return ae(e);
  } catch (o) {
    throw new F(ro(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function Pa(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (Xi(o)) continue;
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
function Na(e, t, n, r, o) {
  const i = structuredClone(e), d = n === "map", c = n === "release-plan", f = $a(i, r), g = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function y(a, b, A, O, $ = null) {
    if (typeof A == "object") {
      const H = a.find((P) => P.id === A.id);
      if (!H) throw new F("That " + O + " is no longer on the workshop.", "gone", $);
      return H;
    }
    const D = a.find((H) => H.id === A);
    if (D) return D;
    try {
      return b.find(A);
    } catch (H) {
      if (!(H instanceof Yn)) throw H;
      const P = H.reason === "ambiguous" ? "ambiguous_reference" : H.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new F(H.message, P, $, void 0, H.candidates.length ? H.candidates : void 0);
    }
  }
  const x = (a, b = null) => y(i.lanes, f.lanes, a, "lane", b), S = (a, b = null) => y(i.cards, f.cards, a, "card", b), E = (a) => {
    try {
      return x(a);
    } catch {
      return null;
    }
  }, I = (a, b, A = {}, O = !0) => ({ board: a, said: b, changed: O, ...A }), C = (a) => pt(i, a), R = (a) => d ? "The presentation opens with " + N(a[0].label) + "." : "The presentation now runs " + a.map((b) => N(b.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return _e().edit(i, t, o, {
      lane: (a) => x(a),
      card: (a) => S(a),
      done: (a, b, A) => I(a, b, A),
      refuse: (a, b = {}) => {
        throw new F(a, b.code ?? "refused", b.laneId ?? null, b.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: a, tray: b, ...A } = t;
    if (b === void 0 && !Object.keys(A).length) throw new F("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (b === void 0 || A.questions === void 0)) throw new F("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const $ = { mode: A.mode ?? O?.mode ?? "practice", tray: b === void 0 ? O.tray : x(b).id, questions: A.questions ?? O.questions }, D = te({ ...i, quiz: $ }, n), H = D.quiz.questions.length, P = JSON.stringify(D.quiz) !== JSON.stringify(O ?? null);
    return I(D, "The knowledge check has " + H + (H === 1 ? " question" : " questions") + ", " + (D.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, P);
  }
  if (t.kind === "set_appearance") {
    const { kind: a, lane: b, ...A } = t;
    if (!Object.keys(A).length) throw new F("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (b === void 0)) throw new F("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (b !== void 0) {
      const D = typeof b == "string" ? b.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", H = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Xn).find(([_, J]) => (typeof b == "object" ? b.id : D) === _ || D === _.slice(2) || D === J.toLowerCase()) : void 0, P = H ? null : x(b);
      O = H ? { key: H[0], label: H[1] } : { key: P.id, label: P.label };
    }
    const $ = ka(i, A, O);
    return I($.board, $.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, $.changed);
  }
  if (Zi.includes(n)) {
    t.kind === "add_card" && gi(t, n, x(t.lane).id);
    const a = {
      card: (A) => S(A),
      lane: (A) => x(A),
      refuse: (A, O = {}) => {
        throw new F(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (A, O = null, $) => te(A, n, O, $),
      done: (A, O, $) => I(A, O, $),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, b = Ge(n).edit(i, t, a);
    if (b) return b;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const a = te(i, n);
      return I(a, "Renamed the " + (d ? "map" : "workshop") + " to " + N(a.title) + ".");
    }
    case "rename_lane": {
      const a = x(t.lane), b = a.label;
      a.label = t.label;
      const A = te(i, n, a.id);
      return I(A, "Renamed " + N(b) + " to " + N(A.lanes.find((O) => O.id === a.id).label) + ".", { laneId: a.id });
    }
    case "rename_card": {
      const a = S(t.card), b = a.label;
      a.label = t.label;
      const A = te(i, n, a.laneId, a.id);
      return I(A, "Renamed " + N(b) + " to " + N(A.cards.find((O) => O.id === a.id).label) + ".", { laneId: a.laneId, cardId: a.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new F("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new F("A lane can hold from 1 to 24 cards.", "refused");
      let a;
      try {
        a = id(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (A) {
        throw new F(ro(A.message, n), "refused");
      }
      const b = a.lanes[a.lanes.length - 1];
      return I(a, "Added the lane " + N(b.label) + ".", { laneId: b.id });
    }
    case "remove_lane": {
      const a = x(t.lane), b = i.cards.filter((A) => A.laneId === a.id);
      if (d) {
        if (b.length) throw new F(N(b[0].label) + " is at " + N(a.label) + ". Move it to another step first.", "refused", a.id);
        if (i.lanes.length <= 2) throw new F("A map needs at least two steps.", "refused", a.id);
      } else {
        if (b.length) throw new F(N(a.label) + " holds " + b.length + (b.length === 1 ? " card" : " cards") + ". Move or remove " + (b.length === 1 ? "it" : "them") + " first.", "refused", a.id);
        if (i.lanes.length <= 2) throw new F("A workshop needs at least two columns.", "refused", a.id);
      }
      i.lanes = i.lanes.filter((A) => A !== a);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== a.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== a.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== a.id));
      return Hn(i, (A) => A.laneId === a.id), i.behaviour && (i.behaviour = _e().dropLane(i.behaviour, a.id)), i.weigh && (i.weigh.for === a.id || i.weigh.against === a.id) && wi(i), I(te(i, n), "Removed the " + g.lane + " " + N(a.label) + ".", { laneId: a.id });
    }
    case "add_card": {
      const a = x(t.lane);
      if (d) {
        if (t.allowedLanes !== void 0) throw new F(K.mapCardLanes, "not_on_this_board", a.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new F("A workshop can have up to 24 cards. Remove one first.", "refused", a.id);
          const _ = Tn(i, "card");
          i.cards.push({ id: _, label: po(t.label?.trim() || zt(i)), laneId: a.id, free: !0 });
          const J = te(i, n, a.id);
          return I(J, "Added " + N(J.cards.find((ne) => ne.id === _).label) + " to " + N(a.label) + ".", { laneId: a.id, cardId: _ });
        }
        let $ = t.label;
        if ($ === void 0) {
          let _ = i.cards.length + 1;
          for (; i.cards.some((J) => J.label === "Token " + _); ) _++;
          $ = "Token " + _;
        }
        const D = new Set([...i.lanes, ...i.cards].map((_) => _.id));
        let H = 1;
        for (; D.has("token-" + H); ) H++;
        i.cards.push({ id: "token-" + H, label: $, laneId: a.id });
        const P = te(i, n, a.id);
        return I(P, "Added " + N(P.cards[P.cards.length - 1].label) + " at " + N(a.label) + ".", { laneId: a.id, cardId: "token-" + H });
      }
      if (gi(t, n, a.id), i.cards.length >= 24) throw new F("A workshop can have up to 24 cards. Remove one first.", "refused", a.id);
      if (a.capacity !== void 0 && C(a.id) >= a.capacity)
        throw new F(N(a.label) + " is full: it holds " + a.capacity + (a.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", a.id);
      const b = t.allowedLanes && [...new Set(t.allowedLanes.map(($) => x($).id))];
      let A;
      try {
        A = sd(i, a.id, { label: t.label?.trim() || zt(i), ...b && { allowedLaneIds: b } });
      } catch ($) {
        throw new F(ro($.message, n), "refused", a.id);
      }
      const O = A.cards[A.cards.length - 1];
      return I(A, "Added " + (O.label ? N(O.label) : "an empty card") + " to " + N(a.label) + ".", { laneId: a.id, cardId: O.id });
    }
    case "remove_card": {
      const a = S(t.card);
      if (d && !a.free && i.cards.filter((b) => !b.free).length === 1) throw new F("A map needs at least one token.", "refused", a.laneId, a.id);
      if (c && i.cards.length === 1) throw new F("A release plan needs at least one feature.", "refused", a.laneId, a.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new F("A launch plan needs at least one task.", "refused", a.laneId, a.id);
      if (i.behaviour?.rules.some((b) => b.kind === "write" && b.card === a.id))
        throw new F(N(a.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", a.laneId, a.id);
      i.cards = i.cards.filter((b) => b !== a);
      for (const b of i.cards)
        b.dependsOn?.includes(a.id) && (b.dependsOn = b.dependsOn.filter((A) => A !== a.id), b.dependsOn.length || delete b.dependsOn);
      return Hn(i, (b) => b.cardId === a.id), I(te(od(i, a.id), n, a.laneId), "Removed the " + g.card + " " + N(a.label) + ".", { laneId: a.laneId, cardId: a.id });
    }
    case "move_card": {
      const a = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : E(t.lane), b = S(t.card, a?.id ?? null), A = x(t.lane, b.laneId);
      return t.index !== void 0 && i.rank?.lane === A.id ? ie().rankMove(e, b, A, t.index, N, () => L(b, A, t.override === !0), I) : L(b, A, t.override === !0);
    }
    case "advance_card": {
      const a = S(t.card), b = i.lanes.find((O) => O.id === a.laneId), A = b.station.next.map((O) => i.lanes.find(($) => $.id === O)).filter((O) => !!O);
      if (!A.length) throw new F(N(a.label) + " is at " + N(b.label) + ", and no path leads on from there.", "refused", b.id, a.id);
      if (A.length > 1)
        throw new F("From " + N(b.label) + " the path goes to " + A.map((O) => N(O.label)).join(" or ") + ". Say which, such as “Move " + a.label + " to " + A[0].label + "”.", "refused", b.id, a.id);
      return L(a, A[0]);
    }
    case "set_lane_capacity": {
      const a = x(t.lane), b = i.behaviour && _e().setLimit(i, a.id, t.capacity, o);
      if (typeof b == "string") throw new F(b, "refused", a.id);
      if (b) return I(b, N(a.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: a.id });
      const A = d ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete a.capacity, I(te(i, n, a.id), d ? "Removed the limit at " + N(a.label) + "." : N(a.label) + " now holds any number of " + A + "s.", { laneId: a.id });
      const O = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new F((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", a.id);
      const $ = c ? i.cards.reduce((D, H) => D + (H.laneId === a.id ? H.points ?? 1 : 0), 0) : C(a.id);
      if ($ > t.capacity)
        throw new F(N(a.label) + " already holds " + $ + " " + A + ($ === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", a.id);
      return a.capacity = t.capacity, I(te(i, n, a.id), N(a.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: a.id });
    }
    case "set_card_lanes": {
      const a = S(t.card);
      if (t.lanes === null)
        return delete a.allowedLaneIds, I(te(i, n, a.laneId, a.id), N(a.label) + " can now go in any lane.", { laneId: a.laneId, cardId: a.id });
      const b = [...new Set(t.lanes.map((O) => x(O)))], A = i.lanes.find((O) => O.id === a.laneId);
      if (!b.includes(A)) throw new F(N(a.label) + " is in " + N(A.label) + " now. Include " + N(A.label) + ", or move the card first.", "refused", A.id, a.id);
      return a.allowedLaneIds = b.map((O) => O.id), I(te(i, n, a.laneId, a.id), N(a.label) + " can now go only in " + Rt(b.map((O) => N(O.label))) + ".", { laneId: a.laneId, cardId: a.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new F("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (wi(i), I(te(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new F("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const a = x(t.for), b = x(t.against);
      if (a === b) throw new F("Weigh two different columns against each other.", "refused", a.id);
      return i.weigh?.for === a.id && i.weigh.against === b.id ? I(i, N(a.label) + " is already weighed against " + N(b.label) + ".", { laneId: a.id }, !1) : (i.weigh = { for: a.id, against: b.id }, I(te(i, n, a.id), "Weighing " + N(a.label) + " against " + N(b.label) + ": each card counts its weight (1 if it has none).", { laneId: a.id }));
    }
    case "set_card_points": {
      const a = S(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new F(K.notPoints, "not_on_this_board", a.laneId, a.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > Sn) throw new F("A card weighs from 1 to " + Sn + ".", "refused", a.laneId, a.id);
        const b = rs(a) === t.points && a.points !== void 0;
        return a.points = t.points, I(te(i, n, a.laneId, a.id), N(a.label) + " now weighs " + t.points + ".", { laneId: a.laneId, cardId: a.id }, !b);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new F("A feature takes from 1 to 24 points.", "refused", a.laneId, a.id);
      return a.points = t.points, I(te(i, n, a.laneId, a.id), N(a.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: a.laneId, cardId: a.id });
    }
    case "set_card_dependencies": {
      const a = S(t.card), b = [...new Set(t.dependsOn.map((O) => S(O)))], A = { laneId: a.laneId, cardId: a.id };
      if (t.mode === "remove") {
        const O = b.filter(($) => a.dependsOn?.includes($.id));
        if (!O.length) throw new F(N(a.label) + " does not depend on " + Rt(b.map(($) => N($.label))) + ".", "refused", a.laneId, a.id);
        return a.dependsOn = a.dependsOn.filter(($) => !O.some((D) => D.id === $)), a.dependsOn.length || delete a.dependsOn, I(te(i, n, a.laneId, a.id), N(a.label) + " no longer depends on " + Rt(O.map(($) => N($.label))) + ".", A);
      }
      if (!b.length) {
        if (t.mode === "add") throw new F("Name the features " + N(a.label) + " depends on.", "refused", a.laneId, a.id);
        return delete a.dependsOn, I(te(i, n, a.laneId, a.id), N(a.label) + " no longer depends on anything.", A);
      }
      if (b.includes(a)) throw new F("A feature can’t depend on itself.", "refused", a.laneId, a.id);
      return a.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? a.dependsOn ?? [] : [], ...b.map((O) => O.id)])], I(te(i, n, a.laneId, a.id), N(a.label) + " now depends on " + Rt(b.map((O) => N(O.label))) + ".", A);
    }
    case "set_outcome": {
      const a = S(t.card), b = x(t.lane), A = i.signals ?? (i.signals = []), O = t.label, $ = O === void 0 ? A.filter((_) => _.cardId === a.id && _.laneId === b.id) : A.filter((_) => _.cardId === a.id && _.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && $.length > 1) throw new F("Two outcomes on this card have that name.", "refused", b.id, a.id);
      if (!$.length && A.length >= 24) throw new F("A workshop can have up to 24 outcomes. Remove one first.", "refused", b.id, a.id);
      let D = 1;
      for (; A.some((_) => _.id === "signal-" + D); ) D++;
      const P = { label: O ?? $[0]?.label ?? (a.label + " in " + b.label).slice(0, 80).trim(), cardId: a.id, laneId: b.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return $.length ? Object.assign($[0], P) : A.push({ id: "signal-" + D, ...P }), I(te(i, n, b.id, a.id), "When " + N(a.label) + " is in " + N(b.label) + " the workshop says " + N(t.whenPresent) + ". Otherwise it says " + N(t.whenAbsent) + ".", { laneId: b.id, cardId: a.id });
    }
    case "remove_outcome": {
      const a = S(t.card), b = (i.signals ?? []).filter((A) => A.cardId === a.id);
      if (t.outcome === void 0) {
        if (!b.length) throw new F(N(a.label) + " has no outcome to remove.", "refused", a.laneId, a.id);
        Hn(i, (A) => A.cardId === a.id);
      } else {
        const A = y(b, Zo(b, "outcomes?", "outcome"), t.outcome, "outcome", a.laneId);
        Hn(i, (O) => O.id === A.id);
      }
      return I(te(i, n, a.laneId, a.id), "Removed the outcome from " + N(a.label) + ".", { laneId: a.laneId, cardId: a.id });
    }
    case "set_presentation_order": {
      const a = t.lanes.map((b) => x(b));
      if (a.length !== i.lanes.length || new Set(a).size !== i.lanes.length) throw new F("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = a.map((b) => b.id), I(te(i, n), R(a));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new F("Say before or after, not both.", "invalid_edit");
      const a = x(t.lane), b = t.before ?? t.after, A = b === void 0 ? void 0 : x(b);
      if (A && A.id === a.id) throw new F("Choose two different scenes.", "refused", a.id);
      const O = Er(i).filter(($) => $.id !== a.id);
      return O.splice(A ? O.findIndex(($) => $.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, a), i.presentationOrder = O.map(($) => $.id), I(te(i, n, a.id), R(O), { laneId: a.id });
    }
    case "add_station": {
      const a = x(t.from);
      let b;
      try {
        b = Gi(i, a.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new F(O.message, "refused", a.id);
      }
      const A = b.lanes[b.lanes.length - 1];
      return I(b, "Added a path from " + N(a.label) + " to " + N(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const a = x(t.before), b = t.from === void 0 ? void 0 : x(t.from), A = b ? [b] : i.lanes.filter((D) => D.station.next.includes(a.id));
      if (b && !b.station.next.includes(a.id))
        throw new F("There is no path from " + N(b.label) + " to " + N(a.label) + ". Try “Add " + t.label + " after " + b.label + "”.", "refused", b.id);
      if (!A.length) throw new F("Nothing leads to " + N(a.label) + " yet. Try “Add " + t.label + " after " + a.label + "”.", "refused", a.id);
      let O;
      try {
        O = Gi(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (D) {
        throw new F(D.message, "refused", a.id);
      }
      const $ = O.lanes[O.lanes.length - 1];
      for (const D of O.lanes)
        A.some((H) => H.id === D.id) && (D.station.next = [...new Set(D.station.next.map((H) => H === a.id ? $.id : H))]);
      return $.station.next = [a.id], I(te(O, n, $.id), "Added " + N($.label) + " before " + N(a.label) + ".", { laneId: $.id });
    }
    case "connect_stations": {
      const a = x(t.from), b = x(t.to);
      if (a.id === b.id) throw new F("Connect two different steps.", "refused", a.id);
      return a.station.next.includes(b.id) ? I(i, N(a.label) + " already leads to " + N(b.label) + ".", { laneId: a.id }, !1) : (a.station.next.push(b.id), I(te(i, n, a.id), "Connected " + N(a.label) + " to " + N(b.label) + ".", { laneId: a.id }));
    }
    case "disconnect_stations": {
      const a = x(t.from), b = x(t.to);
      if (!a.station.next.includes(b.id)) throw new F("There is no path between " + N(a.label) + " and " + N(b.label) + ".", "refused", a.id);
      return a.station.next = a.station.next.filter((A) => A !== b.id), I(te(i, n, a.id), "Removed the path from " + N(a.label) + " to " + N(b.label) + ".", { laneId: a.id });
    }
    case "set_station_outcome": {
      const a = x(t.station);
      return a.station.outcome = t.outcome, I(te(i, n, a.id), "Changed what happens at " + N(a.label) + ".", { laneId: a.id });
    }
    case "set_station_position": {
      const a = x(t.station);
      return Object.assign(a.station, { column: t.column, row: t.row }), I(te(i, n, a.id), "Moved " + N(a.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: a.id });
    }
    case "set_station_image": {
      const a = x(t.station);
      return t.image === null ? (delete a.station.image, I(te(i, n, a.id), "Removed the image at " + N(a.label) + ".", { laneId: a.id })) : (a.station.image = { src: t.image.src, alt: t.image.alt }, I(te(i, n, a.id), "Updated the image at " + N(a.label) + ".", { laneId: a.id }));
    }
    case "set_station_image_alt": {
      const a = x(t.station);
      if (!a.station.image) throw new F("Add a station image before changing its description.", "refused", a.id);
      return a.station.image.alt = t.alt, I(te(i, n, a.id), "Updated the image description at " + N(a.label) + ".", { laneId: a.id });
    }
    case "connect_cards":
    case "connect_note": {
      const a = S(t.card);
      let b = a.id, A, O;
      if (t.kind === "connect_cards") {
        const _ = S(t.to, a.laneId);
        if (_.id === a.id) throw new F("A line joins two different cards.", "refused", a.laneId, a.id);
        A = _.id, O = N(_.label);
      } else {
        const _ = t.note.trim();
        if (i.cards.some((J) => J.id === _) || i.lanes.some((J) => J.id === _))
          throw new F("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", a.laneId, a.id);
        A = _, O = "the note " + _, t.direction === "from_note" && ([b, A] = [A, b]);
      }
      const $ = $s(i, b, A, t.label ? { label: t.label } : {}), D = In(i, $);
      if (D) throw new F(D, "refused", a.laneId, a.id);
      const H = Zn(i, $), P = b === a.id;
      return I(
        H,
        P ? "Drew a line from " + N(a.label) + " to " + O + "." : "Drew a line from " + O + " to " + N(a.label) + ".",
        { laneId: a.laneId, cardId: a.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const a = S(t.card), b = t.kind === "disconnect_cards" ? S(t.to, a.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? N(i.cards.find((D) => D.id === b).label) : "the note " + b, O = (D) => D.parentId === a.id && D.childId === b || D.parentId === b && D.childId === a.id, $ = i.lines ?? [];
      return $.some(O) ? (i.lines = $.filter((D) => !O(D)), I(te(i, n, a.laneId, a.id), "Took away the line between " + N(a.label) + " and " + A + ".", { laneId: a.laneId, cardId: a.id })) : I(e, N(a.label) + " and " + A + " are not joined by a line.", { laneId: a.laneId, cardId: a.id }, !1);
    }
  }
  throw new F("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(a, b, A = !1) {
    const O = { laneId: b.id, cardId: a.id };
    if (a.laneId === b.id)
      return I(e, N(a.label) + " is already " + (d ? "at " : "in ") + N(b.label) + ".", O, !1);
    const $ = St(e, a.id, b.id);
    if (!$) {
      const D = ut(e, a.id, b.id) ?? "That move is not available.", H = Ln(e, a.id, b.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && H) return I(te(H, n, b.id, a.id), "Moved " + N(a.label) + " to " + N(b.label) + " anyway. " + D, O);
      const P = new F(D, "refused", b.id, a.id);
      throw H && (P.overridable = !0), P;
    }
    return I(te($, n, b.id, a.id), "Moved " + N(a.label) + " to " + N(b.label) + ".", O);
  }
}
function gi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new F(r === "amount" ? K.notAmounts : K.notTasks, "not_on_this_board", n);
}
function Hn(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function Ye(e, t, n = {}) {
  const r = (x) => ({ refused: { index: 0, kind: null, laneId: null, ...x } });
  let o;
  try {
    o = ae(e);
  } catch (x) {
    return r({ reason: "The workshop cannot be read: " + (x instanceof Error ? x.message : String(x)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], c = [], f = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [x, S] of t.entries()) {
    const E = S?.kind, I = Vo.find(($) => $.kind === E);
    if (!S || typeof S != "object" || !I)
      return r({
        index: x,
        kind: typeof E == "string" ? E : null,
        code: "invalid_edit",
        reason: "There is no edit called " + N(String(E)) + ". The edits are " + Rt(Vo.map(($) => $.kind)) + "."
      });
    const C = Pa(S, I);
    if (C) return r({ index: x, kind: I.kind, code: "invalid_edit", reason: C });
    const R = oo(o);
    if (!I.boards.includes(R))
      return r({ index: x, kind: I.kind, code: "not_on_this_board", reason: I.refusals[R] ?? "This workshop does not take " + I.kind + "." });
    const L = (S.kind === "move_card" || S.kind === "set_task" || S.kind === "nest_card" || S.kind === "place_tile") && S.override !== !0, a = ($, D) => {
      if (!L || $ !== "refused") return { reason: D };
      const H = Ye(o, [{ ...S, override: !0 }], n);
      return "refused" in H ? { reason: D } : { reason: H.report.overrides?.[0]?.sentence ?? D, overridable: !0 };
    };
    let b;
    try {
      b = Na(o, S, R, n.selection, f);
    } catch ($) {
      if (!($ instanceof F)) throw $;
      const D = $.overridable ? { reason: $.reason, overridable: !0 } : a($.code, $.reason);
      return r({
        index: x,
        kind: I.kind,
        ...D,
        code: $.code,
        laneId: $.laneId,
        ...$.cardId && { cardId: $.cardId },
        ...$.candidates && { candidates: $.candidates },
        ...$.limits && { limits: $.limits }
      });
    }
    const A = o.behaviour && !Ma(I.kind) && I.kind !== "set_appearance" ? _e().check(o, b.board) : null;
    if (A && "refused" in A)
      return r({ index: x, kind: I.kind, ...a("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const O = Wa(o, b.board);
    if (O) return r({ index: x, kind: I.kind, reason: O, code: "not_on_this_board", laneId: b.laneId ?? null });
    if (S.override === !0)
      for (const $ of b.board.cards)
        $.override && Yl(o, $) && c.push({ index: x, cardId: $.id, laneId: $.laneId, fromLaneId: $.override.from, sentence: $.override.sentence });
    o = b.board, d.push({
      index: x,
      kind: I.kind,
      said: b.said,
      changed: b.changed ?? !0,
      ...b.laneId && { laneId: b.laneId },
      ...b.cardId && { cardId: b.cardId }
    });
  }
  const g = new Map(i.cards.map((x) => [x.id, x.laneId])), y = o.cards.flatMap((x) => {
    const S = g.get(x.id);
    return S === void 0 || S === x.laneId ? [] : [{ cardId: x.id, fromLaneId: S, toLaneId: x.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: y, ...c.length && { overrides: c } } };
}
function Ra(e, t) {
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
const _a = {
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
function Wa(e, t) {
  const n = ae(e), r = oo(n);
  let o;
  try {
    o = ae(t);
  } catch (f) {
    return ro(f instanceof Error ? f.message : String(f), r);
  }
  const i = oo(o), d = (f, g) => f.lanes.length === g.lanes.length && f.lanes.every((y) => g.lanes.some((x) => x.id === y.id)), c = (f, g) => f.lanes.every((y, x) => g.lanes[x]?.id === y.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(n, o) ? K.keepsCards : K.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return K.keepsOrder;
  if (pe(n) && i === r && r !== "grid" && !(d(n, o) && c(n, o))) return Xo[r];
  if (pe(n) && i === r) {
    const f = Ra(n, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(n, o)) return K.releaseLanes;
    if (!c(n, o)) return K.releaseOrder;
    if (o.cards.some((f) => !n.cards.some((g) => g.id === f.id))) return K.releaseCards;
  }
  return r !== i ? "This board is a " + _a[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? _e().replacement(n, o) : null;
}
const za = ["single", "multi", "truefalse", "order", "match", "sort"], ja = ["place", "estimate", "rank", "tree", "slot"], Wd = ["connect", "quadrant", "spot", "band", "route"], zd = (e) => za.includes(e), jd = (e) => ja.includes(e), qd = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], bt = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), qa = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, ce = (e) => {
  throw new Error(e);
}, er = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : ce(t), Kt = (e, t) => typeof e == "string" && qa.test(e) ? e : ce(t);
function yi(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? ce(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? ce("Use plain text without control characters.") : e.trim();
}
const tr = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && ce(n + " does not take " + r + ".");
};
function Ba(e, t, n) {
  const r = er(e, "A knowledge check’s questions are an object.");
  tr(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && ce("A knowledge check is for practice or graded.");
  const o = Kt(r.tray, "Name the column answer chips start in.");
  t.includes(o) || ce("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > bt.questions) && ce("A knowledge check has 1 to " + bt.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), c = r.questions.map((f, g) => {
    const y = er(f, "A question is an object.");
    tr(y, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const x = Kt(y.qid, "Question IDs are short alphanumeric slugs.");
    d.has(x) && ce("Each question has its own ID."), d.add(x);
    const S = yi(y.prompt, bt.prompt, "Question " + (g + 1));
    (!Array.isArray(y.lanes) || y.lanes.length < 1 || y.lanes.length > bt.columns) && ce("Question " + (g + 1) + " has 2 to " + bt.columns + " columns to answer in.");
    const E = y.lanes.map((C) => Kt(C, "Name a question’s columns by their IDs."));
    new Set(E).size !== E.length && ce("Question " + (g + 1) + " names each column once."), E.some((C) => !t.includes(C)) && ce("Question " + (g + 1) + " names a column that is not on the board."), E.includes(o) && ce("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: x, prompt: S, lanes: E, cards: [] };
    return y.labels !== void 0 && ((!Array.isArray(y.labels) || y.labels.length !== E.length) && ce("Question " + (g + 1) + " says what each of its columns says, one each."), I.labels = y.labels.map((C) => yi(C, bt.label, "A choice"))), (!Array.isArray(y.cards) || y.cards.length < 1 || y.cards.length > bt.sortCards) && ce("Question " + (g + 1) + " has 1 to " + bt.sortCards + " answer chips."), I.cards = y.cards.map((C) => {
      const R = Kt(C, "Name a question’s answer chips by their IDs.");
      return n.includes(R) || ce("Question " + (g + 1) + " names an answer chip that is not on the board."), i.has(R) && ce("Each answer chip answers one question."), i.add(R), R;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: c };
}
const Bd = (e, t) => ie().readAnswerQuestions(e, t), Dd = (e, t, n) => ie().readQuizKeyEntry(e, t, n);
function Da(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const Fd = (e, t) => ie().readQuizKey(e, t);
function Fa(e, t) {
  const n = e.quiz ?? ce("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && ce("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = er(o, "A placement is an object.");
    tr(i, ["cardId", "laneId", "index"], "A placement");
    const d = Kt(i.cardId, "A placement names a chip by its ID."), c = Kt(i.laneId, "A placement names a column by its ID."), f = n.questions.find((y) => y.cards.includes(d)) ?? ce("That chip is not an answer on this board.");
    r.has(d) && ce("Place each chip once."), r.add(d), c !== n.tray && !f.lanes.includes(c) && ce("That chip answers question " + (n.questions.indexOf(f) + 1) + ": put it in one of its columns.");
    const g = i.index === void 0 ? 0 : i.index;
    return (typeof g != "number" || !Number.isInteger(g) || g < 0 || g > 24) && ce("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: c, index: g };
  });
}
function Hd(e, t) {
  const n = Fa(e, t), r = new Map(n.map((f) => [f.cardId, f])), o = e.cards.map((f) => r.has(f.id) ? { ...f, laneId: r.get(f.id).laneId } : { ...f }), i = (f, g) => r.has(f.id) ? r.get(f.id).index : 25 + g, d = o.map((f, g) => ({ card: f, i: g, r: i(f, g) })), c = e.lanes.flatMap((f) => d.filter((g) => g.card.laneId === f.id).sort((g, y) => g.r - y.r || g.i - y.i).map((g) => g.card));
  return { ...e, cards: c };
}
function Gd(e, t) {
  const n = e.quiz ?? ce("This board is not a knowledge check."), r = n.questions.find((g) => g.qid === t) ?? ce("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((g) => o.has(g.id)).map((g) => {
    const y = r.lanes.indexOf(g.id);
    return y >= 0 && r.labels ? { ...g, label: r.labels[y] } : { ...g };
  }), d = new Set(r.cards), c = Da(e), f = e.behaviour && c ? { ...e.behaviour, rules: e.behaviour.rules.map((g) => g.id === c.id ? { ...g, questions: c.questions.filter((y) => y.qid === t) } : g) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((g) => d.has(g.id)).map((g) => ({ ...g })),
    quiz: { ...n, questions: [{ ...r }] },
    ...f && { behaviour: f }
  };
}
const Ud = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Kd(e, t, n) {
  return ie().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Yd(e) {
  return e.score + " of " + e.max;
}
const ki = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Jd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? ki.right : ki.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
const Qd = (e) => ie().answerRuleSentence(e), Zd = (e, t, n) => ie().answerRuleCheck(e, t, n);
function Ha(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function Xd(e, t, n) {
  return ie().readResponseKeyEntry(e, t, n);
}
function Vd(e, t) {
  return ie().readResponse(e, t);
}
function ec(e, t, n) {
  return ie().gradeResponse(e, t, n);
}
const Ga = ["after-answer", "always", "host"], tc = ["counts", "distribution", "rank", "heat", "edges"];
function nc(e) {
  if (!Ga.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function Vi(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return ie().readDistribution(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: d, ...c } = n;
    return Vi(c, t);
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
const oc = (e) => ie().tallyRuleSentence(e);
function Ua(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function es(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function Ka(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Ya(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((x) => x.kind === "write" && x.on).map((x) => x.card) ?? []), o = e.cards.filter((x) => x.laneId === t);
  if (r.size && o.length && o.every((x) => r.has(x.id))) return n ? "Your answer" : "";
  const i = Ua(e);
  if (!i || t === e.quiz?.tray) return null;
  const d = e.tally?.viewer === "host";
  if (i.show === "host" && !d) return null;
  if (i.show === "after-answer" && !d && !es(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: f } = Ka(e), g = c[t] ?? 0, y = f ? Math.round(100 * g / f) : 0;
  return n ? y + " percent, " + g + " of " + f : y + "% · " + g;
}
const Ja = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), nr = (e) => {
  const [t, n, r] = e.map(Ja);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Qa = (e, t) => {
  const [n, r] = [nr(e), nr(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function ts(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; nr(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Qa(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const bi = Object.freeze({
  backgroundColor: _o.sticky.style.backgroundColor,
  textColor: _o.sticky.style.foregroundColor,
  borderColor: ts(_o.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), rc = "#fffdf6", Za = 48, _t = 44, It = 4, At = 40, Cr = 22, ns = 84, vi = (e) => Math.min(_t, Math.max(Cr, Math.ceil(e * 1.45) + 14)), Or = 98, Xa = 88, Va = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function os(e, t, n, r = 228, o = Cr, i = !0) {
  if (!i) {
    const y = Math.min(r, n), x = t + Or - It - o, S = { x: e + 8, y: t + 6, width: r, height: Math.max(At, x - It - (t + 6)) }, E = { x: e + 8 + Math.round((r - y) / 2), y: x, width: y, height: o };
    return { label: S, counter: E, strip: { x: e + 8, y: S.y + At + It, width: r, height: _t } };
  }
  const d = { x: e + 8, y: t + 6, width: r - Za, height: At }, c = d.y + d.height + It, f = Math.min(ns, n), g = { x: e + 8 + r - _t - It - f, y: c + (_t - o) / 2, width: f, height: o };
  return { label: d, counter: g, strip: { x: e + 8, y: c, width: r, height: _t } };
}
function el(e, t, n, r = 228, o = Cr, i = At) {
  const d = Math.min(ns, n), c = Math.max(At, Math.min(i, Or - 6 - It)), f = { x: e + 8, y: t + 6, width: r - d - It, height: c }, g = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((At - o) / 2)), width: d, height: o };
  return { label: f, counter: g, strip: { x: e + 8, y: f.y + At + It, width: r, height: _t } };
}
function tl(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function qo(e, t, n, r) {
  for (let g = t; g > 11; g--) {
    const y = Math.max(1, Math.floor(n / (g * 0.55)));
    if (e.split(`
`).reduce((S, E) => S + Math.max(1, Math.ceil(E.length / y)), 0) * g * 1.3 <= r) return { text: e, fontSize: g };
  }
  const o = Math.min(t, 11), d = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const c = e.slice(0, Math.max(1, d - 1)), f = c.lastIndexOf(" ");
  return { text: (f > d / 2 ? c.slice(0, f) : c).trimEnd() + "…", fontSize: o };
}
function ic(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function nl(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), c = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...c && { caption: r(c) } };
  }) };
}
const Sn = 5, rs = (e) => e.points ?? 1;
function or(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? rs(r) : 0), 0);
}
function ol(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (f) => ({ laneId: f, label: e.lanes.find((g) => g.id === f)?.label ?? f, weight: or(e, f) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: c };
}
function rl(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= Sn ? { label: n[1].trim(), weight: r } : { label: t };
}
const sc = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function ac(e) {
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
function il(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function lc(e, t) {
  return il(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const is = ["firstPrint", "secondPrint", "thirdPrint"], ss = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function dc(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...ss, route: t.route };
  for (const r of is) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function cc(e = new URLSearchParams()) {
  const t = { ...ss };
  for (const r of is) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function uc(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const fc = ["answer", "arrive", "all-placed", "host"], sl = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), hc = (e) => ie().readRevealBody(e), pc = (e, t) => ie().readWriteBody(e, t), mc = (e) => ie().revealRuleSentence(e), wc = (e, t) => ie().writeRuleSentence(e, t);
function xi(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Gn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function Ii(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, sl.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function al(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = cl(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), dl(t), t;
}
function ll(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function dl(e) {
  return e && ll(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function Bo(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function yn(e) {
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
function cl(e) {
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
function kn() {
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
}, ul = "var(--slatebox-board-font, system-ui, sans-serif)", rr = "http://www.w3.org/2000/svg", Ai = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function dt(e, t, n) {
  const r = document.createElementNS(rr, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Ai(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Ai(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function Do(e, t, n) {
  n && (t.setAttribute("data-board-anim", n.kind), Oa() && ie().animateOnce(e, t, n));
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
      e.appendChild(g), Do(e, g, f.anim);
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
      e.appendChild(g), Do(e, g, f.anim);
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
      g.style.setProperty("font-family", f.font ?? ul), f.lines && f.lines.length > 1 ? f.lines.forEach((y, x) => {
        const S = dt("tspan", { x: f.x, dy: x ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        S.textContent = x < f.lines.length - 1 ? y + " " : y, g.appendChild(S);
      }) : g.textContent = f.text, e.appendChild(g);
    } else {
      if (f.unlink && n) {
        const { cardId: y, waitsOn: x, label: S } = f.unlink, E = x + ">" + y, I = r?.armed === E, C = dt("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": E,
          "aria-label": I ? S + ". " + (f.unlink.armed ?? "Tap again to remove it") + "." : S,
          role: "button",
          tabindex: 0,
          ...I ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: I ? Yt.refuse : "transparent" });
        let R = !1;
        C.addEventListener("pointerdown", (L) => {
          L.stopPropagation(), R = L.pointerType === "touch" || L.pointerType === "pen";
        }), C.addEventListener("click", (L) => {
          if (L.stopPropagation(), R && r && r.armed !== E) {
            r.arm(E);
            return;
          }
          r?.arm(null), n(y, x);
        }), C.addEventListener("keydown", (L) => {
          L.key !== "Enter" && L.key !== " " || (L.preventDefault(), L.stopPropagation(), n(y, x));
        }), C.addEventListener("focus", () => {
          C.style.setProperty("stroke", Yt.accept), C.setAttribute("opacity", "0.35");
        }), C.addEventListener("blur", () => {
          I || (C.style.setProperty("stroke", "transparent"), C.removeAttribute("opacity"));
        }), e.appendChild(C), c.push(C);
      } else if (f.pick && o) {
        const { key: y, label: x } = f.pick, S = dt("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": y,
          "data-board-pick": "",
          "aria-label": x,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        S.addEventListener("pointerdown", (E) => E.stopPropagation()), S.addEventListener("click", (E) => {
          E.stopPropagation(), o(y);
        }), S.addEventListener("keydown", (E) => {
          E.key !== "Enter" && E.key !== " " || (E.preventDefault(), E.stopPropagation(), o(y));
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
      if (e.appendChild(g), Do(e, g, f.anim), f.arrow) {
        const { x: y, y: x, angle: S } = f.arrow;
        e.appendChild(dt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${y} ${x}) rotate(${S})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const y = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, x = dt("text", {
          x: y.x,
          y: y.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Yt.refuse });
        x.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(x);
      }
    }
  d && c.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Si(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function fl(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(rr, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(rr, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && Si(i) && r.appendChild(i);
  }) : null;
  c?.observe(r, { childList: !0 });
  let f = null, g;
  const y = {
    armed: null,
    arm(S) {
      clearTimeout(g), y.armed = S, S && (g = setTimeout(() => y.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && x.draw(...f);
    }
  }, x = {
    draw(S, E, I) {
      if (d || !r) return;
      f = [S, E, I];
      const { origin: C } = I, R = t(E ?? S, I, S), L = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${C.x} ${C.y})`), A.toggleAttribute("data-workshop-focused", !!I.boardFocused);
      Jt(o, R.filter((A) => !L(A)), I.onUnlink, y, I.onPick), Jt(i, R.filter(L));
      const a = I.above && I.above.parentNode === r ? I.above : null, b = a ? a.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== a) && r.insertBefore(o, b === o ? o.nextSibling : b), i.firstChild && (i.parentNode !== r || Si(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, c?.disconnect(), clearTimeout(g), o.remove(), i.remove();
    }
  };
  return x;
}
const ye = {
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
}, Un = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, hl = (e) => e.replace(/\.$/, ""), pl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Lr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return ml(e);
  const t = [], n = ol(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, c = (f) => t.push(d ? { ...f, warn: d } : f);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: Un(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: Un(e, i.into) + " needs " + (i.needs ?? []).map((f) => pl[f] ?? f).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, g) => [r[g], f]) });
      else {
        const f = i.from, g = i.to.filter((y) => Math.abs(r.indexOf(y) - r.indexOf(f)) === 1).map((y) => [f, y]);
        c({ icon: "oneway", text: Un(e, f) + " → " + i.to.map((y) => Un(e, y)).join(" or ") + " only", seams: g });
      }
  }
  return t;
}
function ml(e) {
  if (!xa()) return [];
  let t;
  try {
    t = _e().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = hl(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: d, text: wl(o), ...i && { warn: i } });
  }
  return n;
}
function wl(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const ct = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function as(e, t, n, r, o = 12) {
  const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (g, y, x) => `A${+y * i} ${+x * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (g, y, x) => `${+(t + +y * i).toFixed(1)},${+(n + +x * i).toFixed(1)}`), c = (f, g = 1.6) => ({ t: "path", d: d(f), color: r, width: g * i });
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
function io(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + ct(e.text, 13 * t, n) + 10 * t);
}
function bn(e, t, n, r, o = {}) {
  const i = 24 * r, d = 10 * r, c = n.icon ? 17 * r : 0, f = o.width ?? io(n, r, o.bold), g = o.ink ?? ye.chipInk, y = [{
    t: "path",
    d: Mr(e, t, f, i, i / 2),
    color: n.warn ? ye.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? ye.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && y.push(...as(n.icon, e + d, t + 6 * r, g, 12 * r));
  const x = o.width !== void 0 && !n.icon;
  return y.push({
    t: "text",
    x: x ? e + f / 2 : e + d + c,
    y: t + 16.5 * r,
    text: n.text,
    color: g,
    size: 13 * r,
    role: o.role ?? "legend",
    ...x && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), y;
}
const gl = (e, t) => Math.round(24 * t + ct(e.toUpperCase(), 13 * t, !0) * 1.22);
function Ci(e, t, n, r, o = ls) {
  return [
    { t: "path", d: Mr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...as(e, t - 6, n - 6, o.badgeInk)
  ];
}
const ls = {
  title: ye.title,
  chip: ye.chip,
  chipInk: ye.chipInk,
  kicker: ye.focus,
  kickerInk: ye.focusInk,
  badge: ye.badge,
  badgeInk: ye.badgeInk,
  badgeLine: ye.badgeLine
};
function ir(e) {
  const t = e.appearance?.palette;
  if (!t) return ls;
  const n = Ir(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Oi = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function sr(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), d = [];
  let c = "";
  for (const y of i) {
    const x = c ? c + " " + y : y;
    c && ct(x, t, o) > n ? (d.push(c), c = y) : c = x;
  }
  if (c && d.push(c), d.length <= r) return d;
  const f = d.slice(0, r);
  let g = f[r - 1];
  for (; g.length > 1 && ct(g + "…", t, o) > n; ) g = g.replace(/\s*\S+$/, "") || g.slice(0, -1);
  return f[r - 1] = g.replace(/[\s,.;:–-]+$/, "") + "…", f;
}
function yl(e, t, n, r = 3) {
  let o = sr(e, t, n, r);
  const i = o.length;
  if (i < 2 || o[i - 1].endsWith("…")) return o;
  for (let d = n - 8; d >= n / 2; d -= 8) {
    const c = sr(e, t, d, r);
    if (c.length !== i || c[i - 1].endsWith("…")) break;
    o = c;
  }
  return o;
}
const kl = "Preview · not added yet", ar = 24, Cn = 6, bl = 2.5, lr = (e) => Math.round(Math.min(Cn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Jn = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function ds(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Cn, Math.max(1, n.scale ?? 1)), d = i > bl || n.lesson ? [] : Lr(e), c = n.lesson ? ar : 18, f = c * i, g = (n.lesson ? ar + 12 : 30) * i, y = (oe, je) => {
    const ue = (n.narrow && je <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (ct(oe, c * je, !0) <= ue) return oe;
    const fe = Math.max(3, Math.floor(ue / (c * je * 0.58)) - 1);
    return oe.slice(0, fe).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, x = e.callout, S = !x || !!x.text, E = Math.min(i, 1.6), I = 26 * E, C = Math.round(I * 1.24), R = 1.15 * E, L = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, a = x ? sr(x.text ?? e.title, I, L, 4) : [], b = y(e.title, i), O = !!n.lesson && S && !d.length && ct(e.title, f, !0) > t.width - 4 ? yl(e.title, f, t.width - 4) : [b], $ = O.join(" "), D = Math.round(f * 1.2), H = (O.length - 1) * D, P = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), _ = [], J = [S ? 2 + ct(y(e.title, 1), c, !0) + 14 : 2];
  n.narrow && d.length && (J[0] = 1 / 0, J.push(2));
  for (const oe of d) {
    const je = io(oe, 1);
    let ue = J.findIndex((fe) => fe + je <= P);
    ue < 0 && (J.push(2), ue = J.length - 1), _.push({ x: J[ue], row: ue, item: oe, width: je }), J[ue] += je + 6;
  }
  const ne = _.map((oe) => ({ x: r + Math.round(oe.x * i), row: oe.row, item: oe.item, width: io(oe.item, i) })), Y = !S && !ne.length ? 0 : Math.max(1, ...ne.map((oe) => oe.row + 1)), q = o - 14 * i - Y * g - H, U = 24 * R, Le = x ? q - (Y ? 6 * i : 0) - a.length * C - 10 * E - U : q, Pe = x ? gl(x.kicker, R) : 0, ze = x ? r + 2 + Math.max(Pe, ...a.map((oe) => ct(oe, I, !0))) : r, Me = !!(n.focused || n.draft), X = n.narrow ? 8 : 16, V = Me ? { x: r - X, y: Le - 18 * i, width: t.width + 2 * X, height: o + t.height + X - (Le - 18 * i) } : null, nt = Math.max(i, n.tagScale ?? i), Ie = V ? V.y - 12 * nt : Le, me = Math.max(S ? r + 2 + Math.max(...O.map((oe) => ct(oe, f, !0))) : r, ze);
  return {
    k: i,
    tagK: nt,
    legend: d,
    placed: ne,
    rows: Y,
    title: $,
    titleLines: O,
    titleLead: D,
    titleShown: S,
    titleY: q,
    titleSize: f,
    titleRight: me,
    rowH: g,
    frame: V,
    top: Ie,
    callout: x ? { kicker: x.kicker, y: Le, kickerK: R, kickerH: U, kickerWidth: Pe, prompt: a, promptSize: I, promptLead: C, promptScale: E } : null
  };
}
function dr(e, t, n = {}) {
  const r = ds(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((y) => y.x + y.width)), d = o ? o.x : 0, c = r.top, f = Math.max(o ? o.x + o.width : t.width, i), g = o ? o.y + o.height : t.height;
  return { x: d, y: c, width: f - d, height: g - c };
}
function Li(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleLines: c, titleLead: f, titleShown: g, titleY: y, titleSize: x, rowH: S, frame: E, callout: I } = ds(e, t, n), C = !!n.lesson, R = t.x ?? 0, L = ir(e), a = [];
  if (E) {
    const b = Mr(E.x, E.y, E.width, E.height, 18);
    n.focused && a.push({ t: "path", d: b, color: ye.focus, width: 12, strokeOpacity: 0.1, fill: ye.focusTint, role: "focus-glow" }), a.push({
      t: "path",
      d: b,
      color: n.focused ? ye.focus : ye.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (I) {
    a.push(...bn(R + 2, I.y, { text: I.kicker.toUpperCase() }, I.kickerK, { fill: L.kicker, ink: L.kickerInk, bold: !0, role: "board-callout-kicker", width: I.kickerWidth }));
    const b = I.y + I.kickerH + 10 * I.promptScale + I.promptSize * 0.92;
    a.push({
      t: "text",
      x: R + 2,
      y: b,
      text: I.prompt.join(" "),
      lines: I.prompt,
      lineHeight: I.promptLead,
      color: L.title,
      size: I.promptSize,
      bold: !0,
      role: "board-callout",
      font: Oi
    });
  }
  g && a.push({
    t: "text",
    x: R + 2,
    y: y + (C ? ar + 3 : 19) * r,
    text: d,
    color: L.title,
    size: x,
    bold: !0,
    role: "board-title",
    ...c.length > 1 && { lines: c, lineHeight: f },
    ...C && { font: Oi }
  });
  for (const b of i) a.push(...bn(b.x, y + b.row * S + 2 * r, b.item, r, { fill: L.chip, ink: L.chipInk }));
  if (E) {
    const b = E.y - 12 * o;
    if (n.focused) {
      const A = { text: "Editing" };
      a.push(...bn(E.x + 18, b, A, o, { fill: ye.focus, ink: ye.focusInk, bold: !0, role: "focus-tag" })), a.push(...bn(
        E.x + 18 + io(A, o, !0) + 6 * o,
        b,
        { text: "Done" },
        o,
        { fill: ye.halo, ink: ye.focus, line: ye.focus, bold: !0, role: "focus-done" }
      ));
    } else
      a.push(...bn(E.x + 18, b, { text: kl }, o, { fill: ye.previewFill, ink: ye.previewInk, bold: !0, role: "draft-tag" }));
  }
  return a;
}
function Mi(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((d) => d.laneId === i);
  for (const i of Lr(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: c, strip: f } = os(d.x, d.y, 0);
      r.push(...Ci(i.icon, c.x + _t / 2, f.y + f.height / 2, "badge-" + i.lane, ir(e)));
    }
    for (const [c, f] of i.seams ?? []) {
      const g = o(c), y = o(f);
      !g || !y || g.row !== y.row || r.push(...Ci(i.icon, (g.x + g.width + y.x) / 2, g.y + Or + Xa / 2, "seam-" + c + ">" + f, ir(e)));
    }
  }
  return r;
}
function vl(e) {
  const t = Lr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const gc = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Ti = "http://www.w3.org/2000/svg";
function Ei(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function xl(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Ti, "g") : null, r = typeof document < "u" ? document.createElementNS(Ti, "g") : null;
  for (const y of [n, r])
    y?.setAttribute("data-board-chrome", ""), y?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (y) => ({ layout: y.layout, focused: y.focused, draft: y.draft, scale: y.scale, tagScale: y.tagScale, narrow: y.narrow, places: y.places, room: y.room, ...y.lesson && { lesson: !0 } }), c = (y, x) => {
    const S = dr(y.board, y.size, x);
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
      const x = Math.min(i.maxScale ?? Cn, lr(y));
      return c(i, { ...d(i), scale: x, tagScale: i.maxScale === 1 ? 1 : Jn(y, !!(i.narrow && !i.draft), x) });
    },
    plainBox() {
      return i ? c(i, f(i)) : null;
    },
    paintPlain(y, x) {
      if (!i) return;
      const S = f(i);
      y.removeAttribute("data-workshop-focused"), Jt(y, Li(i.board, { width: i.size.width, height: i.size.height }, S)), x && (x.removeAttribute("data-workshop-focused"), Jt(x, Mi(i.board, S)));
    }
  };
  return Ei(e).add(g), {
    draw(y) {
      if (o || !t || !n || !r) return;
      i = y;
      const x = d(y);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${y.origin.x} ${y.origin.y})`), I.toggleAttribute("data-workshop-focused", !!y.focused), I.toggleAttribute("data-workshop-draft", !!y.draft), I.setAttribute("data-board-scope", y.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", vl(y.board)), Jt(n, Li(y.board, { width: y.size.width, height: y.size.height }, x)), Jt(r, Mi(y.board, x));
      const S = n.querySelector('[data-board-layer="focus-done-box"]');
      if (S && y.onDone) {
        const I = y.onDone;
        S.setAttribute("role", "button"), S.setAttribute("tabindex", "0"), S.setAttribute("aria-label", "Done changing " + y.board.title), S.setAttribute("pointer-events", "all"), S.setAttribute("cursor", "pointer"), S.addEventListener("pointerdown", (C) => C.stopPropagation()), S.addEventListener("click", (C) => {
          C.stopPropagation(), I();
        }), S.addEventListener("keydown", (C) => {
          const R = C.key;
          R !== "Enter" && R !== " " || (C.preventDefault(), C.stopPropagation(), I());
        });
      }
      const E = y.under && y.under.parentNode === t ? y.under : null;
      E ? n.nextSibling !== E && t.insertBefore(n, E) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const y = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], x = y.length ? y : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let S = !1;
      for (const E of x)
        typeof E.animate == "function" && (E.style.setProperty("transform-box", "fill-box"), E.style.setProperty("transform-origin", "left center"), E.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), S = !0);
      return S;
    },
    destroy() {
      o = !0, Ei(e).delete(g), n?.remove(), r?.remove();
    }
  };
}
const cr = "handle-_link-", ur = "handle-_route-", On = 40, cs = 44;
function Fo(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(On, Math.ceil(cs / t)));
}
function us(e) {
  if (e.startsWith(cr)) return { kind: "link", from: e.slice(cr.length) };
  if (e.startsWith(ur)) {
    const [t, n] = e.slice(ur.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const fs = (e) => !!e.lanes[0]?.station, Ct = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Tr(e) {
  const { places: t } = tt(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function $i(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, g = Math.min(c, f), y = Math.hypot(i, d) || 1;
  return { x: r + i * g + i / y * n, y: o + d * g + d / y * n };
}
function hs(e) {
  if (!fs(e)) return [];
  const t = Tr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = t.get(i);
        if (!d) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, g = $i(o, f, -8), y = $i(d, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: g.x, y1: g.y, x2: y.x, y2: y.y });
      }
  }
  return n;
}
function Il(e, t) {
  for (const [n, r] of Tr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function ps(e, t, n = On) {
  if (!fs(e)) return [];
  const r = Tr(e), o = n / On, i = (c, f, g, y, x) => ({ options: {
    id: c,
    name: y,
    text: x ? "+" : "",
    xPos: t.x + f - n / 2,
    yPos: t.y + g - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: ft(n, n, n / 2),
    backgroundColor: x ? "#2f5fd0" : "#fffef8",
    foregroundColor: x ? "#ffffff" : "#2f5fd0",
    borderColor: x ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const c of e.lanes) {
    const f = r.get(c.id);
    f && d.push(i(cr + c.id, f.x + f.width, f.y + f.height, "Draw a path from " + c.label, !0));
  }
  for (const c of hs(e))
    d.push(i(ur + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + Ct(e, c.from) + " to " + Ct(e, c.to), !1));
  return d;
}
function Al(e, t) {
  const n = us(t);
  return n ? n.kind === "link" ? `Draw a path from ${Ct(e, n.from)}: drag it onto another step.` : `End of the path from ${Ct(e, n.from)} to ${Ct(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function Sl(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((d) => d.id === t.from);
  if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Ct(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((d) => d !== t.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, n] } } : d);
  return { next: { ...e, lanes: i } };
}
function Cl(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((c) => c.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
    for (const c of i) d.includes(c) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: c } });
    for (const c of d) i.includes(c) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: c } });
  }
  return [...n, ...r];
}
function Ol(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? On, i = Math.max(24, o * cs / On);
  for (const d of hs(e)) {
    const c = Ct(e, d.from) + " to " + Ct(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, g = !r && t.picked === d.key;
    n.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: g ? Yt.accept : "transparent", width: g ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + c + (g ? ", selected" : "") } });
  }
  if (t.clamp) {
    const d = ps(e, { x: 0, y: 0 }, o).find((g) => g.options.id === t.clamp.name)?.options, c = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: f, text: t.clamp.text, color: Yt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let ms = null;
const fr = /* @__PURE__ */ new Set();
function yc(e) {
  ms = e;
  for (const t of fr) t();
}
const Pi = "#1f7a5c", Ni = "#5b9a85", Ho = "#c2410c", Ll = "#a8761b", Ml = {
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
}, Ri = { canMove: !1, canSelect: !1 }, Go = "A card's line joins notes and cards on its own board.", vn = /* @__PURE__ */ new WeakMap();
function Tl(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function kc(e, t, n = {}) {
  const r = En(n.scope);
  let o = ae(t);
  const i = n.kit, d = (s) => !!pe(s) && !i;
  if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? fl(e, Ol) : void 0), f = n.chrome === !1 ? null : xl(e);
  let g = 1, y = 1, x = null, S = null, E = /* @__PURE__ */ new Set(), I = null, C = null;
  const R = !!n.draft, L = !!n.still, a = Number(n.chromeMaxScale), b = L ? 1 : Math.min(Cn, Math.max(1, Number.isFinite(a) ? a : Cn));
  let A = !!n.readOnly || R || L;
  const O = !!n.answering, $ = !!n.lesson, D = (s) => !!o.quiz?.questions.some((l) => l.cards.includes(s)) || o.kind === "axis" && Ha(o).includes(s);
  let H = n.release ?? null, P = n.earlier ?? null;
  const _ = (s) => O && !!i?.cardOfPart && D(i.cardOfPart(o, s) ?? ""), J = (s) => O && Gn(o).has(s), ne = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, l]) => [s, String(l)]));
  let Y = A || d(o), q = !1;
  const U = /* @__PURE__ */ new Map(), Le = /* @__PURE__ */ new Map(), Pe = /* @__PURE__ */ new Map(), ze = /* @__PURE__ */ new Map(), Me = /* @__PURE__ */ new Map();
  let X = null, V = null, nt = null, Ie = null, me = null;
  const oe = /* @__PURE__ */ new Map(), je = /* @__PURE__ */ new Map(), ue = /* @__PURE__ */ new Map();
  let fe = null, Te = null;
  function Ot(s, l) {
    Te && clearTimeout(Te.timer), Te = { name: s, reason: l, timer: setTimeout(() => {
      Te = null, q || G(C ?? o);
    }, 3e3) };
  }
  let Ue = Promise.resolve(), Qe = null, we = Wi(n.layout, $), Ae = we;
  const nn = { ...n.style, ...$ && { lesson: !0 } };
  let qe = /* @__PURE__ */ new Map(), Be = /* @__PURE__ */ new Set(), qt = null, De = !1, $n = n.controls ?? "off", Lt = null, go = null;
  const zr = () => Ht();
  fr.add(zr);
  let on = Fo(1), Pn = null, rn = null, Mt = null, Nn = !1;
  const Ne = /* @__PURE__ */ new Map();
  at(o);
  const ee = n.origin ? { x: n.origin.x, y: n.origin.y } : $l(e), Rn = r ? r + ":" : "", Fe = (s) => Me.get(s) ?? (Rn ? s.startsWith(Rn) ? s.slice(Rn.length) : null : s), jr = (s) => Oe(s)?.kind === "column" && !/^column-q-/.test(Fe(s) ?? ""), Oe = (s) => {
    const l = Fe(s);
    return l === null ? null : Tl(l);
  };
  function Se(s) {
    const l = ze.get(s);
    if (l) return l;
    const u = Rn + s;
    if (U.has(u) && !Me.has(u) || !e.nodes.one?.(u)) return u;
    const p = zs(u, (w) => !!e.nodes.one?.(w) || Me.has(w));
    return ze.set(s, p), Me.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${u}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function sn(s, l = 1) {
    let u = [];
    try {
      u = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return u.length ? gd(s, u, l) : { x: s.x, y: s.y };
  }
  function Ds(s) {
    if (!s?.dayWidth) return s;
    let l = [];
    try {
      l = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: u, height: p } = i ? i.places(o, we) : at(o);
    let w = 1 / 0;
    for (const h of l)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= ee.x + u && h.y < ee.y + p && h.y + h.height > ee.y && (w = Math.min(w, h.x - 32 - ee.x));
    return Number.isFinite(w) ? { ...s, maxWidth: w } : s;
  }
  function Fs(s) {
    let l = [];
    try {
      l = n.avoid?.() ?? [];
    } catch (u) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", u);
    }
    return l.some((u) => [u.x, u.y, u.width, u.height].every(Number.isFinite) && s.x < u.x + u.width && s.x + s.width > u.x && s.y < u.y + u.height && s.y + s.height > u.y);
  }
  function Hs(s, l) {
    const u = [...vn.get(e) ?? []].filter((k) => k !== ko);
    if (!u.length) return null;
    const { id: p, note: w } = ei(s, l), h = { id: p, options: w }, m = Yo(o, s).some((k) => o.cards.some((v) => v.id !== s && (v.id === k.parentId || v.id === k.childId)));
    for (const k of u) {
      let v = null;
      try {
        v = k.verdict(h, l);
      } catch (M) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", M);
      }
      if (v) return { board: k, ...v, reason: m ? Go : v.reason };
    }
    return null;
  }
  function Gs(s, l, u, p) {
    const { added: w, answer: h } = zn(l, u, "", !0), m = sn(u), k = () => {
      if (!w || e.nodes.one(w.id) !== w) return;
      let v;
      try {
        v = s.take(w, p, m);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const M = Math.round(m.x), T = Math.round(m.y);
      w.position?.(M, T, () => e.updateSelectionResizeRotate?.(), void 0, kn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Bo({ ...w.options, x: M, y: T })] });
    };
    !h || typeof h.then != "function" ? k() : h.then((v) => {
      v === !0 && !q && k();
    }, () => {
    });
  }
  const Ze = {
    governs(s) {
      if (U.get(s.id) !== s) return null;
      const l = Oe(s.id)?.kind;
      return l === "card" && O && J(Oe(s.id).key) ? { canMove: !1, canEditText: !Y && !C, canConnect: !1, viewOnlyEdit: !0 } : l === "card" && O ? { canMove: !Y && D(Oe(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : l === "card" ? { canMove: !Y, canEditText: !Y && !C && o.kind !== "release-plan", canConnect: un() } : l === "lane" ? { canMove: !1, canEditText: !Y && !C && !O } : l === "handle" && O ? _(Fe(s.id)) ? { canMove: !Y && !C, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : Ri : l === "handle" ? { canMove: !Y && !C && !O, canEditText: !1, ...!we.narrow && { cursor: i ? "ew-resize" : "grab" }, ...we.narrow && { edgePan: !1 } } : Ri;
    },
    onStart(s, l) {
      const u = Oe(s.id), p = { x: l.x - (s.options.x ?? 0), y: l.y - (s.options.y ?? 0) };
      if (u.kind === "handle") {
        const m = Y || C ? null : i ? i.handleDrag(o, Fe(s.id), p, we) : ha(Fe(s.id));
        return m ? (ke(), wt(), Te && (clearTimeout(Te.timer), Te = null), I = { name: Fe(s.id), follow: m, last: null }, !0) : !1;
      }
      const w = u.key;
      if (Y || C || !o.cards.some((m) => m.id === w) || O && !D(w)) return !1;
      ke(), wt();
      let h = null;
      try {
        h = (i?.chooser ?? n.chooseCandidate)?.(o, w, p, we) ?? null;
      } catch (m) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", m);
      }
      return X = { cardId: w, evaluate: h, grab: p, outcome: { kind: "home" } }, G(o, { skip: w }), !0;
    },
    onMove(s, l) {
      if (I) {
        I.last = I.follow(st(l)), G(I.last.next, { grip: I.name, layout: Ds(I.last.layout) }), Q(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!X) return;
      const u = Hr(X.cardId, l, X.evaluate);
      if (El(u, X.outcome)) return;
      X.outcome = u;
      const p = u.kind === "candidate" ? u.next : null;
      G(p ?? o, { skip: X.cardId }), Q(n.onPreview, p);
    },
    onEnd(s, l) {
      if (I) {
        const { follow: m, name: k } = I, v = m(st(l));
        if (I = null, Q(n.onPreview, null), v.refusal) {
          Ot(k, v.refusal), G(o), e.announce?.(v.refusal), Q(n.onRefuse, { laneId: null, reason: v.refusal });
          const T = v.override && _i(v.override.edit);
          T && pn(T, o.cards.find((W) => W.id === T)?.laneId ?? "", v.refusal, v.override);
        } else qn(v.next, {}) || G(o);
        const M = No(o, Fe(s.id));
        return M ? { accept: !0, settle: M } : { accept: !1 };
      }
      if (!X) return { accept: !1 };
      const { cardId: u, evaluate: p } = X, w = Hr(u, l, p), h = o.cards.find((m) => m.id === u);
      if (X = null, Q(n.onPreview, null), w.kind === "candidate" && i) {
        if (!qn(w.next, { cardId: u, laneId: w.laneId }, u))
          return G(o, { skip: u }), { accept: !1 };
        w.said && (Ot("card-" + u, w.said), e.announce?.(w.said));
        const m = No(o, Fe(s.id));
        return m ? { accept: !0, settle: m } : { accept: !0 };
      }
      if (w.kind === "candidate") {
        o = w.next, G(o, { skip: u });
        const m = o.lanes.find((M) => M.id === w.laneId);
        e.announce?.(`${re(h)} moved to ${m.label}. ${vt(o, m.id)}.`);
        const k = o.rank?.lane === w.laneId ? { index: ie().rankOrder(o).indexOf(u) } : {};
        Q(n.onChange, He(o), { cardId: u, laneId: w.laneId, ...k });
        const v = No(o, Fe(s.id));
        return v ? { accept: !0, settle: v } : { accept: !0 };
      }
      if (w.kind === "refused") {
        const m = w.override ? w.override.to ?? i?.overrideWords?.(o, w.override.edit) : void 0;
        aa(re(h), { cardId: u, laneId: w.laneId, reason: w.reason }, m ?? (i && w.laneId === h.laneId ? "there" : void 0));
        const k = s?.id;
        k && setTimeout(() => {
          q || e.effect?.(k, "shake");
        }, 200), w.near && Ot("card-" + u, w.reason), i ? w.override && pn(u, w.laneId, w.reason, w.override) : w.near || pn(u, w.laneId, w.reason);
      } else if (w.kind === "outside" && Ko() && !ot() && !O) {
        const m = Qn(o, u);
        if (!m) {
          const k = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = Hs(u, l);
          if (v?.reason)
            return G(o, { skip: u }), v.board.flash(v.laneId, v.reason), e.announce?.(`${re(h)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), Q(n.onRefuse, { cardId: u, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return Gs(v.board, u, k, l), { accept: !0 };
          const M = Fs(k);
          return zn(u, M ? sn(k) : k, M ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        G(o, { skip: u }), e.announce?.(m), Q(n.onRefuse, { cardId: u, laneId: null, reason: m });
      } else
        G(o, { skip: u }), w.kind === "outside" && (e.announce?.(`${re(h)} was not dropped on a lane. It stays where it was.`), Q(n.onRefuse, { cardId: u, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, Q(n.onPreview, null), G(o);
        return;
      }
      const l = X && o.cards.find((u) => u.id === X.cardId);
      X = null, Q(n.onPreview, null), G(o, { skip: Oe(s.id)?.key }), l && e.announce?.(`Move cancelled. ${re(l)} stays where it was.`);
    },
    onTextCommit(s, l, u) {
      const p = Oe(s.id);
      if (p?.kind === "card" && J(p.key)) {
        if (Y || C) return !1;
        const B = Gn(o).get(p.key), j = Ii(B, l === So(p.key, !0) ? "" : l), se = ne.get(p.key) ?? "";
        return j === se ? (G(o), !1) : (j ? ne.set(p.key, j) : ne.delete(p.key), e.announce?.(j ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), Q(n.onChange, He(o), { cardId: p.key, write: { cardId: p.key, text: j } }), G(o), So(p.key));
      }
      if (!p || Y || C || O) return !1;
      const w = p.kind === "card" ? gr(o.cards.find((B) => B.id === p.key) ?? {}) : null;
      w && (l = l.split(`
`).filter((B) => B.trim() !== w).join(`
`));
      let h = l.replace(/\s+/g, " ").trim();
      const m = p.kind === "card" ? Gn(o).get(p.key) : void 0;
      m && (h = Ii({ ...m, private: !1 }, h));
      const k = p.kind === "lane" ? o.lanes.find((B) => B.id === p.key)?.label : void 0;
      k && h.endsWith("…") && k !== h && k.startsWith(h.slice(0, -1).trimEnd()) && (h = k);
      const v = [], M = pe(o), T = M && p.kind === "card" ? Ge(M).renamed(o, p.key, h) : null;
      T && (h = T.label, v.push(...T.edits));
      const W = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      v.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const Z = Ye(o, v);
      if ("refused" in Z) {
        const { reason: B } = Z.refused;
        return e.announce?.(`${u} keeps its name. ${B}`), Q(n.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: W, reason: B }), !1;
      }
      if (JSON.stringify(Z.workshop) === JSON.stringify(o))
        return G(o), !1;
      const z = p.kind === "card";
      return z && e.beginHostStep?.(), o = Z.workshop, p.kind === "card" && je.set(p.key, h), z && e.endHostStep?.(), G(o), e.announce?.(T ? Z.report.edits.map((B) => B.said).join(" ") : `${u} renamed to ${h}.`), Q(n.onChange, He(o), { rename: W, ...i ? { edits: v } : {} }), T ? !1 : h;
    },
    onKeyDown(s, l) {
      const u = Oe(s.id);
      if (Y || C || X || I || l.ctrlKey || l.metaKey || l.altKey) return !1;
      if (Ie && (Ie.node !== s.id || !["Enter", "Escape"].includes(l.key) && l.key.toLowerCase() !== Ie.key) && Kr(), Ie && l.key === "Escape")
        return l.preventDefault(), Kr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (Ie && l.key === "Enter") {
        l.preventDefault();
        const m = Ie.choices[Ie.at];
        return Ie = null, Q(n.onPreview, null), o = m.next, G(o), e.announce?.(m.done), Q(n.onChange, He(o), { ...u?.kind === "card" ? { cardId: u.key } : {}, edits: m.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Fe(s.id), l.key);
      if (p) {
        l.preventDefault();
        const m = [], k = [];
        for (const T of typeof p == "string" ? [] : p) {
          const W = Ye(o, T.edits);
          "refused" in W ? k.push(`${T.said}: ${W.refused.reason}`) : m.push({ ...T, next: W.workshop, done: W.report.edits.map((Z) => Z.said).join(" ") });
        }
        if (!m.length)
          return e.announce?.(typeof p == "string" ? p : k.join(" ")), !0;
        const v = Ie && Ie.node === s.id ? (Ie.at + 1) % m.length : 0;
        Ie = { node: s.id, key: l.key.toLowerCase(), choices: m, at: v }, G(m[v].next), Q(n.onPreview, m[v].next);
        const M = m.length > 1 ? ` (${v + 1} of ${m.length}). Press ${l.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${m[v].said}${M} Enter to make it, Escape to cancel.`), !0;
      }
      const w = i?.keyEdit?.(o, Fe(s.id), { key: l.key, shiftKey: l.shiftKey });
      if (w) {
        l.preventDefault();
        const m = Ye(o, w);
        if ("refused" in m) {
          e.announce?.(m.refused.reason), Q(n.onRefuse, { laneId: m.refused.laneId, ...u?.kind === "card" ? { cardId: u.key } : {}, reason: m.refused.reason });
          const k = w.length === 1 && m.refused.overridable ? _i(w[0]) : null;
          k && pn(k, o.cards.find((v) => v.id === k)?.laneId ?? "", m.refused.reason, { edit: w[0] });
        } else qn(m.workshop, u?.kind === "card" ? { cardId: u.key } : {});
        return !0;
      }
      if (u?.kind !== "card") return !1;
      const h = o.cards.find((m) => m.id === u.key);
      if (!h) return !1;
      if (l.key === "ArrowLeft" || l.key === "ArrowRight")
        return l.preventDefault(), Ur(h.id, l.key === "ArrowLeft" ? -1 : 1), !0;
      if ((l.key === "ArrowUp" || l.key === "ArrowDown") && o.rank?.lane === h.laneId && !Gr()) {
        l.preventDefault();
        const m = ie().rankStep(o, h.id, l.key === "ArrowUp" ? -1 : 1);
        return m.board && (o = m.board, G(o), Q(n.onChange, He(o), { cardId: h.id, laneId: h.laneId, index: m.at })), e.announce?.(re(h) + m.said), !0;
      }
      if ((l.key === "ArrowUp" || l.key === "ArrowDown") && Gr())
        return l.preventDefault(), Ur(h.id, l.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (V?.cardId !== h.id) return !1;
      if (l.key === "Enter") {
        l.preventDefault();
        const { laneId: m, next: k, spot: v } = V;
        if (V = null, m === null)
          return Q(n.onPreview, null), zn(h.id, v), !0;
        const M = o;
        o = k, G(o), mt(m), Q(n.onPreview, null);
        const T = o.lanes.find((W) => W.id === m);
        return e.announce?.(`${re(h)} moved to ${T.label}. ${vt(o, m)}.`), Q(n.onChange, He(o), { cardId: h.id, laneId: m, ...i ? { edits: i.editsBetween(M, o) } : {} }), !0;
      }
      return l.key === "Escape" ? (l.preventDefault(), wt(), e.announce?.(`Move cancelled. ${re(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((l) => U.get(l.id) === l).map((l) => l.id);
      Nn = s.length === 1, U.clear(), Le.clear(), Pe.clear(), Ne.clear(), ze.clear(), Me.clear(), X = null, V = null, G(C ?? o, { animate: !1 }), s.length === 1 && (Ue = Ue.then(() => {
        Nn = !1;
        const l = U.get(s[0]);
        if (!q && l && !(e.getSelectedNodes?.() ?? []).length) {
          const u = () => e.selectNodes?.([l]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
        }
        Bt();
      }));
    }
  };
  Ze.onFreeMove = (s, l) => {
    if (!an() || s.options?.isComment) return bo();
    const u = ln(l), p = dn(s), w = cn(s), h = o.lanes.filter((v) => !w && Pt(o, v.id, p) === null).map((v) => v.id), m = u && i?.noteUnder?.(o, st(l), we);
    m && (p.under = m), $o(p, l);
    const k = u ? w ?? Pt(o, u, p) : null;
    me && me.noteId === s.id && me.laneId === u && me.refusal === k || (me = { noteId: s.id, laneId: u, refusal: k, open: h }, rt());
  }, Ze.onFreeDrop = (s, l, u) => {
    if (bo(), !an() || s.options?.isComment) return;
    const p = ln(l);
    if (!p) return;
    const w = dn(s), h = i?.noteUnder?.(o, st(l), we);
    h && (w.under = h), Eo(w, l), $o(w, l);
    const m = o.lanes.find((v) => v.id === p), k = cn(s) ?? Pt(o, p, w);
    return k ? (ke(!1), fe = { laneId: p, reason: k, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${vo(w.label)} can't go in ${m.label}. ${k}`), Q(n.onRefuse, { noteId: s.id, laneId: p, reason: k }), "refused") : (Ao([{ node: s, offer: w, from: u }], p), "taken");
  }, Ze.onFreeGroupDrop = (s, l, u) => {
    if (bo(), !an() || s.some((k) => k.options?.isComment)) return;
    const p = ln(l);
    if (!p) return;
    const w = o.lanes.find((k) => k.id === p), h = s.map((k) => ({ node: k, offer: Eo(dn(k), l) })), m = Zs(h, p);
    if (m) {
      ke(!1), fe = { laneId: p, reason: m, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${Yr(h.map((k) => vo(k.offer.label)))} can't go in ${w.label}. ${m}`);
      for (const { node: k } of h) Q(n.onRefuse, { noteId: k.id, laneId: p, reason: m });
      return "refused";
    }
    return Ao(h.map((k, v) => ({ ...k, from: u?.[v] })), p), "taken";
  }, Ze.onFreeTextCommit = (s) => {
    if (!an() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const l = s.options ?? {}, u = { x: (l.x ?? 0) + (l.width ?? 0) / 2, y: (l.y ?? 0) + (l.height ?? 0) / 2 }, p = ln(u);
    if (!p) return;
    const w = Eo(dn(s), u), h = o.lanes.find((W) => W.id === p), m = cn(s) ?? Pt(o, p, w);
    if (!m) {
      Ao([{ node: s, offer: w }], p);
      return;
    }
    ke(!1), fe = { laneId: p, reason: m, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${vo(w.label)} can't go in ${h.label}. ${m} It is beside the board.`), Q(n.onRefuse, { noteId: s.id, laneId: p, reason: m });
    const { width: k } = at(o), v = sn({ x: ee.x + k + 32, y: l.y ?? ee.y, width: l.width ?? 0, height: l.height ?? 0 }), M = Math.round(v.x), T = Math.round(v.y);
    s.position(M, T, () => e.updateSelectionResizeRotate?.(), void 0, kn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Bo({ ...s.options, x: M, y: T })] });
  }, Ze.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...oe], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ze.onUndoRestore = (s, l) => {
    if (q) return;
    const u = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), w = (h) => oe.get(h) ?? p.get(h) ?? h;
    for (const h of l.added) {
      const m = w(h), k = o.cards.find((M) => M.id === m);
      if (!k || u.has(m)) continue;
      o = ae({ ...o, cards: o.cards.filter((M) => M !== k), lines: Ut(o.lines, m, h) }), G(o);
      const v = Q(n.onChange, He(o), { cardId: m, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, v), Uo(v);
    }
    for (const h of l.removed) {
      const m = w(h), k = u.get(m);
      if (!k || o.cards.some((j) => j.id === m)) continue;
      const v = (s?.lines ?? []).filter((j) => j.parentId === m || j.childId === m), M = kr(o, k), T = {
        id: m,
        label: M,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [k.laneId, ...o.lanes.map((j) => j.id)].find((j) => xn(o, j, T));
      if (!W) {
        e.announce?.(`${re(k)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = ra(xn(o, W, T), m, s?.cards ?? []), m !== h && oe.set(h, m), G(o);
      const Z = o.cards.findIndex((j) => j.id === m), z = o.cards.slice(Z + 1).find((j) => j.laneId === W)?.id, B = Q(n.onChange, He(o), { cardId: m, laneId: W, noteToCard: {
        noteId: h,
        label: M,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...z ? { before: z } : {},
        ...v.length ? { lines: Ut(v, m, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, B), Uo(B);
    }
    for (const h of u.values()) {
      const m = o.cards.find((M) => M.id === h.id);
      if (!m || m.label === h.label || je.get(h.id) !== m.label) continue;
      const k = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], v = Ye(o, k);
      "refused" in v || (o = v.workshop, je.set(h.id, h.label), G(o), e.announce?.(`${re(m)} is called ${re(h)} again.`), Q(n.onChange, He(o), { rename: { cardId: h.id, label: h.label }, ...i ? { edits: k } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && oa(s.lines);
  };
  let yo = !1;
  Ze.onNodeAdded = (s) => {
    q || U.get(s.id) === s || (xi(o)?.notes?.includes(s.id) && (it.delete(s.id), queueMicrotask(() => {
      q || Promise.resolve(s.ready).then(() => {
        q || Co(mn ?? o);
      }, () => {
      });
    })), !yo && (o.lines ?? []).some((l) => l.parentId === s.id || l.childId === s.id) && (yo = !0, queueMicrotask(() => {
      yo = !1, q || rt();
    })));
  }, Ze.onLine = (s, l) => {
    q || queueMicrotask(() => {
      q || ta(s, l);
    });
  };
  const Us = e.setDragPolicy(Ze), ko = {
    verdict(s, l) {
      if (!an()) return null;
      const u = ln(l);
      if (!u) return null;
      const p = dn(s), w = i?.noteUnder?.(o, st(l), we);
      return w && (p.under = w), $o(p, l), { laneId: u, laneLabel: o.lanes.find((h) => h.id === u).label, reason: cn(s) ?? Pt(o, u, p) };
    },
    take: (s, l, u) => Ze.onFreeDrop?.(s, l, u),
    flash(s, l) {
      q || !o.lanes.some((u) => u.id === s) || (ke(!1), fe = { laneId: s, reason: l, timer: setTimeout(() => ke(), 1500) }, rt());
    }
  };
  vn.has(e) || vn.set(e, /* @__PURE__ */ new Set()), vn.get(e).add(ko);
  const Ks = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    Bt(), si(), $n === "selected" && Ht();
  }) : void 0;
  let _n = null;
  const qr = (s) => {
    const u = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = u && U.has(u) ? ri(u) : null;
    p !== _n && (_n = p, si());
  };
  c && e.element?.addEventListener?.("pointerover", qr);
  const Br = (s) => {
    if (V && wt(), S && !s?.target?.closest?.("[data-board-pick]") && (S = null, Re && gt(Re), queueMicrotask(Bt)), rn = null, Mt && (clearTimeout(Mt), Mt = null), !s || q || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const l = new Set(o.lanes.map((h) => Se(le.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !l.has(h?.id))) return;
    const u = o.lanes.flatMap((h) => [le.caption(h.id), le.column(h.id)]).map((h) => U.get(Se(h))).filter(Boolean), p = u.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), u, { padding: 0 }) : null, w = p ? Oe(p.id) : null;
    w && (rn = { pointerId: s.pointerId, laneId: w.key, x: s.clientX, y: s.clientY });
  }, Dr = (s) => {
    const l = rn;
    rn = null, !(!l || s.pointerId !== l.pointerId || Math.hypot(s.clientX - l.x, s.clientY - l.y) > 6) && (Mt = setTimeout(() => {
      if (Mt = null, q || X || I || !o.lanes.some((p) => p.id === l.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const u = U.get(Se(le.lane(l.laneId)));
      u && e.selectNodes?.([u]);
    }, 350));
  }, Fr = () => {
    rn = null;
  };
  e.element?.addEventListener?.("pointerdown", Br, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Dr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Fr, !0), ca(), G(o, { animate: !1 });
  function Hr(s, l, u) {
    const p = o.cards.find((T) => T.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const T = st(l), W = i.refusalAt(o, s, X?.grab ?? { x: 0, y: 0 }, T, we);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: Z, height: z } = at(o), B = T.y >= 0 && T.y <= z;
      if (W?.override && B && (T.x < -40 || T.x > Z + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (T.x < -40 || T.y < -40 || T.x > Z + 40 || T.y > z + 40) return { kind: "outside" };
      let j = o;
      try {
        j = u?.(T) ?? o;
      } catch (se) {
        console.warn("WORKSHOP: the board kit's chooser threw", se);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((se) => se.id === s)?.laneId ?? p.laneId, next: j, ...W && { said: W.reason } };
    }
    const w = o.lanes.map((T) => U.get(Se(le.column(T.id)))).filter(Boolean), h = e.hitTestNodes(l, w, { padding: 6 }), m = h ? Oe(h.id).key : null;
    if (!m) return { kind: "outside" };
    if (o.rank?.lane === m) {
      const T = Ys(s, m, l);
      if (m === p.laneId) return T === o ? { kind: "home" } : { kind: "candidate", laneId: m, next: T };
      if (T) return { kind: "candidate", laneId: m, next: T };
    }
    if (m === p.laneId) return { kind: "home" };
    const k = St(o, s, m);
    if (!k) return { kind: "refused", laneId: m, reason: ut(o, s, m) ?? "That move is not available." };
    if (!u) return { kind: "candidate", laneId: m, next: k };
    let v = null;
    try {
      v = u({ x: l.x - ee.x, y: l.y - ee.y });
    } catch (T) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", T), { kind: "candidate", laneId: m, next: k };
    }
    const M = v?.cards.find((T) => T.id === s)?.laneId;
    return !v || !M || M === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: M, next: v };
  }
  function Ys(s, l, u) {
    const p = o.cards.find((h) => h.id === s).laneId === l ? o : St(o, s, l), w = p && tt(o, { layout: we, rows: Oo() }).places.find((h) => h.laneId === l);
    return w ? ie().rankDropped(o, p, s, st(u).y - w.y - We.top - We.height / 2, We.row) : p;
  }
  function Gr() {
    return i ? !1 : new Set(tt(o, { layout: we }).places.map((s) => s.row)).size > 1;
  }
  function Ur(s, l, u = !1) {
    const p = o.cards.find((z) => z.id === s), w = ji(o, s), h = V?.cardId === s && V.laneId === null ? V.side : void 0;
    if (h !== void 0) {
      if (u || l === h) return;
      const z = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (wt(), z.id === p.laneId) {
        mt(z.id, C ?? o), e.announce?.(`${re(p)} is back in ${z.label}.`);
        return;
      }
      if (w.includes(z)) {
        const j = St(o, s, z.id);
        V = { cardId: s, laneId: z.id, next: j }, G(j), mt(z.id, j), Q(n.onPreview, j), e.announce?.(`${re(p)} to ${z.label}: ${vt(j, z.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = ut(o, s, z.id) ?? "That move is not available.";
      ke(), fe = { laneId: z.id, reason: B, timer: setTimeout(() => ke(), 1500) }, G(C ?? o), mt(z.id, C ?? o), e.announce?.(`${re(p)} can't move to ${z.label}. ${B}`), Q(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    const m = V?.cardId === s ? V.laneId : p.laneId;
    let k;
    if (u) {
      const { places: z } = tt(o, { layout: we }), B = z.find((j) => j.laneId === m);
      k = z.filter((j) => j.column === B.column && (j.row - B.row) * l > 0).sort((j, se) => (j.row - se.row) * l).map((j) => o.lanes.find((se) => se.id === j.laneId));
    } else {
      const z = o.lanes.findIndex((B) => B.id === m);
      k = l > 0 ? o.lanes.slice(z + 1) : o.lanes.slice(0, z).reverse();
    }
    const v = k[0] && !w.includes(k[0]) ? k[0] : null, M = v !== null && nt?.cardId === s && nt.laneId === v.id;
    if (nt = null, v && !M) {
      const z = ut(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !Y && !C && !ot() && !O && (i ? !("refused" in Ye(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : Ln(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ke(), wt(), fe = { laneId: v.id, reason: z, timer: setTimeout(() => ke(), 1500) }, G(C ?? o), mt(v.id, C ?? o), e.announce?.(`${re(p)} can't move to ${v.label} by this board's rules. ${z} Move it anyway? Cancel, then press the arrow again to pass over it.`), nt = { cardId: s, laneId: v.id }, pn(s, v.id, z, B);
        return;
      }
    }
    const T = k.find((z) => w.includes(z)), W = v && T ? `${re(p)} can't go in ${v.label}: ${ut(o, s, v.id) ?? "that move is not available."} ` : "";
    if (ke(), !T) {
      const z = k[0];
      if (!z) {
        if (!u && Ko()) {
          const j = Qn(o, s);
          if (j) {
            e.announce?.(j), Q(n.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          Js(p, l);
          return;
        }
        e.announce?.(`${re(p)} has no lane to move to on that side.`);
        return;
      }
      const B = ut(o, s, z.id) ?? "That move is not available.";
      fe = { laneId: z.id, reason: B, timer: setTimeout(() => ke(), 1500) }, G(V?.next ?? C ?? o), mt(z.id, V?.next ?? C ?? o), e.announce?.(`${re(p)} can't move to ${z.label}. ${B}`), Q(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    if (T.id === p.laneId) {
      wt(), mt(T.id, C ?? o), e.announce?.(`${re(p)} is back in ${T.label}.`);
      return;
    }
    const Z = St(o, s, T.id);
    V = { cardId: s, laneId: T.id, next: Z }, G(Z), mt(T.id, Z), Q(n.onPreview, Z), e.announce?.(`${W}${re(p)} to ${T.label}: ${vt(Z, T.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function mt(s, l = o) {
    const u = i ? ua(l, le.column(s)) : tt(l, { layout: we, rows: Oo() }).places.find((v) => v.laneId === s), p = e.canvas?.viewbox?.();
    if (!u || !p || !(p.width > 0) || !(p.height > 0)) return;
    const w = 16, h = (v, M, T, W) => M + w * 2 >= W || v - w < T ? v - w - T : v + M + w > T + W ? v + M + w - (T + W) : 0, m = h(ee.x + u.x, u.width, p.x, p.width), k = h(ee.y + u.y, u.height, p.y, p.height);
    (m || k) && e.panBy?.({ x: m, y: k });
  }
  function Bt() {
    if (!n.onSelect || Nn) return;
    const s = q ? [] : e.getSelectedNodes?.() ?? [], l = s.length === 1 && U.get(s[0].id) === s[0] ? Oe(s[0].id) : null;
    S && s.some((m) => !E.has(m.id)) && (S = null, Re && gt(Re));
    const [u, p] = S ? S.split(">") : [], w = l?.kind === "card" ? { cardId: l.key } : l?.kind === "lane" ? { laneId: l.key } : u && p && !l ? { path: { from: u, to: p } } : null, h = w ? JSON.stringify(w) : null;
    h !== qt && (qt = h, Q(n.onSelect, w));
  }
  function Kr() {
    Ie && (Ie = null, G(o), Q(n.onPreview, null));
  }
  function wt() {
    V && (V = null, Q(n.onPreview, null), G(C ?? o));
  }
  function Js(s, l) {
    const { width: u } = at(o), p = U.get(Se(le.card(s.id)))?.options, w = p?.width ?? 228, h = sn({
      x: l > 0 ? ee.x + u + 32 : ee.x - w - 32,
      y: p?.y ?? ee.y,
      width: w,
      height: p?.height ?? 76
    }, l), m = Di(o, s.id);
    V = { cardId: s.id, laneId: null, side: l, spot: h, next: o }, G(o), Q(n.onPreview, m), e.announce?.(`${re(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function ot() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function an() {
    return !q && !Y && !C && !X && !ot() && !O && Ko();
  }
  function bo() {
    me && (me = null, q || rt());
  }
  function ln(s) {
    const l = o.lanes.map((p) => U.get(Se(le.column(p.id)))).filter(Boolean), u = e.hitTestNodes(s, l, { padding: 6 });
    return u ? Oe(u.id)?.key ?? null : null;
  }
  function dn(s) {
    const l = s.options ?? {}, u = ks({
      backgroundColor: l.backgroundColor,
      textColor: l.fontColor,
      fontFamily: l.fontFamily,
      fontSize: l.fontSize,
      borderColor: l.borderColor,
      borderWidth: l.borderWidth
    }), p = String(l.text ?? ""), w = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== w && p.length <= 4e3 && (h.text = p.trim()), typeof l.shape == "string" && /^[a-z]{1,24}$/i.test(l.shape) && (h.shape = l.shape);
    for (const k of ["width", "height"]) Number.isFinite(l[k]) && l[k] >= 10 && l[k] <= 4e3 && (h[k] = Math.round(l[k]));
    if (mr(l.image)) {
      h.image = { src: l.image };
      for (const [k, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(l[v]) && l[v] >= 1 && l[v] <= 2e4 && (h.image[k] = l[v]);
    }
    l.link?.data && zi({ ...l.link.type ? { type: l.link.type } : {}, data: l.link.data, ...typeof l.link.show == "boolean" ? { show: l.link.show } : {} }) && (h.link = { ...l.link.type ? { type: l.link.type } : {}, data: l.link.data, ...typeof l.link.show == "boolean" ? { show: l.link.show } : {} });
    const m = Qs(s);
    return { id: s.id, label: w, ...u ? { look: u } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...m.length ? { lines: m } : {} };
  }
  function Qs(s) {
    const l = /* @__PURE__ */ new Map(), u = (p) => typeof p == "string" && !!U.get(p) && U.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !u(p.childId)) && l.set(p.id, fn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || u(p.id)))
        for (const w of p.relationships?.getAssociations?.() ?? [])
          w.childId === s.id && !w.targetPoint && l.set(w.id, fn(w));
    for (const p of Yo(o, s.id)) l.set(p.id, p);
    return [...l.values()];
  }
  function Yr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Zs(s, l) {
    for (const { node: h } of s) {
      const m = cn(h);
      if (m) return m;
    }
    const u = o.lanes.find((h) => h.id === l), p = pt(o, l);
    if (u.capacity !== void 0 && !u.station && p + s.length > u.capacity) {
      const h = u.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${u.capacity} ${u.capacity === 1 ? "card" : "cards"}.`;
    }
    let w = o;
    for (const { offer: h } of s) {
      const m = Pt(w, l, h);
      if (m) return m;
      w = xn(w, l, h);
    }
    return null;
  }
  function cn(s) {
    if (s.options?.image && !mr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const l = s.options?.link;
    return l?.data && !zi({ ...l.type ? { type: l.type } : {}, data: l.data }) ? "A note with this link stays a note." : Xs(s) ? Go : null;
  }
  function Dt(s) {
    return !!s && U.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Xs(s) {
    for (const l of s.relationships?.getAssociations?.() ?? [])
      if (!l.targetPoint && Dt(e.nodes.one(l.childId))) return !0;
    for (const l of e.nodes?.allNodes ?? [])
      if (!(l === s || !Dt(l))) {
        for (const u of l.relationships?.getAssociations?.() ?? []) if (u.childId === s.id && !u.targetPoint) return !0;
      }
    return !1;
  }
  const vo = (s) => s || "This note", re = (s) => s.label || "The empty card", Jr = (s) => {
    const l = String(s ?? "").toLowerCase();
    return l === "" || l === "rectangle" || l === "roundedrectangle" ? null : Ml[l] ?? "shape";
  }, xo = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, Qr = (s) => {
    const l = s.flatMap((u) => {
      const p = Jr(u.asNote?.shape);
      return p ? [{ card: u, word: p }] : [];
    });
    if (!l.length) return "";
    if (s.length === 1) {
      const { word: u } = l[0];
      return u === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${xo(u)}: drag it off the board to get its ${u} back.`;
    }
    return " " + l.map(({ card: u, word: p }) => p === "shape" ? `${re(u)} had its own shape` : `${re(u)} was ${xo(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Vs = (s) => {
    const l = Jr(s);
    return l ? l === "shape" ? " It has its shape back." : ` It is ${xo(l)} again.` : "";
  };
  function un() {
    return !q && !Y && !C && !ot() && !O && Zl(o);
  }
  function fn(s) {
    const l = { id: s.id, parentId: s.parentId, childId: s.childId };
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
      w != null && w !== "" && (l[p] = w);
    }
    for (const p of ["sourceAnchor", "targetAnchor"]) {
      const w = s[p];
      w && Number.isFinite(w.x) && Number.isFinite(w.y) && (l[p] = { x: w.x, y: w.y });
    }
    const u = s.targetPoint;
    return u && Number.isFinite(u.x) && Number.isFinite(u.y) && (l.targetPoint = { x: u.x, y: u.y }, delete l.targetAnchor), l;
  }
  function Zr(s, l) {
    const u = { ...s };
    return u.showParentArrow = l.showChildArrow ?? !0, u.showChildArrow = l.showParentArrow ?? !1, delete u.sourceAnchor, delete u.targetAnchor, l.targetAnchor && (u.sourceAnchor = l.targetAnchor), l.sourceAnchor && (u.targetAnchor = l.sourceAnchor), u;
  }
  function Xr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (U.get(s.id) === s) {
      const l = Oe(s.id);
      return l?.kind === "card" && o.cards.some((u) => u.id === l.key) ? l.key : null;
    }
    return s.options?.isComment || Dt(s) ? null : s.id;
  }
  function Io(s, l) {
    if (s.cards.some((p) => p.id === l)) {
      const p = U.get(Se(le.card(l)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const u = e.nodes.one(l);
    return u && U.get(l) !== u && !Dt(u) && u.svgGroup ? u : null;
  }
  function Vr(s) {
    const l = [];
    for (const u of s) {
      const p = e.nodes.one(u.parentId);
      if (!p?.relationships || U.get(p.id) === p || p.relationships.hasAssociationId?.(u.id)) continue;
      if (u.targetPoint) {
        const m = p.relationships.addFloatingAssociation(u.targetPoint, yn(u));
        l.push({ type: "addRelationship", data: { ...m } });
        continue;
      }
      const w = e.nodes.one(u.childId);
      if (!w || U.get(w.id) === w) continue;
      const h = p.relationships.addAssociation(w, yn(u));
      l.push({ type: "addRelationship", data: { ...h } });
    }
    return l;
  }
  function ea(s) {
    const l = /* @__PURE__ */ new Set();
    for (const u of s.lines ?? []) {
      if (u.targetPoint) {
        const W = Io(s, u.parentId);
        if (!W || U.get(W.id) !== W) continue;
        const Z = { ...u, parentId: W.id }, z = JSON.stringify(Z);
        l.add(u.id);
        const B = Ne.get(u.id);
        if (B && B.key === z && B.holder === W && !B.other && W.relationships.hasAssociationId?.(u.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(u.id), W.relationships.addFloatingAssociation(u.targetPoint, yn(Z)), Ne.set(u.id, { holder: W, other: null, swapped: !1, key: z });
        continue;
      }
      const p = Io(s, u.parentId), w = Io(s, u.childId);
      if (!p || !w || p === w) continue;
      const h = U.get(p.id) !== p, m = h ? w : p, k = h ? p : w, v = h ? Zr({ ...u, parentId: m.id, childId: k.id }, u) : { ...u, parentId: m.id, childId: k.id }, M = JSON.stringify(v);
      l.add(u.id);
      const T = Ne.get(u.id);
      T && T.key === M && T.holder === m && T.other === k && m.relationships.hasAssociationId?.(u.id) || (T && e.nodes.one(T.holder.id) === T.holder && T.holder.relationships?.removeAssociation?.(u.id), m.relationships.addAssociation(k, yn(v)), Ne.set(u.id, { holder: m, other: k, swapped: h, key: M }));
    }
    for (const [u, p] of [...Ne])
      l.has(u) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(u) && p.holder.relationships.removeAssociation(u), Ne.delete(u));
  }
  function Wn(s) {
    const l = s.parentId ? e.nodes.one(s.parentId) : null, u = s.id ?? s.childId;
    !l?.relationships || !u || e.withPolicyAuthority(() => {
      (l.relationships.hasAssociationId?.(u) || !s.id) && l.relationships.removeAssociation(u);
    });
  }
  let hn = null;
  function ta(s, l) {
    if (s === "addRelationship") {
      if (Ne.get(l?.id)?.holder.id === l?.parentId) return;
      const u = !!l?.targetPoint, p = e.nodes.one(l?.parentId), w = u ? null : e.nodes.one(l?.childId), h = Xr(p), m = u ? null : Xr(w);
      if (Dt(p)) return;
      const k = hn?.lineId === l?.id ? o.lines?.find((Z) => Z.id === l?.id) : void 0;
      k && (hn = null);
      const v = (Z) => {
        Wn(l), k && G(C ?? o), e.announce?.(Z), Q(n.onRefuse, { reason: Z, laneId: null });
      };
      if (!un()) {
        Wn(l), k && G(C ?? o);
        return;
      }
      if (Dt(w)) return v(Go);
      if (!h || !m && !u) return v(k ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const M = u ? String(l.childId) : m;
      if (k) {
        const Z = o.cards.some((se) => se.id === h), z = !u && o.cards.some((se) => se.id === m);
        if (!Z && !z) return Tt({ remove: k.id });
        const B = { ...fn(l), id: k.id, parentId: h, childId: M }, j = In(o, B);
        if (j) return v(j);
        Wn(l), Tt({ set: B });
        return;
      }
      const T = $s(o, h, M, fn(l)), W = In(o, T);
      if (W) return v(W);
      Wn(l), Tt({ set: T });
      return;
    }
    if (s === "removeRelationship") {
      const u = [...Ne].find(([w, h]) => (w === l?.id || !l?.id && h.other?.id === l?.childId) && h.holder.id === l?.parentId)?.[0];
      if (!u) return;
      const p = Ne.get(u);
      if (Ne.delete(u), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !un())
        return un() || q ? void 0 : G(C ?? o);
      hn = { lineId: u }, queueMicrotask(() => {
        q || hn?.lineId !== u || (hn = null, Tt({ remove: u }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const u of Array.isArray(l) ? l : [l]) {
        const p = [...Ne].find(([T, W]) => T === u?.associationId && W.holder.id === u?.id);
        if (!p) continue;
        const [w, h] = p, m = o.lines?.find((T) => T.id === w), k = h.holder.relationships?.getAssociations?.().find((T) => T.id === w);
        if (!m || !k) continue;
        if (!un()) {
          G(C ?? o);
          continue;
        }
        const v = fn(k), M = h.swapped ? Zr({ ...v, id: m.id, parentId: m.parentId, childId: m.childId }, v) : { ...v, id: m.id, parentId: m.parentId, childId: m.childId };
        JSON.stringify(na(M)) !== JSON.stringify(m) && (Ne.set(w, { ...h, key: "" }), Tt({ set: M }));
      }
  }
  function na(s) {
    return Zn({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Tt(s) {
    const l = o.lines?.find((k) => k.id === ("set" in s ? s.set.id : s.remove)), u = "set" in s ? Zn(o, s.set) : Fi(o, s.remove);
    if (!u || u === o) return;
    e.beginHostStep?.(), o = u, e.endHostStep?.(), G(C ?? o);
    const p = "set" in s ? s.set : l, w = [p.parentId, p.childId].map((k) => o.cards.find((v) => v.id === k)?.label ?? e.nodes.one(k)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (k) => w[k] || (k === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? l ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const m = Q(n.onChange, He(o), { line: s });
    Uo(m, () => {
      if (q || o !== u) return;
      const k = l ? Zn(o, l) : "set" in s ? Fi(o, s.set.id) : null;
      k && (o = k, G(C ?? o));
    });
  }
  function oa(s) {
    const l = new Map(s.map((p) => [p.id, p])), u = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of u.keys()) l.has(p) || Tt({ remove: p });
    for (const [p, w] of l)
      JSON.stringify(u.get(p)) !== JSON.stringify(w) && In(o, w) === null && Tt({ set: w });
  }
  function Ao(s, l) {
    let u = o;
    const p = /* @__PURE__ */ new Map(), w = s.map(({ node: v, offer: M, from: T }) => {
      let W = M.lines;
      for (const [B, j] of p) W = Ut(W, B, j);
      u = xn(u, l, { ...M, ...W ? { lines: W } : {} });
      const Z = u.cards[u.cards.length - 1];
      Z.id !== v.id && p.set(v.id, Z.id);
      const z = { ...v.options ?? {}, ...T ? { x: T.x, y: T.y } : {} };
      return { node: v, card: Z, kept: z, lines: Ut(W ?? [], v.id, Z.id), under: M.under, day: M.day };
    });
    e.beginHostStep?.(), o = u;
    let h = o;
    for (const { node: v, card: M } of w)
      M.id !== v.id && oe.set(v.id, M.id), ue.set(Se(le.card(M.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Ft(() => e.removeNode(v.id));
    e.endHostStep?.(), G(o), ia(Se(le.card(w[0].card.id)));
    const m = w.length === 1 && Bi(o, w[0].card) === "" && w[0].card.label ? w[0].card : null;
    m && sa(Se(le.card(m.id)), m.label);
    const k = o.lanes.find((v) => v.id === l);
    e.announce?.(w.length === 1 ? `${re(w[0].card)} is now a card in ${k.label}. ${vt(o, l)}.${Qr([w[0].card])}` : `${Yr(w.map(({ card: v }) => re(v)))} are now cards in ${k.label}. ${vt(o, l)}.${Qr(w.map(({ card: v }) => v))}`);
    for (const { node: v, card: M, kept: T, lines: W, under: Z, day: z } of w) {
      const B = { cardId: M.id, laneId: l, noteToCard: {
        noteId: v.id,
        label: kr(o, M),
        ...Z && { under: Z },
        ...z !== void 0 && { day: z },
        ...M.look ? { look: M.look } : {},
        ...M.asNote ? { asNote: M.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, j = () => {
        o !== h || !o.cards.some((he) => he.id === M.id) || (o = ae({ ...o, cards: o.cards.filter((he) => he.id !== M.id), lines: Ut(o.lines, M.id, v.id) }), h = o, G(o));
      }, se = Q(n.onChange, He(o), B);
      e.holdTrade?.(v.id, se), ti(se, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!q) {
          if (j(), !e.nodes.one(T.id)) {
            e.beginHostStep?.();
            const he = Ft(() => e.addNode({ ...T }));
            he && (he.announcedByCreator = !0), e.endHostStep?.();
            const yt = Ut(W, M.id, v.id).filter((ge) => !o.cards.some((ve) => ve.id === ge.parentId || ve.id === ge.childId));
            he?.ready?.then?.(() => {
              q || Ft(() => Vr(yt));
            });
          }
          e.announce?.(`${re(M)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        q || (j(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${re(M)} on the board first.`));
      });
    }
  }
  function ei(s, l) {
    const u = o.cards.find((T) => T.id === s), p = Le.get(Se(le.card(s))) ?? {}, w = ws(u), h = e.nodes.one(w) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : w, m = (nn.cornerRadius ?? 0) > 0, k = u.asNote, v = Bi(o, u), M = {
      id: h,
      x: Math.round(l.x),
      y: Math.round(l.y),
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
    k?.image && Object.assign(M, {
      image: k.image.src,
      ...k.image.width ? { imageOrigWidth: k.image.width } : {},
      ...k.image.height ? { imageOrigHeight: k.image.height } : {}
    }), k?.link && (M.link = { ...k.link });
    for (const T of Object.keys(M)) M[T] === void 0 && delete M[T];
    return { id: h, note: M };
  }
  function zn(s, l, u = "", p = !1) {
    const w = o.cards.find((ge) => ge.id === s), h = o.lanes.find((ge) => ge.id === w.laneId), m = o.cards.findIndex((ge) => ge.id === s), k = o.cards.slice(m + 1).find((ge) => ge.laneId === w.laneId)?.id, { id: v, note: M } = ei(s, l), T = w.asNote, W = Yo(o, s), { leave: Z } = td(o, s, v), z = Di(o, s, v);
    e.beginHostStep?.(), o = z;
    const B = o;
    v !== s ? oe.set(v, s) : oe.delete(v);
    const j = Ft(() => e.addNode(M));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), G(o);
    const se = Promise.resolve(j?.ready).then(() => q || !j || e.nodes.one(v) !== j ? [] : Ft(() => Vr(Z))).catch(() => []);
    j?.ready?.then?.(() => {
      if (q || e.nodes.one(v) !== j) return;
      const ge = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(ge) : ge();
    }), p || e.announce?.(`${re(w)} is now a note on the canvas.${u} ${h.label}: ${vt(o, h.id)}.${Vs(T?.shape)}`);
    const he = () => {
      e.nodes.one(v) === j && (e.beginHostStep?.(), Ft(() => e.removeNode(v)), e.endHostStep?.());
    }, yt = Q(n.onChange, He(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, yt), ti(yt, () => {
      se.then((ge) => {
        j && e.nodes.one(v) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: Bo(j.options) } }, ...ge]);
      });
    }, () => {
      if (!q) {
        if (he(), o === B && !o.cards.some((ge) => ge.id === s)) {
          const ge = {
            id: s,
            label: w.label,
            ...w.look ? { look: w.look } : {},
            ...w.asNote ? { asNote: w.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, ve = xn(o, w.laneId, ge, k);
          ve && (o = ve, G(o));
        }
        e.announce?.(`${re(w)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      q || (he(), e.keepTrade?.(v), e.announce?.(`Someone else took ${re(w)} off the lanes first.`));
    }), { added: j, answer: yt };
  }
  function ra(s, l, u) {
    const p = u.map((v) => v.id), w = p.indexOf(l), h = s.cards.find((v) => v.id === l);
    if (w < 0 || !h) return s;
    const m = s.cards.filter((v) => v !== h), k = m.findIndex((v) => p.indexOf(v.id) > w);
    return m.splice(k < 0 ? m.length : k, 0, h), ae({ ...s, cards: m });
  }
  function ia(s) {
    Ue = Ue.then(() => {
      const l = U.get(s);
      if (q || !l) return;
      const u = () => e.selectNodes?.([l]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
    });
  }
  function sa(s, l) {
    Ue = Ue.then(() => {
      const u = U.get(s);
      q || Y || O || !u?.editor?.startInline || u.editor.startInline({ text: l, caret: "all" });
    });
  }
  function Ft(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function ti(s, l, u, p) {
    if (!s || typeof s.then != "function") return l();
    const w = s.then((h) => {
      h === !0 ? l() : h === !1 ? u() : h === "taken" && p();
    }, () => u());
    e.holdUntil?.(w);
  }
  function pn(s, l, u, p) {
    if (!n.confirmOverride || Y || C || ot() || O) return;
    const w = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (z, B) => {
      if (!p) {
        const se = Ln(z, s, l, B);
        return se && { next: se };
      }
      const j = Ye(z, [{ ...p.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((se) => se.said).join(" ") };
    }, m = h(o, w);
    if (!m) return;
    const k = o.cards.find((z) => z.id === s), v = o.lanes.find((z) => z.id === l);
    if (!k) return;
    const M = m.next.cards.find((z) => z.id === s)?.override?.sentence ?? u, T = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let W;
    const Z = { cardId: s, laneId: l, card: k.label, lane: v?.label ?? "", reason: M, ...T && { to: T } };
    try {
      W = n.confirmOverride(Z);
    } catch (z) {
      console.error("WORKSHOP: confirmOverride threw", z);
      return;
    }
    Promise.resolve(W).then((z) => {
      if (z !== !0 || q || Y || C || ot()) return;
      const B = o.cards.find((he) => he.id === s), j = B && h(o, { by: Q(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !j) {
        e.announce?.(`${B ? re(B) : "That card"} can't be moved ${T ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = j.next, G(o), e.announce?.(j.said ?? `${re(B)} moved to ${v?.label ?? ""} anyway. ${M}`);
      const se = o.cards.find((he) => he.id === s)?.laneId ?? l;
      Q(n.onChange, He(o), { cardId: s, laneId: se, override: !0, reason: M, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function aa(s, l, u) {
    ke(!1), fe = { laneId: l.laneId, reason: l.reason, timer: setTimeout(() => ke(), 1500) }, G(o, { skip: l.cardId });
    const p = o.lanes.find((w) => w.id === l.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${u ?? "to " + (p?.label ?? "that lane")}. ${l.reason}`), Q(n.onRefuse, l);
  }
  function ke(s = !0) {
    fe && (clearTimeout(fe.timer), fe = null, s && !q && rt());
  }
  function rt() {
    G(X && X.outcome.kind === "candidate" ? X.outcome.next : V?.next ?? C ?? o, { skip: X?.cardId });
  }
  function So(s, l = !1) {
    const u = o.cards.find((p) => p.id === s)?.label ?? "";
    return l ? u : ne.get(s) || u;
  }
  const it = /* @__PURE__ */ new Map();
  function Co(s) {
    const l = xi(s), u = new Set(q ? [] : l?.notes ?? []), p = O || Y, w = l && l.after !== "answer" || s.kind === "axis" ? ie().revealDue(s, l?.after, !!H) : es(s), h = [];
    for (const k of /* @__PURE__ */ new Set([...it.keys(), ...u])) {
      const v = e.nodes?.one?.(k);
      if (!v) {
        u.has(k) || it.delete(k);
        continue;
      }
      const M = u.has(k) ? p ? w ? 1 : 0 : 0.55 : 1, T = it.get(k) ?? 1;
      M !== T && (v.setNoteOpacity?.(M, { duration: T === 0 && M === 1 && !kn() ? 420 : 0 }), T === 0 && M === 1 && h.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", u.has(k)), u.has(k) ? it.set(k, M) : it.delete(k);
    }
    const m = h.filter(Boolean).join(" ");
    m && e.announce?.("Revealed: " + m);
  }
  function ni(s) {
    const l = ai(s, Oo()), u = new Map(l.map((h) => [h.options.id, h.options]));
    if (O) for (const h of Gn(s).keys()) {
      const m = u.get(le.card(h));
      if (!m) continue;
      const k = ne.get(h);
      if (m.text = So(h), m.textYAlign = k ? "top" : "middle", m.textXAlign = k ? "left" : "center", !k) {
        m.textOpacity = 0.62;
        continue;
      }
      delete m.textOpacity;
      const v = s.cards.find((ve) => ve.id === h), M = s.cards.filter((ve) => ve.laneId === v?.laneId), T = Math.max(13, Math.min(Number(m.fontSize) || 15, Ae.writeCardHeight ? 20 : 15)), W = Number(m.width) || 0, Z = Number(m.height) || 0, z = Math.max(1, Math.floor((W - 24) / (T * 0.47))), B = k.split(/\s+/).reduce((ve, gn) => {
        const Ro = ve[ve.length - 1];
        return Ro && (Ro + " " + gn).length <= z ? ve[ve.length - 1] = Ro + " " + gn : ve.push(gn), ve;
      }, []).reduce((ve, gn) => ve + Math.max(1, Math.ceil(gn.length / z)), 0), j = Math.ceil(B * T * 1.3 + 24);
      if (m.fontSize = T, j <= Z || M[M.length - 1]?.id !== h) continue;
      const se = (ve) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(ve ?? ""))?.[1] ?? 0);
      m.height = j, m.vectorPath && (m.vectorPath = ft(W, j, se(m.vectorPath)));
      const he = v && u.get(le.column(v.laneId));
      if (!he) continue;
      const yt = Number(m.yPos) + j + 10, ge = Number(he.yPos);
      yt > ge + Number(he.height) && (he.height = yt - ge, he.vectorPath && (he.vectorPath = ft(Number(he.width), he.height, se(he.vectorPath))));
    }
    const p = (h, m, k, v = !1) => {
      const M = u.get(le.column(h));
      M && (M.borderColor = m, M.borderWidth = k, delete M.borderStyle);
      const T = v && u.get(le.lane(h));
      T && (T.borderColor = m, T.borderWidth = k);
    }, w = X?.cardId ?? V?.cardId;
    if (qe = /* @__PURE__ */ new Map(), w) {
      const h = o.cards.find((v) => v.id === w)?.laneId, m = ji(o, w);
      if (!i || i.laneCues)
        for (const v of m) v.id !== h && (p(v.id, Ni, 2), qe.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!m.includes(v)) {
          const M = u.get(le.column(v.id));
          M && (M.backgroundColor = "#e9e8e2"), qe.set(v.id, "closed");
        }
      }
      const k = X ? X.outcome : V?.laneId ? { kind: "candidate", laneId: V.laneId } : null;
      k?.kind === "candidate" && (p(k.laneId, Pi, 3, !0), qe.set(k.laneId, "over")), k?.kind === "refused" && (p(k.laneId, Ho, 3), qe.set(k.laneId, "refused"));
    }
    if (me && !w) {
      for (const h of me.open) h !== me.laneId && (p(h, Ni, 2), qe.set(h, "open"));
      me.laneId && !me.refusal && (p(me.laneId, Pi, 3, !0), qe.set(me.laneId, "over")), me.laneId && me.refusal && (p(me.laneId, Ho, 3), qe.set(me.laneId, "refused"));
    }
    if (V?.laneId === null && V.spot) {
      const h = u.get(le.card(V.cardId));
      h && (h.xPos = V.spot.x, h.yPos = V.spot.y);
    }
    if (fe) {
      qe.set(fe.laneId, "refused"), p(fe.laneId, Ho, 3, !0);
      const h = u.get(le.caption(fe.laneId));
      if (h && (h.text = fe.reason, h.foregroundColor = "#b42318", !i)) {
        const m = u.get(le.column(fe.laneId));
        m && (h.xPos = m.xPos + 6, h.width = m.width - 12, h.height = 30, h.vectorPath = ft(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (Be = /* @__PURE__ */ new Set(), C && s === C) {
      const h = (k, v) => JSON.stringify(k) === JSON.stringify(v), m = (k) => {
        const v = u.get(k);
        v && (v.borderStyle = "dashed", v.borderColor = Ll, v.borderWidth = 2, Be.add(Se(k)));
      };
      for (const k of s.cards) h(k, o.cards.find((v) => v.id === k.id)) || m(le.card(k.id));
      for (const k of s.lanes) h(k, o.lanes.find((v) => v.id === k.id)) || m(le.lane(k.id));
    }
    for (const h of l) {
      h.options.id = Se(h.options.id);
      for (const m of h.relationships.associations)
        m.parentId = Se(m.parentId), m.childId = Se(m.childId);
    }
    return l;
  }
  function Oo() {
    return X || V ? o.lanes.map((s) => o.cards.filter((l) => l.laneId === s.id).length) : void 0;
  }
  function G(s, l = {}) {
    if (q) return;
    Ae = l.layout ?? we, Qe = { model: s, skip: l.skip, grip: l.grip, animate: l.animate !== !1 };
    const u = ni(s), p = [];
    for (const { options: h } of u) {
      const m = h.id;
      if (U.has(m)) continue;
      const k = ue.get(m);
      ue.delete(m);
      const v = k && l.animate !== !1 && !kn() ? { ...h, xPos: k.x, yPos: k.y } : h, M = e.nodes.add(al(v));
      U.set(m, M), Le.set(m, { ...v }), M.ready && p.push(M.ready.then(() => {
        if (U.get(m) !== M) return;
        M.applyGovernance?.(), jr(m) && M.toBack?.(!1), Oe(m)?.kind === "handle" && M.svgGroup?.front?.();
        const T = li(Qe?.model ?? s, m);
        T && M.svgGroup?.node?.setAttribute("aria-label", T);
      }).catch(() => {
      }));
    }
    const w = Qe;
    Ue = Promise.all([Ue, ...p]).then(() => {
      q || Qe !== w || la(ni(w.model), w);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function la(s, l) {
    const u = new Set(s.map((w) => w.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, m] of [...U]) {
        if (u.has(h)) continue;
        for (const [v, M] of [...Pe])
          M.parentId !== h && M.childId !== h || (M.parent.relationships?.removeAssociation(v), Pe.delete(v));
        e.deselectNode?.(m), m.editor?.cancelInline?.(), U.delete(h), Le.delete(h);
        const k = Me.get(h);
        k && (Me.delete(h), ze.delete(k)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const m = h.id, k = U.get(m);
        if (!k?.svgGroup) continue;
        const v = Le.get(m) ?? {}, M = k.editor?.isInlineEditing?.();
        (h.fontSize !== v.fontSize || h.foregroundColor !== v.foregroundColor || h.fontWeight !== v.fontWeight || h.textOpacity !== v.textOpacity || h.textYAlign !== v.textYAlign || h.textXAlign !== v.textXAlign) && (k.options.fontSize = h.fontSize, k.options.fontColor = h.foregroundColor, k.options.fontWeight = h.fontWeight, h.textOpacity !== v.textOpacity && (k.options.textOpacity = h.textOpacity ?? 1), h.textYAlign !== v.textYAlign && (k.options.textYAlign = h.textYAlign), h.textXAlign !== v.textXAlign && (k.options.textXAlign = h.textXAlign ?? "center"), k.applyTextStyle?.()), (h.width !== v.width || h.height !== v.height) && (h.vectorPath ? (k.options.width = h.width, k.options.height = h.height, k.setShape?.(k.options.shape, h.vectorPath), jr(m) && k.toBack?.(!1)) : k.setSize?.(h.width, h.height)), h.text !== v.text && !M && k.setText?.(h.text), h.backgroundColor !== v.backgroundColor && k.setColors?.(h.backgroundColor), (h.borderColor !== v.borderColor || h.borderWidth !== v.borderWidth || h.borderStyle !== v.borderStyle) && (k.options.borderColor = h.borderColor, k.options.borderWidth = h.borderWidth, k.options.borderStyle = h.borderStyle, k.applyBorder?.());
        const T = h.xPos !== v.xPos || h.yPos !== v.yPos || Math.abs((k.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((k.options.y ?? 0) - h.yPos) > 0.5;
        if (m !== (l.skip && Se(le.card(l.skip))) && m !== (l.grip && Se(l.grip)) && T) {
          const z = l.animate && !kn() ? 180 : 0, B = p.includes(k) ? () => {
            !q && U.get(m) === k && (e.getSelectedNodes?.() ?? []).includes(k) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && z && p.length === 1 && k.resizeRotate?.disable?.(), k.position(h.xPos, h.yPos, B, void 0, z);
        }
        const W = li(l.model, m);
        W && k.svgGroup.node.getAttribute("aria-label") !== W && k.svgGroup.node.setAttribute("aria-label", W), Be.has(m) ? k.svgGroup.node.setAttribute("data-workshop-proposed", "") : k.svgGroup.node.removeAttribute("data-workshop-proposed"), k.svgGroup.node.toggleAttribute?.("data-workshop-focused", De), k.svgGroup.node.toggleAttribute?.("data-workshop-draft", R);
        const Z = Oe(m);
        if (Z?.kind === "column") {
          const z = qe.get(Z.key);
          z ? k.svgGroup.node.setAttribute("data-workshop-drop", z) : k.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Z?.kind === "handle" && k.svgGroup.front?.(), Le.set(m, { ...h });
      }
      const w = /* @__PURE__ */ new Map();
      for (const h of s) for (const m of h.relationships.associations) w.set(m.id, m);
      for (const [h, m] of [...Pe])
        w.has(h) && U.get(m.parentId) === m.parent && U.get(m.childId) === m.child || (m.parent.relationships?.removeAssociation(h), Pe.delete(h));
      for (const [h, m] of w) {
        if (Pe.has(h)) continue;
        const k = U.get(m.parentId), v = U.get(m.childId);
        !k?.relationships || !v?.svgGroup || (k.relationships.addAssociation(v, yn(m)), Pe.set(h, { parentId: m.parentId, childId: m.childId, parent: k, child: v }));
      }
      ea(l.model);
    }), gt(l.model), mn = l.model, Mo(), Co(l.model), e.notifyNodeChanged?.();
  }
  let mn = null;
  function wn() {
    return !!Ae.narrow || Ae.lanesPerRow === 1;
  }
  function Lo() {
    let s;
    try {
      s = wd(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: Ae, focused: De, draft: R, scale: g, tagScale: y, narrow: wn(), room: s, ...$ && { lesson: $ } };
  }
  function oi() {
    if (b === 1) return [1, 1];
    const s = Po(), l = Math.min(b, lr(s));
    return [l, Math.round(Jn(s, wn() && !R, l) * 20) / 20];
  }
  function Mo() {
    if (!f || q) return;
    [g, y] = oi();
    const s = mn ?? o, l = i ? i.places(s, Ae) : tt(s, { layout: Ae }), u = i || s.lanes[0]?.station ? void 0 : l.places;
    let p = null;
    for (const m of U.values()) {
      const k = m.svgGroup?.node;
      k?.parentNode && (!p || k.compareDocumentPosition(p) & 4) && (p = k);
    }
    f.draw({
      board: s,
      scope: r,
      origin: ee,
      size: { width: l.width, height: l.height },
      ...Lo(),
      places: u,
      under: p,
      maxScale: b,
      ...n.onFocusDone && { onDone: () => Q(n.onFocusDone) }
    });
    const w = i ? nl(l.parts, l.width, l.height).places : void 0;
    go = { places: u?.map((m) => ({ ...m, ...Bs(s, m, nn) })) ?? w, width: l.width, height: l.height }, Ht();
  }
  function da() {
    return (q ? [] : e.getSelectedNodes?.() ?? []).some((l) => U.get(l.id) === l);
  }
  function Ht() {
    const s = ms, l = mn ?? o;
    if (!!!(s && go && !q && !Y && !R && !L && !C && !O && $n !== "off" && ($n === "always" || De || da()))) {
      Lt?.remove(), Lt = null;
      return;
    }
    let p;
    try {
      p = s.controls(l, go, { scale: Math.min(2, g), finger: wn() });
    } catch {
      p = [];
    }
    Lt ? Lt.update(p, ee) : Lt = s.draw(e, r ?? "main", p, {
      origin: ee,
      announce: (w) => e.announce?.(w),
      onRuleEdit: (w, h) => {
        if (q || Y || !n.onRuleEdit) return !1;
        const m = Q(n.onRuleEdit, w, h);
        return m instanceof Promise ? m.then(Boolean, () => !1) : !!m;
      }
    });
  }
  function ca() {
    const s = e.canvas?.node, l = oi;
    if ([g, y] = l(), b === 1 || !f || !s || typeof MutationObserver > "u") return;
    let u = null;
    const p = new MutationObserver(() => {
      u && clearTimeout(u), u = setTimeout(() => {
        u = null;
        const [w, h] = l();
        q || w === g && h === y || (g = w, y = h, Mo());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), x = () => {
      p.disconnect(), u && clearTimeout(u);
    };
  }
  let Re = null;
  function ri(s) {
    const l = Oe(s);
    return l ? l.kind === "card" ? l.key : i?.cardOfPart?.(o, Fe(s)) ?? null : null;
  }
  function ii() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (X) return X.cardId;
    if (_n) return _n;
    const s = q ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && U.get(s[0].id) === s[0] ? ri(s[0].id) : null;
  }
  let To = null;
  function si() {
    q || !c || !Re || ii() !== To && gt(Re);
  }
  function gt(s) {
    if (c) {
      Re = s, To = ii();
      const l = o.lanes.map((w) => U.get(Se(le.column(w.id)))?.svgGroup?.node).reduce((w, h) => h && (!w || w.compareDocumentPosition(h) & 4) ? h : w, null), u = e.canvas?.viewbox?.(), p = u && [u.x, u.y, u.width, u.height].every(Number.isFinite) ? { x: u.x - ee.x, y: u.y - ee.y, width: u.width, height: u.height } : null;
      c.draw(o, s === o ? null : s, {
        origin: ee,
        layout: Ae,
        above: l,
        view: p,
        announce: (w) => e.announce?.(w),
        focus: To,
        boardFocused: De,
        picked: S,
        onPick: pa,
        gripSize: on,
        release: H,
        earlier: P,
        answering: O,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : X?.outcome.kind === "candidate" && X.outcome.said ? { name: "card-" + X.cardId, text: X.outcome.said } : !I && Te ? { name: Te.name, text: Te.reason } : null,
        refused: !!I?.last?.refusal || !I && !!Te,
        onUnlink: (w, h) => {
          if (Y || C || X || I || ot()) return;
          const m = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: w } } : { kind: "unlink_tasks", card: { id: w }, waitsOn: { id: h } }, k = Ye(o, [m]);
          "refused" in k ? e.announce?.(k.refused.reason) : qn(k.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: w });
        }
      });
    }
  }
  function st(s) {
    return { x: s.x - ee.x, y: s.y - ee.y };
  }
  function Eo(s, l) {
    const u = i?.noteDay?.(o, st(l), Ae);
    return typeof u == "number" && Number.isFinite(u) && (s.day = u), s;
  }
  function $o(s, l) {
    const u = i?.noteCell?.(o, st(l), Ae);
    return u ? s.cell = u : delete s.cell, s;
  }
  function at(s) {
    return i ? i.places(s, Ae) : { ...tt(s, { layout: we }), parts: [] };
  }
  function ua(s, l) {
    const u = i.places(s, Ae).parts.find((p) => p.name === l);
    return u ? { x: u.x, y: u.y, width: u.width, height: u.height } : void 0;
  }
  function Po() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function fa() {
    Pn?.(), Pn = null, on = Fo(Po());
    const s = e.canvas?.node;
    if (!jn() || !s || typeof MutationObserver > "u") return;
    let l = null;
    const u = () => {
      if (l = null, q || !jn()) return;
      if (I || X) {
        l = setTimeout(u, 250);
        return;
      }
      const w = Fo(Po());
      Math.abs(w - on) < 2 || (on = w, G(C ?? o));
    }, p = new MutationObserver(() => {
      l && clearTimeout(l), l = setTimeout(u, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), Pn = () => {
      p.disconnect(), l && clearTimeout(l);
    };
  }
  function jn() {
    return !i && !!o.lanes[0]?.station && De && !Y && !C && !ot();
  }
  function ha(s) {
    const l = us(s);
    if (!l || !jn()) return null;
    const u = o;
    return (p) => {
      const w = Il(u, p), h = Sl(u, l, l.kind === "link" && w === l.from ? null : w);
      return h.next ? { next: h.next } : { next: u, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function pa(s) {
    if (q || De) return;
    const l = e.getSelectedNodes?.() ?? [];
    E = new Set(l.map((h) => h.id)), S = s, l.length && e.clearSelection?.(), Re && gt(Re), Bt();
    const [u, p] = s.split(">"), w = (h) => o.lanes.find((m) => m.id === h)?.label ?? h;
    e.announce?.(`Path from ${w(u)} to ${w(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function ai(s, l) {
    if (!i) {
      const u = md(s, { native: !0, origin: ee, rows: l, layout: we, style: nn }).nodes;
      return jn() ? [...u, ...ps(o, ee, on)] : u;
    }
    return i.notes(s, Ae, ee, nn);
  }
  function qn(s, l, u) {
    const p = i ? i.editsBetween(o, s) : Cl(o, s);
    if (!p.length) return !1;
    const w = Ye(o, p);
    return "refused" in w ? (e.announce?.(w.refused.reason), Q(n.onRefuse, { ...l, laneId: w.refused.laneId, reason: w.refused.reason }), !1) : (o = w.workshop, G(o, { skip: u }), e.announce?.(w.report.edits.map((h) => h.said).join(" ")), Q(n.onChange, He(o), { ...l, edits: p }), !0);
  }
  function li(s, l) {
    const u = Oe(l);
    if (u?.kind === "lane" || u?.kind === "caption") {
      if (u.kind === "caption" && s.lanes.some((w) => w.station)) return null;
      const p = s.lanes.find((w) => w.id === u.key);
      return p ? `${p.label}, ${vt(s, p.id)}` : null;
    }
    if (u?.kind === "card") {
      const p = s.cards.find((m) => m.id === u.key), w = p && i?.cardName?.(s, p.id);
      if (w) return w;
      const h = p && s.lanes.find((m) => m.id === p.laneId);
      return p && h ? `${p.label || "Empty card"}, in ${h.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return u?.kind === "handle" ? i ? i.label?.(s, Fe(l)) ?? null : Al(s, Fe(l)) : null;
  }
  function No(s, l) {
    const u = ai(s).find((p) => p.options.id === l)?.options;
    return u ? { x: u.xPos, y: u.yPos } : null;
  }
  function Et() {
    (X || I) && e.cancelGovernedDrag?.("host"), X = null, I = null, V && (V = null, Q(n.onPreview, null)), ke(!1);
  }
  return {
    toCanvas(s) {
      if (q || Y || ot() || O) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const l = Qn(o, s);
      if (l) return l;
      V && wt(), C && (Et(), C = null, G(o), e.refreshGovernance?.());
      const { width: u } = at(o), p = U.get(Se(le.card(s)))?.options, w = o.cards.find((h) => h.id === s);
      return zn(s, sn({
        x: ee.x + u + 32,
        y: p?.y ?? ee.y,
        width: w?.asNote?.width ?? p?.width ?? 228,
        height: w?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...ee };
    },
    get layout() {
      return { ...we };
    },
    get bounds() {
      const { width: s, height: l } = at(o);
      return { x: ee.x, y: ee.y, width: s, height: l };
    },
    get frame() {
      const { width: s, height: l } = at(o);
      if (!f) return { x: ee.x, y: ee.y, width: s, height: l };
      const u = dr(o, { width: s, height: l }, { ...Lo(), scale: 1, tagScale: Jn(1, wn() && !R) });
      return { x: ee.x + u.x, y: ee.y + u.y, width: u.width, height: u.height };
    },
    frameAt(s) {
      const { width: l, height: u } = at(o);
      if (!f) return { x: ee.x, y: ee.y, width: l, height: u };
      const p = Math.min(b, lr(s)), w = dr(o, { width: l, height: u }, { ...Lo(), scale: p, tagScale: b === 1 ? 1 : Math.round(Jn(s, wn() && !R, p) * 20) / 20 });
      return { x: ee.x + w.x, y: ee.y + w.y, width: w.width, height: w.height };
    },
    get focused() {
      return De;
    },
    setRelease(s) {
      q || (H = s ?? null, Co(mn ?? o), Re && gt(Re));
    },
    setEarlier(s) {
      q || (P = s ?? null, Re && gt(Re));
    },
    setFocused(s) {
      if (q) return;
      const l = De;
      De = !!s;
      for (const u of U.values()) u.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", De);
      l !== De && (S && (S = null, queueMicrotask(Bt)), !i && o.lanes[0]?.station ? (Et(), fa(), G(C ?? o)) : Re && gt(Re), Mo());
    },
    pulse() {
      return !q && !!f?.pulse();
    },
    get written() {
      return Object.fromEntries(ne);
    },
    setControls(s) {
      q || ($n = s === "always" || s === "selected" ? s : "off", Ht());
    },
    setLayout(s) {
      if (q) throw new Error("This workshop has been detached.");
      const l = Wi(s, $);
      i ? i.places(o, l) : tt(o, { layout: l }), JSON.stringify(l) !== JSON.stringify(we) && (Et(), we = l, G(C ?? o));
    },
    whenDrawn: () => Ue,
    update(s) {
      if (q) throw new Error("This workshop has been detached.");
      const l = ae(s);
      Et(), o = l;
      const u = Y;
      Y = A || d(o), G(C ?? o), Y !== u && e.refreshGovernance?.();
    },
    preview(s) {
      if (q) throw new Error("This workshop has been detached.");
      const l = s ? ae(s) : null;
      Et(), C = l, Ht(), G(C ?? o), e.refreshGovernance?.();
    },
    refuse(s, l) {
      const u = o.lanes.find((p) => p.id === s);
      q || !u || (ke(!1), fe = { laneId: s, reason: l, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${u.label}: ${l}`));
    },
    setReadOnly(s) {
      A = !!s;
      const l = A || d(o);
      q || Y === l || (Et(), Y = l, Ht(), G(C ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!q) {
        Et(), q = !0, vn.get(e)?.delete(ko), Pn?.(), x?.(), f?.destroy(), fr.delete(zr), Lt?.remove(), Lt = null, Te && clearTimeout(Te.timer), e.element?.removeEventListener?.("pointerdown", Br, !0), Mt && clearTimeout(Mt), e.element?.ownerDocument?.removeEventListener?.("pointerup", Dr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Fr, !0), Ks?.();
        for (const [s, l] of it) l !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of it.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        it.clear(), c && e.element?.removeEventListener?.("pointerover", qr), e.withPolicyAuthority(() => {
          for (const [s, l] of Ne) e.nodes.one(l.holder.id) === l.holder && l.holder.relationships?.removeAssociation?.(s);
          for (const [s, l] of Pe) l.parent.relationships?.removeAssociation(s);
          for (const [s, l] of U)
            e.deselectNode?.(l), l.editor?.cancelInline?.(), e.nodes.one(s) === l && e.nodes.remove(s);
        }), Pe.clear(), Ne.clear(), U.clear(), Le.clear(), ze.clear(), Me.clear(), Us(), c?.destroy(), Nn = !1, Bt(), e.notifyNodeChanged?.();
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
function Uo(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function _i(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function El(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function Wi(e, t = !1) {
  const n = t ? { lesson: !0 } : {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), e?.laneWidth !== void 0 && (n.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (n.writeCardHeight = e.writeCardHeight), n;
}
function $l(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function Pl(e) {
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
const Nl = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], bc = (e, t) => ie().axisFraction(e, t);
function pe(e) {
  return Nl.includes(e.kind) ? e.kind : void 0;
}
function $e(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Je(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function Rl(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = fo(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function fo(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Kn(e) {
  const t = pe(e);
  return t ? Ge(t).cards[0] : vs;
}
const ho = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function hr(e) {
  if (typeof e != "string" || !ho.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function ws(e) {
  return e.noteId ?? e.id;
}
function po(e) {
  const t = fo(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function gs(e) {
  const t = $e(e);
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
const ys = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, _l = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function pr(e) {
  const t = $e(e), n = {}, r = (i) => {
    if (typeof i != "string" || !ys.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, d, c) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < d || i > c) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !_l.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function ks(e) {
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
function zi(e) {
  try {
    return !!so({ link: e });
  } catch {
    return !1;
  }
}
function so(e) {
  const t = $e(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = $e(t.image);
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
    const r = $e(t.link), o = r.data;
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
const Vt = 96, Wl = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, zl = ["solid", "dashed", "dotted"], jl = 1e7;
function en(e) {
  const t = $e(e);
  if (typeof t.id != "string" || !Wl.test(t.id)) throw new Error("A line needs a short id.");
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
    if (typeof t.lineColor != "string" || !ys.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!zl.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = $e(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= jl;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const d = $e(i), c = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!c(d.x) || !c(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: d.x, y: d.y };
  }
  return n;
}
function ql(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(en).map((r) => bs(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (xt(n.map((r) => r.id), "line ID"), n.length > Vt) throw new Error(`A workshop holds up to ${Vt} lines.`);
  return n;
}
function bs(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function xt(e, t) {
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
function Bl(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Zt = (e) => "lane-" + e, ht = (e) => "card-" + e, ao = (e) => "image-" + e;
function vc(e, t = {}) {
  const n = Bl(e), r = le.of(t.scope);
  return Er(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = n.filter((f) => f.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...c, ...i.map((f) => r.card(f.id))] };
  });
}
const $r = 5, vs = 24, lo = 3;
function Dl(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (d, c) => typeof d == "string" && d.trim().length > 0 && d.length <= c && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : Fl(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Fl(e) {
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
function ae(e) {
  const t = $e(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !pe(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = pe(t), o = r ? Ge(r) : void 0, i = { id: Ke }, d = Je(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, f = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), g = c && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (f ? 1 : 2) || t.lanes.length > (g ? pi.slots + 1 : $r + (c ? 1 : 0)))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const y = o?.cards ?? [vs, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > y[0]) throw new Error(y[1]);
  const x = t.lanes.map((L) => {
    const a = $e(L), b = { id: Ke(a.id), label: Je(a.label) };
    if (a.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (a.capacity !== void 0) {
      const A = n ? 576 : 24;
      if (typeof a.capacity != "number" || !Number.isInteger(a.capacity) || a.capacity < 1 || a.capacity > A)
        throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
      b.capacity = a.capacity;
    }
    if (o?.readLane?.(a, b, i), a.station !== void 0) {
      const A = $e(a.station), O = g ? pi.columns : lo, $ = (H, P = lo) => {
        if (typeof H != "number" || !Number.isInteger(H) || H < 0 || H >= P)
          throw new Error("Use map coordinates from 0 to " + (P - 1) + ".");
        return H;
      };
      if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const D = A.next.map(Ke);
      xt(D, "onward stop"), b.station = { column: $(A.column, O), row: $(A.row), next: D, outcome: Je(A.outcome, 160) }, A.image !== void 0 && (b.station.image = gs(A.image));
    }
    return b;
  }), S = x.map((L) => L.id);
  xt(S, "lane ID");
  const E = t.weigh === void 0 ? void 0 : Hl(t.weigh, S, !!(n || r || t.experience !== void 0 || x.some((L) => L.station)));
  if (r && x.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || x.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (x.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (x.some((L) => L.station)) {
    if (!x.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    xt(x.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of x)
      if (L.station.next.some((a) => a === L.id || !S.includes(a))) throw new Error("Connect each stop to another station on this map.");
  }
  const I = t.cards.map((L) => {
    const a = $e(L), b = { id: Ke(a.id), label: r ? Je(a.label) : Rl(a.label), laneId: Ke(a.laneId) };
    if (!S.includes(b.laneId)) throw new Error("Card refers to an unknown lane.");
    if (a.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      b.override = Dl(a.override, S, b.laneId);
    }
    if (a.allowedLaneIds !== void 0) {
      if (!Array.isArray(a.allowedLaneIds) || a.allowedLaneIds.length > x.length) throw new Error("Invalid allowed lanes.");
      if (b.allowedLaneIds = a.allowedLaneIds.map(Ke), xt(b.allowedLaneIds, "allowed lane"), !b.allowedLaneIds.includes(b.laneId) && !b.override || !b.allowedLaneIds.every((A) => S.includes(A)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (a.look !== void 0) {
      const A = pr(a.look);
      A && (b.look = A);
    }
    if (a.asNote !== void 0) {
      const A = so(a.asNote);
      A && (b.asNote = A);
    }
    if (a.noteId !== void 0 && a.noteId !== b.id && (b.noteId = hr(a.noteId)), a.free !== void 0) {
      if (a.free !== !0 || !x.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
      b.free = !0;
    }
    if (o?.readCard(a, b, i), !r && t.rank !== void 0 && t.rank !== null && a.order !== void 0 && (b.order = ie().readRankKey(a.order)), E && a.points !== void 0 && (b.points = Gl(a.points)), n) {
      if (typeof a.points != "number" || !Number.isInteger(a.points) || a.points < 1 || a.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (b.points = a.points, a.dependsOn !== void 0) {
        if (!Array.isArray(a.dependsOn) || a.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        b.dependsOn = a.dependsOn.map(Ke), xt(b.dependsOn, "dependency");
      }
    }
    return b;
  });
  xt(I.map((L) => L.id), "card ID");
  const C = { version: 1, title: d, lanes: x, cards: I };
  if (E && (C.weigh = E), t.experience !== void 0) {
    const L = $e(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    C.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    C.signals = t.signals.map((L) => {
      const a = $e(L), b = Ke(a.cardId), A = Ke(a.laneId);
      if (!I.some((O) => O.id === b) || !S.includes(A))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ke(a.id),
        label: Je(a.label),
        cardId: b,
        laneId: A,
        whenPresent: Je(a.whenPresent, 160),
        whenAbsent: Je(a.whenAbsent, 160)
      };
    }), xt(C.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = ql(t.lines, new Set(I.map((a) => a.id)));
    L.length && (C.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    C.presentationOrder = Er({ lanes: x, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    C.quiz = Ba(t.quiz, S, I.map((a) => a.id));
  }
  if (t.rank !== void 0 && t.rank !== null && (C.rank = ie().readRank(t.rank, S, C.quiz?.tray, !!(n || r || t.experience !== void 0 || x.some((L) => L.station)))), C.quiz?.questions.some((L) => L.lanes.length < 2) && !C.rank && r !== "nest")
    throw new Error("Question " + (C.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (C.truth = ie().readTruth(t.truth, C)), t.tally !== void 0 && t.tally !== null) {
    const L = C.rank && t.tally.as === "rank";
    C.tally = L ? ie().readRankTally(t.tally, I.map((a) => a.id)) : Vi(t.tally, S);
  }
  const R = Pl(t.callout);
  if (R && (C.callout = R), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    C.behaviour = _e().validate(t.behaviour, { ...C, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = wa(t.appearance, ga({ lanes: x, kind: t.kind, nest: t.nest }));
    L && (C.appearance = L);
  }
  if (C.rank?.top !== void 0 && ie().checkRankTop(C), n)
    return C.kind = "release-plan", ba(C), C;
  if (r && o) {
    C.kind = r, o.readBoard(t, C, i);
    const L = o.validate(C);
    if (L) throw new Error(L);
    return C;
  }
  for (const L of x)
    if (pt({ cards: I.filter((a) => !a.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return C;
}
function pt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function Hl(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = $e(e), o = (d) => {
    const c = Ke(d);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Gl(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > Sn) throw new Error("A card weighs from 1 to " + Sn + ".");
  return e;
}
const xs = 65536;
function xc(e) {
  const t = JSON.stringify(ae(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > xs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function Ic(e) {
  if (e.length > xs) throw new Error("This workshop is too large to open from a link.");
  const t = new URLSearchParams(e.slice(1)), n = t.get("model");
  if (!e.startsWith("#") || !n || Array.from(t.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return ae(r);
}
function Pr(e, t, n) {
  const r = pe(e);
  return r ? Ge(r).planMove(e, t, n) : void 0;
}
function co(e, t) {
  if (pe(e)) return e.lanes.filter((r) => Pr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Mn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && Ji(e, t) ? e.lanes.filter((r) => r.id === t.laneId || pt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && pt(e, r.id) < (r.capacity ?? 1 / 0));
}
function wr(e, t, n) {
  const r = e.cards.find((d) => d.id === t), o = Pr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const d = Mn(e, r, n);
    if (!d) throw new Error("Move is unavailable.");
    return d;
  }
  if (!r || !co(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((d) => d === r ? mo({ ...r, laneId: n }) : d) };
  return e.rank?.lane === n ? ie().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? ie().rankRemove(i, t, n) : i;
}
function Ul(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? mo(c) : c) };
  let i = !1;
  try {
    ae(o);
  } catch {
    i = !0;
  }
  const d = pe(e);
  return !i && d && (i = Ge(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in _e().check(e, o)), i ? t : o;
}
function mo(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function St(e, t, n) {
  const r = Nr(e, t, n);
  if (!r || r === e) return r;
  const o = Ul(e, r, t);
  return e.behaviour && "refused" in _e().check(e, o) ? null : o;
}
function Kl(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function Ac(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Yl(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function Sc(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function Cc(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function Oc(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || St(e, t, n) || Ln(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : ut(e, t, n) ?? "That move is not available.";
}
function Is(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Jl(e, t, n, r) {
  return { ...Is(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function Ln(e, t, n, r) {
  const o = e.cards.find((g) => g.id === t);
  if (!o || o.laneId === n || !e.lanes.some((g) => g.id === n) || !Kl(e) || St(e, t, n)) return null;
  const i = ut(e, t, n) ?? "That move is not available.", d = Nr(e, t, n), c = d && d !== e ? d : pe(e) ? { ...e, cards: [...e.cards.filter((g) => g.id !== t), o] } : e, f = Jl(o, i, r);
  try {
    return ae({ ...c, cards: c.cards.map((g) => g.id === t ? { ...mo(g), laneId: n, override: f } : g) });
  } catch {
    return null;
  }
}
function Lc(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const d = r.get(i.id), c = mo(i);
    if (!d) return c;
    const f = d.laneId !== i.laneId, g = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !g) return d.override ? { ...c, override: d.override } : c;
    if (!i.override) return c;
    if (f && !g) {
      const I = Ln(e, i.id, i.laneId, n)?.cards.find((C) => C.id === i.id)?.override;
      return I ? { ...c, override: I } : c;
    }
    const y = e.kind === "launch-plan" || e.kind === "hiring-plan", x = pe(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : y ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!x.length) return c;
    const S = Ye(e, x, { actor: { by: Is(n).by, via: "chat" }, now: n.at }), E = "refused" in S ? void 0 : S.workshop.cards.find((I) => I.id === i.id);
    return E?.override && E.laneId === i.laneId && (E.lag ?? 0) === (i.lag ?? 0) && E.duration === i.duration && (E.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: E.override } : c;
  });
  return { ...t, cards: o };
}
const Ql = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function gr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Ql[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Nr(e, t, n) {
  const r = e.cards.find((d) => d.id === t);
  if (!r || !e.lanes.some((d) => d.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Mn(e, r, n);
  const o = Pr(e, t, n);
  if (o !== void 0) return o;
  const i = yd(e, t, n);
  return i || (n === "prototype" && jt(e) === "customer-interviews" ? null : co(e, r).some((d) => d.id === n) ? wr(e, t, n) : null);
}
function ji(e, t) {
  return e.lanes.filter((n) => St(e, t, n.id) !== null);
}
function ut(e, t, n) {
  const r = Nr(e, t, n);
  if (r !== null) {
    const x = r === e || !e.behaviour ? null : _e().check(e, r);
    return x && "refused" in x ? x.refused.sentence : null;
  }
  const o = e.cards.find((x) => x.id === t), i = e.lanes.find((x) => x.id === n);
  if (!o || !i) return "That move is not available.";
  const d = pe(e), c = d && Ge(d).refusal;
  if (c) return c(e, t, n);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const x = Wt(e, n), S = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, E = Mn(S, o, n);
    return E ? `Needs ${Wt(E, n) - x} points. It already holds ${x} of ${i.capacity} points.` : f;
  }
  const g = e.lanes.find((x) => x.id === o.laneId);
  if (g?.station && !Ji(e, o) && !g.station.next.includes(n)) return `${i.label} can't be reached from ${g.label}.`;
  const y = pt(e, n);
  if (i.capacity !== void 0 && y >= i.capacity && !(g?.station && o.free)) {
    const x = g?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${y} of ${i.capacity} ${x}.`;
  }
  return f;
}
function Ko(e) {
  return !0;
}
function Zl(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !jt(e);
}
function Xl(e) {
  const t = jt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Vl(e) {
  const t = fo(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const ed = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function tn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && ed.test(t) && !n.has(t) ? t : Tn(e, "card");
}
function Pt(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Xl(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Kn(e) ? `This board is at its size limit of ${Kn(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Ls(e, t, n) ? null : ut(Os(e, t, n), tn(e, n.id), t);
  if (pe(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = Ms(e, t, n);
    return typeof c == "string" ? c : qi(e, c);
  }
  if (e.cards.length >= Kn(e)) return `This board is at its size limit of ${Kn(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = pt(e, t);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = Ss(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((g) => g.id));
    if ((e.lines?.length ?? 0) + c.filter((g) => !f.has(g.id)).length > Vt)
      return `A workshop holds up to ${Vt} lines.`;
  }
  return qi(e, { ...e, cards: [...e.cards, { id: tn(e, n.id), label: po(Rr(n) || zt(e)), laneId: t }] });
}
function qi(e, t) {
  if (!e.behaviour) return null;
  const n = _e().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function As(e) {
  try {
    return e && typeof e == "object" ? ks(e) : void 0;
  } catch {
    return;
  }
}
function yr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      so({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? so(t) : void 0;
}
function Ss(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = en(r);
    } catch {
      const i = (c) => {
        const { id: f, parentId: g, childId: y, targetPoint: x } = $e(r);
        return en({ id: f, parentId: g, childId: y, ...c ? { targetPoint: x } : {} });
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
function wo(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Ut(e, t, n) {
  return e && e.map((r) => wo(r, t, n));
}
function Cs(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function xn(e, t, n, r) {
  if (Pt(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Ls(e, t, n, r);
  if (pe(e)) {
    const R = Ms(e, t, n), L = R.cards[R.cards.length - 1], a = r === void 0 ? -1 : e.cards.findIndex((b) => b.id === r && b.laneId === t);
    return a < 0 ? R : { ...R, cards: [...e.cards.slice(0, a), L, ...e.cards.slice(a)] };
  }
  const o = As(n.look), i = Rr(n), d = i || zt(e);
  let c = yr(n.asNote);
  i || (c = { ...c, text: "" }), d.length > 80 && c?.text === void 0 && d.length <= 4e3 && (c = { ...c, text: d });
  const f = tn(e, n.id), g = f !== n.id && typeof n.id == "string" && ho.test(n.id) ? n.id : void 0, y = e.lanes.some((R) => R.station), x = e.weigh && !c?.text ? rl(d) : void 0, S = {
    id: f,
    label: po(x?.weight ? x.label : d),
    laneId: t,
    ...x?.weight ? { points: x.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...g ? { noteId: g } : {},
    ...y ? { free: !0 } : {}
  }, E = r === void 0 ? -1 : e.cards.findIndex((R) => R.id === r && R.laneId === t), I = E < 0 ? [...e.cards, S] : [...e.cards.slice(0, E), S, ...e.cards.slice(E)], C = n.lines === void 0 ? void 0 : Cs(e, Ss(n.lines).map((R) => wo(R, n.id, S.id)));
  return ae({ ...e, cards: I, ...C ? { lines: C } : {} });
}
function Os(e, t, n, r) {
  const { label: o, points: i } = Vl(typeof n.label == "string" ? n.label : ""), d = tn(e, n.id), c = d !== n.id && typeof n.id == "string" && ho.test(n.id) ? n.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, g = r === void 0 ? -1 : e.cards.findIndex((y) => y.id === r && y.laneId === t);
  return { ...e, cards: g < 0 ? [...e.cards, f] : [...e.cards.slice(0, g), f, ...e.cards.slice(g)] };
}
function Ls(e, t, n, r) {
  const o = Os(e, t, n, r), i = tn(e, n.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === t) return ae(o);
  const c = Mn(o, d, t);
  return c ? ae(c) : null;
}
function Ms(e, t, n) {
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
  const d = i.workshop.cards, c = tn(e, n.id), f = c !== n.id && typeof n.id == "string" && ho.test(n.id) ? n.id : void 0, g = As(n.look), y = r ? yr(n.asNote) : { ...yr(n.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: c,
    ...f ? { noteId: f } : {},
    ...g ? { look: g } : {},
    ...y ? { asNote: y } : {}
  };
  const x = Ge(pe(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && x.landNote ? x.landNote(i.workshop, c, n.day) : i.workshop;
}
function Rr(e) {
  return typeof e?.label == "string" ? fo(e.label) : "";
}
function Bi(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === zt(e, t.parentId) || t.label === zt(e)) ? "" : n !== void 0 && n !== "" && po(n) === t.label ? n : kr(e, t);
}
function Ts(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = gr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = pe(e), r = gr(t), o = n ? Ge(n).cardText(e, t) : e.rank ? ie().rankCardText(e, t, t.label) : t.label;
  return r ? o + `
` + r : o;
}
function kr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = pe(e);
  return n ? Ge(n).noteText(e, t) : t.label;
}
function Qn(e, t) {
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
function Di(e, t, n = Es(e, t)) {
  if (Qn(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => wo(i, t, n));
  return ae({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function td(e, t, n = Es(e, t)) {
  const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => wo(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function Es(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? ws(n) : t;
}
function Yo(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function In(e, t) {
  if (e.kind) return nd;
  let n;
  try {
    n = en(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = bs(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= Vt ? `A workshop holds up to ${Vt} lines.` : null;
}
const nd = "Lines join the cards of a lane workshop to notes and to each other.";
function Zn(e, t) {
  return In(e, t) !== null ? null : ae({ ...e, lines: Cs(e, [en(t)]) });
}
function Fi(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? ae({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function $s(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${t}->${n}`;
  for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
  return en({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function od(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function Ps(e, t) {
  return Ns(e, t, !1);
}
function vt(e, t) {
  return Ns(e, t, !0);
}
function Ns(e, t, n) {
  const r = e.lanes.find((I) => I.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = Wt(e, t);
    return r.capacity ? I + (n ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = pe(e);
  if (o) return Ge(o).caption(e, t);
  const i = kd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.rank && ie().rankLaneCaption(e, t, e.behaviour ? _e().laneLimit(e, t) : r.capacity, n);
  if (typeof d == "string") return d;
  const c = Ya(e, t, n);
  if (c !== null) return c;
  const f = e.cards.filter((I) => I.laneId === t).length, g = e.behaviour ? _e().laneLimit(e, t) : r.capacity, y = pt(e, t), x = (I) => I + (I === 1 ? " card" : " cards");
  if (n) {
    const I = Hi(e, t) ? ", weighing " + or(e, t) : "";
    return g !== void 0 && y !== f ? y + " of " + g + " · " + x(f - y) + I : (g !== void 0 ? f + " of " + g : x(f)) + I;
  }
  const S = g !== void 0 && y !== f ? y + " / " + g + " · +" + (f - y) : g !== void 0 ? f + " / " + g : String(f);
  if (!Hi(e, t)) return S;
  const E = (e.weigh.for === t ? "+" : "−") + or(e, t);
  return g !== void 0 ? S + " · " + E : E;
}
const Hi = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function rd(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || pe(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? _e().laneLimit(e, t) : n.capacity;
  return r !== void 0 && pt(e, t) >= r;
}
const We = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, et = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Rs(e, t = We, n = 28, r) {
  const { pitch: o, row: i, top: d } = t, c = !!e.lanes[0].station, f = e.lanes.map((x) => e.cards.filter((S) => S.laneId === x.id).length), g = d + Math.max(1, ...r ?? f) * i + 36, y = e.lanes.map((x, S) => ({
    x: c ? x.station.column * (o + n) : S * o,
    y: c ? x.station.row * g : 0
  }));
  return {
    points: y,
    width: Math.max(...y.map((x) => x.x)) + o,
    height: Math.max(...y.map((x, S) => x.y + d + (c ? Math.max(1, f[S]) : f[S] + 1) * i))
  };
}
function Mc() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function Tn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function _s(e) {
  const t = ae(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function id(e, t) {
  const n = _s(e), r = Tn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), ae(n);
}
function sd(e, t, n) {
  const r = _s(e);
  return r.cards.push({
    id: Tn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), ae(r);
}
function Tc() {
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
function Gi(e, t, n) {
  const r = ae(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((y) => y.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= $r) throw new Error("A map can have up to five stations.");
  const i = Je(n?.label), d = Je(n?.outcome, 160), c = Tn(r, "station");
  let f, g = 1 / 0;
  for (let y = 0; y < lo; y++)
    for (let x = 0; x < lo; x++) {
      if (r.lanes.some((E) => E.station.column === x && E.station.row === y)) continue;
      const S = Math.abs(o.station.column - x) + Math.abs(o.station.row - y);
      S < g && (g = S, f = { column: x, row: y });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...f, next: [], outcome: d, ...n.image === void 0 ? {} : { image: gs(n.image) } } }), r.presentationOrder?.push(c), r;
}
const Ec = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, br = (e) => "caption-" + e, Qt = (e) => "column-" + e, Ui = "rules-board";
function En(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function $c(e, t) {
  const n = En(t);
  return n ? n + ":" + e : e;
}
const le = {
  lane: Zt,
  card: ht,
  image: ao,
  caption: br,
  column: Qt,
  rules: Ui,
  of(e) {
    const t = En(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Zt(r)),
      card: (r) => n(ht(r)),
      image: (r) => n(ao(r)),
      caption: (r) => n(br(r)),
      column: (r) => n(Qt(r)),
      rules: n(Ui)
    };
  }
};
function Ws(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function zs(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function ft(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Ki(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Jo(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, f) => c + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const js = 152, vr = js + 12, ad = 12;
function ld(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function dd(e) {
  const t = e?.laneWidth;
  if (t === void 0) return We.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function qs(e) {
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
function cd(e, t, n, r = _r(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - We.height) : 0;
}
function tt(e, t = {}) {
  const n = ae(e), { row: r, top: o } = We, i = !!n.lanes[0].station, d = i ? We.pitch : dd(t.layout), c = i ? 0 : qs(t.layout), f = _r(n), g = n.lanes.map((R) => n.cards.filter((L) => L.laneId === R.id).length), y = (R) => Math.max(g[R], (Array.isArray(t.rows) ? t.rows[R] : t.rows) ?? 0), x = !!n.lanes[0].station, S = n.lanes.some((R) => R.station?.image), E = ld(t.layout, n.lanes.length), I = (R) => !!t.layout?.lesson && n.quiz?.tray === n.lanes[R].id && y(R) === 0, C = [];
  if (x) {
    const { points: R } = Rs(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((L, a) => C.push({
      laneId: L.id,
      x: R[a].x,
      y: R[a].y + (S ? L.station.row * vr : 0),
      width: d,
      height: o + (L.station.image ? vr : 0) + Math.max(I(a) ? 0 : 1, y(a)) * r,
      column: L.station.column,
      row: L.station.row
    }));
  } else {
    let R = 0;
    for (let L = 0; L < n.lanes.length; L += E) {
      const a = n.lanes.slice(L, L + E), b = a.map((O, $) => L + $).filter((O) => !I(O)), A = b.length ? o + (Math.max(...b.map(y)) + 1) * r + Math.max(0, ...a.map((O) => cd(n, O.id, c, f))) : o + 12;
      a.forEach((O, $) => C.push({ laneId: O.id, x: $ * d, y: R, width: d, height: I(L + $) ? o + 12 : A, column: $, row: L / E })), R += A + ad;
    }
  }
  return { places: C, width: Math.max(...C.map((R) => R.x + R.width)), height: Math.max(...C.map((R) => R.y + R.height)) };
}
function Bs(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? Nt.fontSize) - 1), o = Ps(e, t.laneId), i = (t.width ?? We.pitch) - (We.pitch - We.width), d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: g, counter: y } = el(t.x, t.y, d, i, vi(r), fd(e, n, i));
    return { label: g, value: y };
  }
  const { label: c, counter: f } = os(t.x, t.y, d, i, vi(r), Va(e));
  return { label: c, value: f };
}
const ud = We.top - 6 - 4;
function fd(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? Nt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => tl(d.label, r, o))));
  return i > 1 ? Math.min(ud, Math.ceil(i * r * 1.3 + 10)) : At;
}
const hd = 4;
function pd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: d } = We, c = t.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: g } = tt(e, t), y = t.style ?? {}, x = y.textColor ?? Nt.fontColor, S = y.borderColor ?? Nt.borderColor, E = y.borderWidth ?? Nt.borderWidth, I = y.cornerRadius ?? 0, C = y.fontSize ?? Nt.fontSize, R = y.laneFontSize ?? C + 2, L = y.captionFontSize ?? Math.max(11, C - 1), a = f ? 0 : qs(t.layout), b = _r(e), A = [], O = /* @__PURE__ */ new Map(), $ = Object.fromEntries(Object.entries({
    backgroundColor: y.backgroundColor,
    textColor: y.textColor,
    fontFamily: y.fontFamily,
    borderColor: y.borderColor,
    borderWidth: y.borderWidth,
    cornerRadius: y.cornerRadius
  }).filter(([, P]) => P !== void 0));
  $.backgroundColor && !$.borderColor && ($.borderColor = ts($.backgroundColor) ?? bi.borderColor);
  const D = (P) => {
    const _ = { options: {
      shapeHint: "rectangle",
      vectorPath: ft(P.width, P.height, I),
      foregroundColor: x,
      borderColor: S,
      borderWidth: E,
      ...y.fontFamily ? { fontFamily: y.fontFamily } : {},
      ...P
    }, relationships: { associations: [] } };
    return A.push(_), _;
  };
  if (e.lanes.forEach((P, _) => {
    const J = g[_], ne = c.x + J.x, Y = c.y + J.y, q = P.station?.image, U = f ? n : J.width, Le = f ? r : U - (n - r);
    D({
      id: Qt(P.id),
      text: "",
      name: P.label,
      xPos: ne + 2,
      yPos: Y,
      width: U - 4,
      height: J.height,
      vectorPath: ft(U - 4, J.height, I ? I + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : Ki(et[_ % et.length], 0.6),
      borderColor: f ? "#a8b5aa" : Ki(et[_ % et.length], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const Pe = f ? null : Bs(e, J, y), ze = Pe?.label ?? { x: ne + 8 - c.x, y: Y + 6 - c.y, width: Le, height: 58 }, Me = f && e.truth ? ie().pipelineCaption(e, P.id) : "", X = !!y.lesson && !!Me, V = qo(Me && !X ? P.label + `
` + Me : P.label, R, ze.width - 16, ze.height - 8);
    D({
      id: Zt(P.id),
      text: V.text,
      name: P.label,
      xPos: c.x + ze.x,
      yPos: c.y + ze.y,
      width: ze.width,
      height: ze.height,
      backgroundColor: et[_ % et.length],
      fontSize: V.fontSize
    });
    const nt = f ? X ? Me : "" : Ps(e, P.id), Ie = Math.ceil(L * 1.3 * hd + 12), me = X ? Jo(Me, L, n - 20, Ie - 8) : L, oe = X ? { x: ne + 2 - c.x, y: Y + J.height + 10 - c.y, width: n - 4, height: Ie } : Pe?.value ?? { x: ne + 8 - c.x, y: Y + 68 - c.y, width: Le, height: 22 };
    D({
      id: br(P.id),
      text: nt,
      name: P.label,
      xPos: c.x + oe.x,
      yPos: c.y + oe.y,
      width: oe.width,
      height: oe.height,
      vectorPath: ft(oe.width, oe.height, f ? 0 : Math.round(oe.height / 2)),
      backgroundColor: f ? "transparent" : rd(e, P.id) ? et[_ % et.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: me
    }), q && A.push({ options: {
      id: ao(P.id),
      name: q.alt,
      text: "",
      xPos: ne + 8,
      yPos: Y + d,
      width: r,
      height: js,
      shapeHint: "rectangle",
      image: q.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let je = 0;
    e.cards.filter((ue) => ue.laneId === P.id).forEach((ue, fe) => {
      const Te = Ts(e, ue), Ot = a > i && b.has(ue.id), Ue = f ? r - 20 : Le, Qe = f ? i - 6 : Ot ? a : i, we = je;
      Ot && (je += a - i);
      const Ae = f && !ue.free, qe = !Ae && !ue.look && !y.card && !y.plainCards ? { ...bi, ...$ } : y.card, Be = Ae ? {} : { ...qe, ...ue.look }, qt = Ae ? I : qe?.cornerRadius ?? I, De = Ae || ue.look ? void 0 : qe?.effect;
      O.set(ht(ue.id), qt), D({
        id: ht(ue.id),
        text: Te,
        name: ue.label,
        xPos: ne + (f ? 18 : 8),
        yPos: Y + d + (q ? vr : 0) + fe * o + we,
        width: Ue,
        height: Qe,
        ...qt !== I ? { vectorPath: ft(Ue, Qe, qt) } : {},
        backgroundColor: Ae ? "#ffda75" : Be.backgroundColor ?? y.backgroundColor ?? Nt.backgroundColor,
        ...Be.textColor ? { foregroundColor: Be.textColor } : {},
        ...Be.fontFamily ? { fontFamily: Be.fontFamily } : {},
        ...Be.borderColor ? { borderColor: Be.borderColor } : {},
        ...Be.borderWidth !== void 0 ? { borderWidth: Be.borderWidth } : {},
        ...De ? { filters: { vect: De } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...Ot ? { textInset: { left: 0.025, right: 0.025, top: 18 / Qe, bottom: 12 / Qe } } : {},
        fontSize: Jo(Te, Be.fontSize ?? C, Ue - 16, Qe - 8)
      });
    });
  }), e.appearance) for (const { options: P } of A) {
    const _ = ya(e.appearance, P.id, {
      fill: P.backgroundColor,
      line: P.borderColor,
      lineWidth: P.borderWidth,
      fontSize: P.fontSize,
      height: P.height
    });
    if (_.height !== P.height && (P.vectorPath = ft(P.width, _.height, O.get(P.id) ?? y.card?.cornerRadius ?? I), _.fontSize = Jo(String(P.text ?? ""), _.fontSize ?? C, P.width - 16, _.height - 8)), /^lane-/.test(P.id) && _.fontSize !== P.fontSize && _.fontSize) {
      const J = qo(String(P.name ?? P.text ?? ""), _.fontSize, P.width - 16, P.height - 8);
      _.fontSize = J.fontSize, P.text = J.text;
    }
    Object.assign(
      P,
      { backgroundColor: _.fill, borderColor: _.line, borderWidth: _.lineWidth, fontSize: _.fontSize, height: _.height },
      _.weight && { fontWeight: _.weight },
      _.ink && { foregroundColor: _.ink }
    );
  }
  if (y.lesson) for (const { options: P } of A) {
    const _ = P.id;
    if (/^column-/.test(_) && e.quiz?.tray === _.slice(7) && !e.cards.some((ne) => ne.laneId === e.quiz.tray) && Object.assign(P, { borderStyle: "dashed", backgroundColor: "transparent" }), !/^(lane|caption)-/.test(_)) continue;
    if (f && /^caption-/.test(_)) {
      const ne = di(e.appearance, "lane-" + _.slice(8), { fill: "transparent" });
      String(P.text ?? "").trim() && Object.assign(P, { backgroundColor: "transparent", borderWidth: 0, textYAlign: "top" }, ne.ink && { foregroundColor: ne.ink });
      continue;
    }
    const J = di(e.appearance, _, { fill: P.backgroundColor, line: P.borderColor, lineWidth: P.borderWidth, fontSize: P.fontSize }, String(P.text ?? ""));
    if (f && /^lane-/.test(_)) J.fontSize = P.fontSize;
    else if (/^lane-/.test(_) && J.fontSize && J.fontSize !== P.fontSize) {
      const ne = qo(String(P.name ?? P.text ?? ""), J.fontSize, P.width - 16, P.height - 8);
      J.fontSize = ne.fontSize, P.text = ne.text;
    }
    Object.assign(
      P,
      { backgroundColor: J.fill, borderColor: J.line, borderWidth: J.lineWidth, fontSize: J.fontSize },
      J.weight && { fontWeight: J.weight },
      J.ink && { foregroundColor: J.ink },
      /^lane-/.test(_) && y.headerFontFamily && { fontFamily: y.headerFontFamily }
    );
  }
  for (const { options: P } of A) /^caption-/.test(P.id) && !String(P.text ?? "").trim() && (P.backgroundColor = "transparent");
  const H = new Map(A.map((P) => [P.options.id, P]));
  for (const P of e.lanes)
    P.station && (H.get(Qt(P.id)).relationships.associations = P.station.next.map((_) => ({
      id: P.id + "-to-" + _,
      parentId: Qt(P.id),
      childId: Qt(_),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const P of e.cards)
      for (const _ of P.dependsOn ?? []) {
        const J = ht(_), ne = ht(P.id);
        H.get(J).relationships.associations.push({
          id: `dependency-${_.length}-${_}-${P.id}`,
          parentId: J,
          childId: ne,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Ws(A, En(t.scope)), t.beside) {
    const P = new Set(t.beside), _ = new Set(A.map((Y) => Y.options.id)), J = /* @__PURE__ */ new Map();
    for (const Y of [..._]) {
      if (!P.has(Y)) continue;
      const q = zs(Y, (U) => P.has(U) || _.has(U));
      _.add(q), J.set(Y, q);
    }
    const ne = (Y) => J.get(Y) ?? Y;
    for (const Y of A) {
      Y.options.id = ne(Y.options.id);
      for (const q of Y.relationships.associations)
        q.parentId = ne(q.parentId), q.childId = ne(q.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: A };
}
function Pc(e, t, n = {}) {
  return e.behaviour ? _e().note(e, t, n) : null;
}
function md(e, t) {
  const n = ae(e), r = En(t?.scope);
  if (t?.native) return pd(n, t);
  const { width: o, row: i, height: d, top: c } = We, f = [];
  function g(I, C, R, L, a, b) {
    f.push({ options: {
      id: I,
      text: C,
      name: C,
      xPos: R,
      yPos: L,
      width: o,
      height: a,
      shapeHint: "rectangle",
      backgroundColor: b,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: y } = Rs(n), x = 152, S = x + 12, E = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, C) => {
    const R = y[C].x, L = y[C].y + (E ? (I.station?.row ?? 0) * S : 0), a = I.station?.image, b = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Wt(n, I.id) + " / " + I.capacity + " points" : Wt(n, I.id) + " points") : I.label;
    g(Zt(I.id), b, R, L, c - 12, et[C % et.length]), a && f.push({ options: {
      id: ao(I.id),
      name: a.alt,
      text: "",
      xPos: R,
      yPos: L + c,
      width: o,
      height: x,
      shapeHint: "rectangle",
      image: a.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === I.id).forEach((A, O) => g(ht(A.id), Ts(n, A), R, L + c + (a ? S : 0) + O * i, d, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const C = f.find((R) => R.options.id === Zt(I.id));
    C.relationships.associations = I.station.next.map((R) => ({ id: I.id + "-to-" + R, parentId: C.options.id, childId: Zt(R), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), C.options.text = I.label + `
` + I.station.outcome, C.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(f.map((C) => [C.options.id, C]));
    for (const C of n.cards)
      for (const R of C.dependsOn ?? []) {
        const L = ht(R), a = ht(C.id);
        I.get(L).relationships.associations.push({
          id: `dependency-${R.length}-${R}-${C.id}`,
          parentId: L,
          childId: a,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return Ws(f, r), { options: { name: n.title }, shareId: "", nodes: f };
}
function wd(e, t = {}, n) {
  const r = ae(e), o = t.narrow ? void 0 : t.width;
  if (pe(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: f } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: f };
  }
  const { width: i, height: d } = tt(r, {});
  return { width: Math.max($r * We.pitch, i), height: d };
}
function gd(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const c = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const Nc = {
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
function Rc() {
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
function _c() {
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
function yd(e, t, n) {
  const r = jt(e), o = e.cards.find((d) => d.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const d = e.cards.find((c) => c.laneId === n);
    if (d) {
      if (!co(e, d).some((c) => c.id === "interviews")) return null;
      i = wr(e, d.id, "interviews");
    }
  }
  return co(i, o).some((d) => d.id === n) ? wr(i, t, n) : null;
}
function kd(e, t) {
  if (jt(e) !== "experiment-budget") return null;
  const n = Wr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  bl as CHROME_CHIPS_MAX_SCALE,
  Cn as CHROME_MAX_SCALE,
  bi as DEFAULT_CARD_LOOK,
  Nt as DEFAULT_NOTE_STYLE,
  kl as DRAFT_TAG,
  Za as H,
  At as L,
  hd as LESSON_CAPTION_LINES,
  rc as PLAIN_CARD_FILL,
  Qi as WORKSHOP_BOARD_KINDS,
  Yn as WorkshopReferenceError,
  Zd as a,
  Gi as addWorkshopBranch,
  sd as addWorkshopCard,
  id as addWorkshopLane,
  Md as appearanceChips,
  Ld as appearanceEditsBetween,
  ga as appearanceKeys,
  ya as appearanceLook,
  Xt as appearancePalette,
  Xn as appearanceQuadrants,
  Hd as applyPlacements,
  Ye as applyWorkshopEdits,
  kc as attachWorkshop,
  co as availableLanes,
  Ha as axisAnswerCards,
  bc as axisFraction,
  Qd as b,
  Pc as behaviourNote,
  kt as blend,
  Mi as boardBadgeShapes,
  dr as boardChromeBox,
  vl as boardChromeLabel,
  ds as boardChromeLayout,
  Li as boardChromeShapes,
  gc as boardChromeStyles,
  Lr as boardLegend,
  Ir as boardPalette,
  Nl as businessBoardKinds,
  pe as businessKind,
  _t as c,
  il as canHangPanel,
  ts as cardEdge,
  Wr as channels,
  Wa as checkWorkshopReplacement,
  ye as chromeInk,
  lr as chromeScaleAt,
  Jn as chromeTagScaleAt,
  Vn as contrast,
  Aa as countWord,
  fl as createBoardLayer,
  _c as createBudgetWorkshop,
  Rc as createInterviewWorkshop,
  Mc as createLaneWorkshop,
  Tc as createWorkshopMap,
  It as d,
  Ic as decodeWorkshopFragment,
  uc as describeFocusDarkroom,
  _d as describeWorkshopEdits,
  ic as e,
  xc as encodeWorkshopFragment,
  qo as f,
  Ji as freeOfPaths,
  zd as g,
  Kd as gradeQuiz,
  ec as gradeResponse,
  ce as h,
  Sd as handoffSummary,
  lc as hangGalleryPanel,
  jd as i,
  Nc as industrialWorkshop,
  cc as initialFocusDarkroom,
  xr as interviews,
  La as isPipeline,
  Ma as isRuleEdit,
  er as j,
  Kt as k,
  Va as l,
  et as laneColors,
  Wd as laterQuestionTypes,
  Yt as layerInk,
  Oa as learnModelLoaded,
  sl as learnRuleLimits,
  di as lessonLook,
  Rt as listed,
  Bn as listeningRoom,
  Od as listeningRoomCaption,
  Qo as luminance,
  Ud as m,
  Jd as markQuizResults,
  Sn as maxCardWeight,
  vs as maxWorkshopCards,
  Vt as maxWorkshopLines,
  Ee as mix,
  sc as moonGallery,
  wr as moveWorkshopCard,
  Rd as n,
  Nd as named,
  Tn as nextWorkshopId,
  Ec as nightTransfer,
  dc as normalizeFocusDarkroom,
  Cd as normalizeListeningRoom,
  ac as normalizeMoonGallery,
  xd as normalizeOfflineHandoff,
  tr as o,
  vd as offlineHandoff,
  pi as pipelineLimits,
  yd as planStartupMove,
  Sa as pointing,
  is as printFields,
  Da as quizAnswerRule,
  bt as quizLimits,
  ki as quizMarkLook,
  za as quizQuestionTypes,
  qd as quizResponseTags,
  Yd as quizScoreText,
  Gd as quizStageBoard,
  nl as r,
  Bd as readAnswerQuestions,
  wa as readAppearance,
  Pl as readCallout,
  Fa as readPlacements,
  Ba as readQuiz,
  Fd as readQuizKey,
  Dd as readQuizKeyEntry,
  Vd as readResponse,
  Xd as readResponseKeyEntry,
  hc as readRevealBody,
  Vi as readTally,
  nc as readTallyShow,
  pc as readWriteBody,
  eo as readableOn,
  yc as registerRuleControls,
  Pd as registerRulebook,
  Ed as registerWorkshopRules,
  Wt as releaseLoad,
  Td as releasePlan,
  Jt as renderLayerShapes,
  Ad as resolveHandoff,
  Bl as resolveWorkshopSignals,
  ja as responseQuestionTypes,
  fc as revealAfters,
  xi as revealRule,
  mc as revealRuleSentence,
  Id as reviewHandoff,
  ft as roundedBox,
  _e as rulebook,
  xa as rulebookLoaded,
  N as said,
  jt as startupExperienceKind,
  es as tallyAnswered,
  tc as tallyAses,
  Ya as tallyCaption,
  Ka as tallyCounts,
  Ua as tallyRule,
  oc as tallyRuleSentence,
  Ga as tallyShows,
  Ar as unquoted,
  ae as validateWorkshop,
  yi as w,
  ka as withAppearance,
  oo as workshopBoardKind,
  En as workshopBoardScope,
  kd as workshopBudgetResult,
  St as workshopCandidate,
  Di as workshopCardAsNote,
  Qn as workshopCardAsNoteRefusal,
  po as workshopCardLabelOf,
  td as workshopCardLines,
  ks as workshopCardLookOf,
  kr as workshopCardNoteText,
  Bi as workshopCardNoteWords,
  Ts as workshopCardText,
  rs as workshopCardWeight,
  ji as workshopDestinations,
  Vo as workshopEditKinds,
  Zo as workshopFinder,
  gd as workshopFreeSpot,
  Yl as workshopFreshOverride,
  Oc as workshopHardLimit,
  Ac as workshopHasMarks,
  zi as workshopKeepsLink,
  mr as workshopKeepsPicture,
  Ps as workshopLaneCaption,
  rd as workshopLaneFull,
  Bs as workshopLaneHeader,
  pt as workshopLaneHeld,
  Cc as workshopLaneOverridden,
  tt as workshopLanePlaces,
  vt as workshopLaneSpoken,
  or as workshopLaneWeight,
  We as workshopLayout,
  ol as workshopLean,
  In as workshopLineRefusal,
  Yo as workshopLinesOf,
  nd as workshopLinesSentence,
  zt as workshopNewCardName,
  $s as workshopNewLine,
  le as workshopNodeIds,
  xn as workshopNoteCandidate,
  ws as workshopNoteIdOf,
  Pt as workshopNoteRefusal,
  Ln as workshopOverrideCandidate,
  gr as workshopOverrideLine,
  Jl as workshopOverrideMark,
  Sc as workshopOverrideUndone,
  Rs as workshopPositions,
  Er as workshopPresentationLanes,
  vc as workshopPresentationScenes,
  $a as workshopReferences,
  ut as workshopRefusal,
  Ut as workshopRenamedLines,
  wd as workshopReserve,
  mi as workshopRuleSchema,
  Ge as workshopRules,
  $d as workshopRulesLoaded,
  $c as workshopScopedId,
  Ul as workshopShedMark,
  Lc as workshopStampOverrides,
  zs as workshopStandInId,
  Zl as workshopTakesLines,
  Ko as workshopTakesNotes,
  md as workshopToSlate,
  rl as workshopWeightOf,
  Zn as workshopWithLine,
  od as workshopWithoutCardLines,
  Fi as workshopWithoutLine,
  wc as writeRuleSentence,
  Gn as writeRules,
  Ii as writtenText
};
