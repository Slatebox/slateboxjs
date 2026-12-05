import { N as rr, D as jt } from "./NoteDefaults-BjVBa8YH.mjs";
const Xd = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function Vd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: u } = e, f = (k) => typeof k == "string" && k.trim().length > 0 && k.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(k);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(u) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: u.trim() };
}
function ec(e) {
  return { ...e, stage: "review", choice: null };
}
function tc(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function nc(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const ao = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function oc(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, d = (u) => typeof u == "string" && u.trim().length > 0 && u.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(u);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function rc({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === ao.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === ao.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === ao.leftLabel && n === ao.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const cn = {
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
}, vo = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, Ha = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function Ga(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(Ha))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((d) => !["ink", "paper", "accent"].includes(d));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const d of ["ink", "paper", "accent"]) if (!zn(o[d])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, d] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof d != "string" || !cn[d]) throw new Error("Use a color such as " + Object.keys(cn).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function Ka(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(vo) : []];
}
const zn = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function At(e, t) {
  if (!zn(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Me(e, t, n) {
  if (!zn(e) || !zn(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function kr(e) {
  if (!zn(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function jn(e, t) {
  const [n, r] = [kr(e), kr(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function qn(e, ...t) {
  return t.reduce((n, r) => jn(r, e) > jn(n, e) ? r : n, t[0]);
}
function $o(e) {
  const t = kr(e.paper) < 0.18, n = t ? Me(e.paper, e.ink, 0.06) : Me(e.paper, e.accent, 0.05), r = t ? Me(e.paper, e.ink, 0.15) : Me(e.paper, e.accent, 0.15), o = t ? Me(e.ink, "#ffffff", 0.35) : Me(e.paper, "#ffffff", 0.75), i = (d) => {
    const u = qn(d, e.ink, e.paper);
    return jn(u, d) >= 4.5 ? u : qn(d, "#111111", "#ffffff");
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
function Ua(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, d] = r, u = { ...n };
  if (o.palette) {
    const k = $o(o.palette);
    return i === "column" ? Object.assign(u, { fill: k.column, line: k.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(u, { fill: k.header, ink: k.headerInk, line: k.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(u, { fill: k.counter, ink: k.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(u, { ink: k.title }) : i === "card" && Object.assign(u, { fill: k.card, ink: k.cardInk, line: k.cardLine }), i === "lane" && o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3))), i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
  }
  const f = o.colors?.[d] && cn[o.colors[d]];
  return i === "column" ? (f ? (u.fill = At(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = At(f, -0.25)) : o.fill && (u.fill = At(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = At(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = At(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (u.fill = f), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = At(u.fill, -0.12), u.lineWidth = 2, u.line = At(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = At(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
function Ei(e, t, n, r = "") {
  const o = e?.palette, i = o && /^(lane|caption)-(.+)$/.exec(t);
  if (!i) return n;
  const d = $o(o), [, u, f] = i, k = (w, ...A) => {
    const E = qn(w, ...A);
    return jn(E, w) >= 4.5 ? E : qn(w, "#111111", "#ffffff");
  };
  if (u === "lane")
    return {
      ...n,
      fill: "transparent",
      line: "transparent",
      lineWidth: 0,
      ink: k(d.column, o.ink, o.paper),
      weight: "bold",
      ...n.fontSize && { fontSize: Math.round(n.fontSize * 1.25) }
    };
  if (/^q-|^axis-|^owner-/.test(f) || !r.trim()) return n;
  const b = k(d.column, o.accent, o.ink);
  return { ...n, fill: "transparent", line: b, lineWidth: 1.5, ink: b, weight: "bold" };
}
const Pi = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function Ya(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const A of Object.keys(Pi)) {
    const E = o[A];
    E !== void 0 && (i.push(Pi[A][String(E)]), E === "normal" || E === !1 ? delete r[A] : r[A] = E);
  }
  const d = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, k = JSON.stringify(f ?? {}) !== u, b = { ...e, appearance: f };
  f || delete b.appearance;
  const w = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: b, changed: k, said: k ? "The board now has " + w + "." : "The board already has " + w + "." };
}
function ic(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) n[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function sc(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, u, f, k, b) => ({ id: "look:" + d, label: u, on: f, said: k + ". " + u + " now.", edit: { kind: "set_appearance", ...b } }), i = Object.keys(cn);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((d) => {
      const u = e.lanes.find((b) => b.id === d)?.label ?? vo[d], f = n.colors?.[d], k = i[i.indexOf(f) + 1];
      return u && (e.nest?.layout !== "matrix" || vo[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? cn[f] : "#ffffff",
        sentence: u + ": " + (f ?? "own color"),
        said: u + " in " + (k ?? "its own color") + ". Now " + (f ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: d }, color: k ?? "none" }
      }] : [];
    })
  };
}
function Dt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function Qa(e) {
  const t = new Map(e.cards.map((d) => [d.id, d])), n = new Map(e.lanes.map((d, u) => [d.id, u])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(d) {
    if (!r.has(d.id)) {
      if (o.has(d.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(d.id);
      for (const u of d.dependsOn ?? []) {
        const f = t.get(u);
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
    if (Dt(e, d.id) > (d.capacity ?? 1 / 0)) throw new Error(`Release "${d.label}" exceeds its point budget.`);
  }
}
function Gn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((w, A) => [w.id, A])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), d = /* @__PURE__ */ new Set([t.id]), u = [t];
  for (; u.length; ) {
    const w = u.pop();
    for (const A of e.cards) {
      if (d.has(A.id)) continue;
      const E = r.get(A.laneId);
      (i ? E > o && w.dependsOn?.includes(A.id) : E < o && A.dependsOn?.includes(w.id)) && (d.add(A.id), u.push(A));
    }
  }
  if (e.cards.filter((w) => d.has(w.id)).some((w) => w.allowedLaneIds && !w.allowedLaneIds.includes(n))) return null;
  const k = { ...e, cards: e.cards.map((w) => d.has(w.id) ? { ...w, laneId: n } : w) }, b = e.lanes[o].capacity;
  return b !== void 0 && Dt(k, n) > b ? null : k;
}
const ac = {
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
}, Eo = /* @__PURE__ */ new Map(), Ja = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function lc(e) {
  Eo.set(e.kind, e);
}
function dc(e) {
  return typeof e == "string" && Eo.has(e);
}
function Ft(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? Eo.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Qe(e) {
  const t = Eo.get(e);
  if (!t) throw new Error(`The ${Ja[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let xo = null;
function cc(e) {
  xo = e;
}
function Za() {
  return xo !== null;
}
function qe() {
  if (!xo) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return xo;
}
const _ = (e) => "“" + e.replace(/[“”]/g, '"') + "”", qt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], Ni = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Hr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Gr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), uc = (e) => Hr(Gr(e)), Xa = [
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
], Va = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Xa.indexOf(e.toLowerCase()), el = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function gs(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Hr(o);
    i && n.add(i);
  };
  r(e), r(Gr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const ir = "[^\\p{L}\\p{N}]", Ri = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + Ni(t) + "(?:$|" + ir + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + ir + ")" + Ni(t) + "(?:$|" + ir + ")", "u").test(e)
], _i = ["first", "second", "third", "fourth", "fifth"];
function tl(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + _i.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Hr(Gr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? _i.indexOf(o) : Va(o) - 1;
  return e[i] ?? null;
}
function sr(e, t, n, r, o) {
  const i = gs(t, n);
  if (i.some((u) => el.test(u))) {
    const u = r && e.find((f) => f.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const f = e.find((k) => k.id === u.slice(1));
    if (f) return { item: f, rank: 0 };
  }
  for (const [u, f] of Ri.entries())
    for (const k of i) {
      const b = e.filter((w) => f(w.label.toLowerCase(), k.toLowerCase()));
      if (b.length === 1) return { item: b[0], rank: u };
      if (b.length > 1) return { several: b };
    }
  const d = o ? tl(e, t, n) : null;
  return d ? { item: d, rank: Ri.length } : {};
}
class wo extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function br(e, t, n, r, o = !1) {
  return { find: (f) => {
    const k = sr(e, f, t, r, o);
    if (k.item) return k.item;
    const b = gs(f, t), w = b[b.length - 1];
    if (k.pointing) throw new wo("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (k.several) {
      const E = [...new Set(k.several.map((I) => I.label))];
      throw new wo(E.length === 1 ? k.several.length + " " + n + "s are called " + _(E[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + _(w) + ": " + qt(E.slice(0, 6).map(_)) + ". Use the whole name.", "ambiguous", k.several.map((I) => I.id));
    }
    const A = e.map((E) => E.label);
    throw new wo("There is no " + n + " called " + _(w) + " here." + (A.length && A.length <= 6 ? " The " + n + "s are " + qt(A.map(_)) + "." : A.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((E) => E.id));
  }, attempt: (f) => sr(e, f, t, r, o).item ?? null, rank: (f) => sr(e, f, t, r, o).rank ?? 1 / 0 };
}
let Io = null;
function fc(e) {
  Io = e;
}
const nl = () => Io !== null;
function le() {
  if (!Io) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
  return Io;
}
const Wi = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function ol(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function ys(e, t) {
  return !!t.free || ol(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const ks = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], st = [...ks], tn = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], bs = ks.slice(5);
function Ao(e) {
  if (e.lanes[0]?.station) return "map";
  const t = me(e);
  return t || (e.kind === "release-plan" ? "release-plan" : Ht(e) ?? "lanes");
}
const J = {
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
}, vr = {
  "launch-plan": J.launchLanes,
  pipeline: J.pipelineLanes,
  budget: J.budgetLanes,
  "hiring-plan": J.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, Ae = (e, t) => Object.fromEntries(st.filter((n) => !e.includes(n)).map((n) => [n, t])), Se = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), fe = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), xe = (e) => ({ type: "ref", of: "card", about: e }), ar = (e) => ({ map: e }), pt = Ae(["map"], J.notMap), it = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), xr = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Se(120, "The new name, 1 to 120 characters of plain text.") },
    boards: st,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: fe("The lane or step."), label: Se(80, "The new name, 1 to 80 characters of plain text.") },
    boards: st,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: xe("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: st,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Se(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": J.releaseLanes, "customer-interviews": J.keepsLanes, "experiment-budget": J.keepsLanes, map: J.mapAddLane, ...vr }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: fe("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": J.releaseLanes, "customer-interviews": J.keepsLanes, "experiment-budget": J.keepsLanes, ...vr }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: fe("The lane or step it starts in."),
      label: Se(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: it("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: it("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: it("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...bs],
    refusals: { "release-plan": J.releaseCards, "customer-interviews": J.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: xe("The card or token.") },
    boards: st,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: xe("The card or token."),
      lane: fe("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." },
      index: { type: "integer", min: 0, max: 24, optional: !0, about: "A ranking: the place it takes in the ranked column, 0 first (a card already there is reordered). Left out, it goes last." }
    },
    boards: st,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: xe("The token.") },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: fe("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: st.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": J.launchLanes, budget: J.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: xe("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: tn,
    refusals: { ...ar(J.mapCardLanes), ...Ae([...tn, "map"], J.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: xe("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...Ae(["release-plan", "lanes"], J.notPoints), map: J.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: fe("The column that counts for (Pros).", !0),
      against: fe("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: Ae(["lanes"], J.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: xe("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...Ae(["release-plan"], J.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: xe("The card."),
      lane: fe("The lane."),
      whenPresent: Se(160, "What it says when the card is there."),
      whenAbsent: Se(160, "What it says otherwise."),
      label: Se(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: tn,
    refusals: { ...ar(J.mapOutcome), ...Ae([...tn, "map"], J.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: xe("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: tn,
    refusals: { ...ar(J.mapOutcome), ...Ae([...tn, "map"], J.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: st,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: fe("The lane or step."), before: fe("Present it just before this one.", !0), after: fe("Present it just after this one.", !0) },
    boards: st,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: fe("The step it follows."), label: Se(80, "The new step’s name."), outcome: Se(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: fe("The step it goes in front of."),
      from: fe("Only the path from this step is taken over.", !0),
      label: Se(80, "The new step’s name."),
      outcome: Se(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: fe("Where the path starts."), to: fe("Where it leads.") },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: fe("Where the path starts."), to: fe("Where it leads.") },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: fe("The step."), outcome: Se(160, "What it says.") },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: fe("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: fe("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: fe("The step."), alt: Se(240, "What the picture shows.") },
    boards: ["map"],
    refusals: pt
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: xe("The card the line starts at."), to: xe("The card it points to."), label: Se(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: lo()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: xe("One card."), to: xe("The other card.") },
    boards: ["lanes"],
    refusals: lo()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: xe("The card."),
      note: Se(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: Se(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: lo()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: xe("The card."), note: Se(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: lo()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: xe("The task."),
      duration: it("Its days, 1 to 60.", 60, 1, !0),
      lag: it("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], J.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: xe("The task that waits."), waitsOn: xe("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], J.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: xe("The task that waits."), waitsOn: xe("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], J.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: it("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], J.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: xe("The deal or line item."), amount: it("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: Ae(["pipeline", "budget"], J.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: it("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: Ae(["pipeline"], J.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: fe("The team giving."), to: fe("The team receiving."), amount: it("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: Ae(["budget"], J.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: it("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: Ae(["budget"], J.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: Ae(["lanes", "pipeline"], J.noRules)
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
    refusals: Ae(["lanes", "pipeline"], J.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Se(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: Ae(["lanes", "pipeline"], J.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: fe("The column answer chips start in.", !0),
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
      emphasis: Wt(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: Wt(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: Wt(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: Wt(["normal", "large"], "Header text size."),
      fill: Wt(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: Wt(["normal", "compact"], "Card size."),
      lane: fe("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: Wt([...Object.keys(cn), "none"], "With lane: its color, or none for its own.")
    },
    boards: st,
    refusals: {}
  }
];
function Wt(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function lo() {
  return { ...Ae(["lanes"], J.businessLines), "release-plan": J.lines, "customer-interviews": J.lines, "experiment-budget": J.lines, map: J.lines };
}
const rl = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", zi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, il = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function sl(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: il(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: zi.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...zi.keys
      }, description: e.about };
  }
}
const vs = (e) => "optional" in e && e.optional === !0;
function hc(e) {
  const t = e ? Ao(ce(e)) : void 0;
  return xr.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, d]) => !vs(d)).map(([d]) => d)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, u]) => [d, sl(u, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? J.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const co = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function al(e, t) {
  const n = !!e.lanes[0]?.station, r = br(e.lanes, n ? co.step : co.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = br(e.cards, n ? co.token : co.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((u) => !u.free), d = (u) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(u.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(u.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (u) => d(u) ?? o.find(u),
    attempt: (u) => d(u) ?? o.attempt(u),
    rank: (u) => d(u) ? 0 : o.rank(u)
  } };
}
class G {
  constructor(t, n, r = null, o, i, d) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = d;
  }
}
function So(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function ji(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function se(e, t, n = null, r) {
  try {
    return ce(e);
  } catch (o) {
    throw new G(So(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function ll(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (vs(o)) continue;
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
      case "list":
        if (!Array.isArray(i) || i.length > o.max || !i.every((u) => u && typeof u == "object" && !Array.isArray(u))) return d + "a list of up to " + o.max + " objects.";
        break;
      case "rule":
        if (!i || typeof i != "object" || Array.isArray(i) || typeof i.kind != "string") return d + "an object with a kind.";
        break;
    }
  }
  return null;
}
function dl(e, t, n, r, o) {
  const i = structuredClone(e), d = n === "map", u = n === "release-plan", f = al(i, r), k = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function b(l, x, S, O, $ = null) {
    if (typeof S == "object") {
      const K = l.find((P) => P.id === S.id);
      if (!K) throw new G("That " + O + " is no longer on the workshop.", "gone", $);
      return K;
    }
    const D = l.find((K) => K.id === S);
    if (D) return D;
    try {
      return x.find(S);
    } catch (K) {
      if (!(K instanceof wo)) throw K;
      const P = K.reason === "ambiguous" ? "ambiguous_reference" : K.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new G(K.message, P, $, void 0, K.candidates.length ? K.candidates : void 0);
    }
  }
  const w = (l, x = null) => b(i.lanes, f.lanes, l, "lane", x), A = (l, x = null) => b(i.cards, f.cards, l, "card", x), E = (l) => {
    try {
      return w(l);
    } catch {
      return null;
    }
  }, I = (l, x, S = {}, O = !0) => ({ board: l, said: x, changed: O, ...S }), C = (l) => yt(i, l), N = (l) => d ? "The presentation opens with " + _(l[0].label) + "." : "The presentation now runs " + l.map((x) => _(x.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return qe().edit(i, t, o, {
      lane: (l) => w(l),
      card: (l) => A(l),
      done: (l, x, S) => I(l, x, S),
      refuse: (l, x = {}) => {
        throw new G(l, x.code ?? "refused", x.laneId ?? null, x.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: l, tray: x, ...S } = t;
    if (x === void 0 && !Object.keys(S).length) throw new G("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (x === void 0 || S.questions === void 0)) throw new G("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const $ = { mode: S.mode ?? O?.mode ?? "practice", tray: x === void 0 ? O.tray : w(x).id, questions: S.questions ?? O.questions }, D = se({ ...i, quiz: $ }, n), K = D.quiz.questions.length, P = JSON.stringify(D.quiz) !== JSON.stringify(O ?? null);
    return I(D, "The knowledge check has " + K + (K === 1 ? " question" : " questions") + ", " + (D.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, P);
  }
  if (t.kind === "set_appearance") {
    const { kind: l, lane: x, ...S } = t;
    if (!Object.keys(S).length) throw new G("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (S.color === void 0 != (x === void 0)) throw new G("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (x !== void 0) {
      const D = typeof x == "string" ? x.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", K = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(vo).find(([W, Z]) => (typeof x == "object" ? x.id : D) === W || D === W.slice(2) || D === Z.toLowerCase()) : void 0, P = K ? null : w(x);
      O = K ? { key: K[0], label: K[1] } : { key: P.id, label: P.label };
    }
    const $ = Ya(i, S, O);
    return I($.board, $.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, $.changed);
  }
  if (bs.includes(n)) {
    t.kind === "add_card" && qi(t, n, w(t.lane).id);
    const l = {
      card: (S) => A(S),
      lane: (S) => w(S),
      refuse: (S, O = {}) => {
        throw new G(S, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (S, O = null, $) => se(S, n, O, $),
      done: (S, O, $) => I(S, O, $),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, x = Qe(n).edit(i, t, l);
    if (x) return x;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const l = se(i, n);
      return I(l, "Renamed the " + (d ? "map" : "workshop") + " to " + _(l.title) + ".");
    }
    case "rename_lane": {
      const l = w(t.lane), x = l.label;
      l.label = t.label;
      const S = se(i, n, l.id);
      return I(S, "Renamed " + _(x) + " to " + _(S.lanes.find((O) => O.id === l.id).label) + ".", { laneId: l.id });
    }
    case "rename_card": {
      const l = A(t.card), x = l.label;
      l.label = t.label;
      const S = se(i, n, l.laneId, l.id);
      return I(S, "Renamed " + _(x) + " to " + _(S.cards.find((O) => O.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new G("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new G("A lane can hold from 1 to 24 cards.", "refused");
      let l;
      try {
        l = _d(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (S) {
        throw new G(So(S.message, n), "refused");
      }
      const x = l.lanes[l.lanes.length - 1];
      return I(l, "Added the lane " + _(x.label) + ".", { laneId: x.id });
    }
    case "remove_lane": {
      const l = w(t.lane), x = i.cards.filter((S) => S.laneId === l.id);
      if (d) {
        if (x.length) throw new G(_(x[0].label) + " is at " + _(l.label) + ". Move it to another step first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new G("A map needs at least two steps.", "refused", l.id);
      } else {
        if (x.length) throw new G(_(l.label) + " holds " + x.length + (x.length === 1 ? " card" : " cards") + ". Move or remove " + (x.length === 1 ? "it" : "them") + " first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new G("A workshop needs at least two columns.", "refused", l.id);
      }
      i.lanes = i.lanes.filter((S) => S !== l);
      for (const S of i.lanes) S.station && (S.station.next = S.station.next.filter((O) => O !== l.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((S) => S !== l.id));
      for (const S of i.cards) S.allowedLaneIds && (S.allowedLaneIds = S.allowedLaneIds.filter((O) => O !== l.id));
      return uo(i, (S) => S.laneId === l.id), i.behaviour && (i.behaviour = qe().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && ji(i), I(se(i, n), "Removed the " + k.lane + " " + _(l.label) + ".", { laneId: l.id });
    }
    case "add_card": {
      const l = w(t.lane);
      if (d) {
        if (t.allowedLanes !== void 0) throw new G(J.mapCardLanes, "not_on_this_board", l.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
          const W = Kn(i, "card");
          i.cards.push({ id: W, label: Ro(t.label?.trim() || Ft(i)), laneId: l.id, free: !0 });
          const Z = se(i, n, l.id);
          return I(Z, "Added " + _(Z.cards.find((te) => te.id === W).label) + " to " + _(l.label) + ".", { laneId: l.id, cardId: W });
        }
        let $ = t.label;
        if ($ === void 0) {
          let W = i.cards.length + 1;
          for (; i.cards.some((Z) => Z.label === "Token " + W); ) W++;
          $ = "Token " + W;
        }
        const D = new Set([...i.lanes, ...i.cards].map((W) => W.id));
        let K = 1;
        for (; D.has("token-" + K); ) K++;
        i.cards.push({ id: "token-" + K, label: $, laneId: l.id });
        const P = se(i, n, l.id);
        return I(P, "Added " + _(P.cards[P.cards.length - 1].label) + " at " + _(l.label) + ".", { laneId: l.id, cardId: "token-" + K });
      }
      if (qi(t, n, l.id), i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
      if (l.capacity !== void 0 && C(l.id) >= l.capacity)
        throw new G(_(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
      const x = t.allowedLanes && [...new Set(t.allowedLanes.map(($) => w($).id))];
      let S;
      try {
        S = Wd(i, l.id, { label: t.label?.trim() || Ft(i), ...x && { allowedLaneIds: x } });
      } catch ($) {
        throw new G(So($.message, n), "refused", l.id);
      }
      const O = S.cards[S.cards.length - 1];
      return I(S, "Added " + (O.label ? _(O.label) : "an empty card") + " to " + _(l.label) + ".", { laneId: l.id, cardId: O.id });
    }
    case "remove_card": {
      const l = A(t.card);
      if (d && !l.free && i.cards.filter((x) => !x.free).length === 1) throw new G("A map needs at least one token.", "refused", l.laneId, l.id);
      if (u && i.cards.length === 1) throw new G("A release plan needs at least one feature.", "refused", l.laneId, l.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new G("A launch plan needs at least one task.", "refused", l.laneId, l.id);
      if (i.behaviour?.rules.some((x) => x.kind === "write" && x.card === l.id))
        throw new G(_(l.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", l.laneId, l.id);
      i.cards = i.cards.filter((x) => x !== l);
      for (const x of i.cards)
        x.dependsOn?.includes(l.id) && (x.dependsOn = x.dependsOn.filter((S) => S !== l.id), x.dependsOn.length || delete x.dependsOn);
      return uo(i, (x) => x.cardId === l.id), I(se(Nd(i, l.id), n, l.laneId), "Removed the " + k.card + " " + _(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "move_card": {
      const l = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : E(t.lane), x = A(t.card, l?.id ?? null), S = w(t.lane, x.laneId);
      return t.index !== void 0 && i.rank?.lane === S.id ? le().rankMove(e, x, S, t.index, _, () => L(x, S, t.override === !0), I) : L(x, S, t.override === !0);
    }
    case "advance_card": {
      const l = A(t.card), x = i.lanes.find((O) => O.id === l.laneId), S = x.station.next.map((O) => i.lanes.find(($) => $.id === O)).filter((O) => !!O);
      if (!S.length) throw new G(_(l.label) + " is at " + _(x.label) + ", and no path leads on from there.", "refused", x.id, l.id);
      if (S.length > 1)
        throw new G("From " + _(x.label) + " the path goes to " + S.map((O) => _(O.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + S[0].label + "”.", "refused", x.id, l.id);
      return L(l, S[0]);
    }
    case "set_lane_capacity": {
      const l = w(t.lane), x = i.behaviour && qe().setLimit(i, l.id, t.capacity, o);
      if (typeof x == "string") throw new G(x, "refused", l.id);
      if (x) return I(x, _(l.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: l.id });
      const S = d ? "token" : u ? "point" : "card";
      if (t.capacity === null)
        return delete l.capacity, I(se(i, n, l.id), d ? "Removed the limit at " + _(l.label) + "." : _(l.label) + " now holds any number of " + S + "s.", { laneId: l.id });
      const O = u ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new G((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + S + "s.", "refused", l.id);
      const $ = u ? i.cards.reduce((D, K) => D + (K.laneId === l.id ? K.points ?? 1 : 0), 0) : C(l.id);
      if ($ > t.capacity)
        throw new G(_(l.label) + " already holds " + $ + " " + S + ($ === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", l.id);
      return l.capacity = t.capacity, I(se(i, n, l.id), _(l.label) + " now holds up to " + t.capacity + " " + S + (t.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
    }
    case "set_card_lanes": {
      const l = A(t.card);
      if (t.lanes === null)
        return delete l.allowedLaneIds, I(se(i, n, l.laneId, l.id), _(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
      const x = [...new Set(t.lanes.map((O) => w(O)))], S = i.lanes.find((O) => O.id === l.laneId);
      if (!x.includes(S)) throw new G(_(l.label) + " is in " + _(S.label) + " now. Include " + _(S.label) + ", or move the card first.", "refused", S.id, l.id);
      return l.allowedLaneIds = x.map((O) => O.id), I(se(i, n, l.laneId, l.id), _(l.label) + " can now go only in " + qt(x.map((O) => _(O.label))) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new G("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (ji(i), I(se(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new G("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const l = w(t.for), x = w(t.against);
      if (l === x) throw new G("Weigh two different columns against each other.", "refused", l.id);
      return i.weigh?.for === l.id && i.weigh.against === x.id ? I(i, _(l.label) + " is already weighed against " + _(x.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: x.id }, I(se(i, n, l.id), "Weighing " + _(l.label) + " against " + _(x.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
    }
    case "set_card_points": {
      const l = A(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new G(J.notPoints, "not_on_this_board", l.laneId, l.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > Bn) throw new G("A card weighs from 1 to " + Bn + ".", "refused", l.laneId, l.id);
        const x = Os(l) === t.points && l.points !== void 0;
        return l.points = t.points, I(se(i, n, l.laneId, l.id), _(l.label) + " now weighs " + t.points + ".", { laneId: l.laneId, cardId: l.id }, !x);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new G("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
      return l.points = t.points, I(se(i, n, l.laneId, l.id), _(l.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
    }
    case "set_card_dependencies": {
      const l = A(t.card), x = [...new Set(t.dependsOn.map((O) => A(O)))], S = { laneId: l.laneId, cardId: l.id };
      if (t.mode === "remove") {
        const O = x.filter(($) => l.dependsOn?.includes($.id));
        if (!O.length) throw new G(_(l.label) + " does not depend on " + qt(x.map(($) => _($.label))) + ".", "refused", l.laneId, l.id);
        return l.dependsOn = l.dependsOn.filter(($) => !O.some((D) => D.id === $)), l.dependsOn.length || delete l.dependsOn, I(se(i, n, l.laneId, l.id), _(l.label) + " no longer depends on " + qt(O.map(($) => _($.label))) + ".", S);
      }
      if (!x.length) {
        if (t.mode === "add") throw new G("Name the features " + _(l.label) + " depends on.", "refused", l.laneId, l.id);
        return delete l.dependsOn, I(se(i, n, l.laneId, l.id), _(l.label) + " no longer depends on anything.", S);
      }
      if (x.includes(l)) throw new G("A feature can’t depend on itself.", "refused", l.laneId, l.id);
      return l.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? l.dependsOn ?? [] : [], ...x.map((O) => O.id)])], I(se(i, n, l.laneId, l.id), _(l.label) + " now depends on " + qt(x.map((O) => _(O.label))) + ".", S);
    }
    case "set_outcome": {
      const l = A(t.card), x = w(t.lane), S = i.signals ?? (i.signals = []), O = t.label, $ = O === void 0 ? S.filter((W) => W.cardId === l.id && W.laneId === x.id) : S.filter((W) => W.cardId === l.id && W.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && $.length > 1) throw new G("Two outcomes on this card have that name.", "refused", x.id, l.id);
      if (!$.length && S.length >= 24) throw new G("A workshop can have up to 24 outcomes. Remove one first.", "refused", x.id, l.id);
      let D = 1;
      for (; S.some((W) => W.id === "signal-" + D); ) D++;
      const P = { label: O ?? $[0]?.label ?? (l.label + " in " + x.label).slice(0, 80).trim(), cardId: l.id, laneId: x.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return $.length ? Object.assign($[0], P) : S.push({ id: "signal-" + D, ...P }), I(se(i, n, x.id, l.id), "When " + _(l.label) + " is in " + _(x.label) + " the workshop says " + _(t.whenPresent) + ". Otherwise it says " + _(t.whenAbsent) + ".", { laneId: x.id, cardId: l.id });
    }
    case "remove_outcome": {
      const l = A(t.card), x = (i.signals ?? []).filter((S) => S.cardId === l.id);
      if (t.outcome === void 0) {
        if (!x.length) throw new G(_(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
        uo(i, (S) => S.cardId === l.id);
      } else {
        const S = b(x, br(x, "outcomes?", "outcome"), t.outcome, "outcome", l.laneId);
        uo(i, (O) => O.id === S.id);
      }
      return I(se(i, n, l.laneId, l.id), "Removed the outcome from " + _(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_presentation_order": {
      const l = t.lanes.map((x) => w(x));
      if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new G("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = l.map((x) => x.id), I(se(i, n), N(l));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new G("Say before or after, not both.", "invalid_edit");
      const l = w(t.lane), x = t.before ?? t.after, S = x === void 0 ? void 0 : w(x);
      if (S && S.id === l.id) throw new G("Choose two different scenes.", "refused", l.id);
      const O = Zr(i).filter(($) => $.id !== l.id);
      return O.splice(S ? O.findIndex(($) => $.id === S.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = O.map(($) => $.id), I(se(i, n, l.id), N(O), { laneId: l.id });
    }
    case "add_station": {
      const l = w(t.from);
      let x;
      try {
        x = ps(i, l.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new G(O.message, "refused", l.id);
      }
      const S = x.lanes[x.lanes.length - 1];
      return I(x, "Added a path from " + _(l.label) + " to " + _(S.label) + ".", { laneId: S.id });
    }
    case "insert_station": {
      const l = w(t.before), x = t.from === void 0 ? void 0 : w(t.from), S = x ? [x] : i.lanes.filter((D) => D.station.next.includes(l.id));
      if (x && !x.station.next.includes(l.id))
        throw new G("There is no path from " + _(x.label) + " to " + _(l.label) + ". Try “Add " + t.label + " after " + x.label + "”.", "refused", x.id);
      if (!S.length) throw new G("Nothing leads to " + _(l.label) + " yet. Try “Add " + t.label + " after " + l.label + "”.", "refused", l.id);
      let O;
      try {
        O = ps(i, S[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (D) {
        throw new G(D.message, "refused", l.id);
      }
      const $ = O.lanes[O.lanes.length - 1];
      for (const D of O.lanes)
        S.some((K) => K.id === D.id) && (D.station.next = [...new Set(D.station.next.map((K) => K === l.id ? $.id : K))]);
      return $.station.next = [l.id], I(se(O, n, $.id), "Added " + _($.label) + " before " + _(l.label) + ".", { laneId: $.id });
    }
    case "connect_stations": {
      const l = w(t.from), x = w(t.to);
      if (l.id === x.id) throw new G("Connect two different steps.", "refused", l.id);
      return l.station.next.includes(x.id) ? I(i, _(l.label) + " already leads to " + _(x.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(x.id), I(se(i, n, l.id), "Connected " + _(l.label) + " to " + _(x.label) + ".", { laneId: l.id }));
    }
    case "disconnect_stations": {
      const l = w(t.from), x = w(t.to);
      if (!l.station.next.includes(x.id)) throw new G("There is no path between " + _(l.label) + " and " + _(x.label) + ".", "refused", l.id);
      return l.station.next = l.station.next.filter((S) => S !== x.id), I(se(i, n, l.id), "Removed the path from " + _(l.label) + " to " + _(x.label) + ".", { laneId: l.id });
    }
    case "set_station_outcome": {
      const l = w(t.station);
      return l.station.outcome = t.outcome, I(se(i, n, l.id), "Changed what happens at " + _(l.label) + ".", { laneId: l.id });
    }
    case "set_station_position": {
      const l = w(t.station);
      return Object.assign(l.station, { column: t.column, row: t.row }), I(se(i, n, l.id), "Moved " + _(l.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: l.id });
    }
    case "set_station_image": {
      const l = w(t.station);
      return t.image === null ? (delete l.station.image, I(se(i, n, l.id), "Removed the image at " + _(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: t.image.src, alt: t.image.alt }, I(se(i, n, l.id), "Updated the image at " + _(l.label) + ".", { laneId: l.id }));
    }
    case "set_station_image_alt": {
      const l = w(t.station);
      if (!l.station.image) throw new G("Add a station image before changing its description.", "refused", l.id);
      return l.station.image.alt = t.alt, I(se(i, n, l.id), "Updated the image description at " + _(l.label) + ".", { laneId: l.id });
    }
    case "connect_cards":
    case "connect_note": {
      const l = A(t.card);
      let x = l.id, S, O;
      if (t.kind === "connect_cards") {
        const W = A(t.to, l.laneId);
        if (W.id === l.id) throw new G("A line joins two different cards.", "refused", l.laneId, l.id);
        S = W.id, O = _(W.label);
      } else {
        const W = t.note.trim();
        if (i.cards.some((Z) => Z.id === W) || i.lanes.some((Z) => Z.id === W))
          throw new G("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
        S = W, O = "the note " + W, t.direction === "from_note" && ([x, S] = [S, x]);
      }
      const $ = ta(i, x, S, t.label ? { label: t.label } : {}), D = Wn(i, $);
      if (D) throw new G(D, "refused", l.laneId, l.id);
      const K = bo(i, $), P = x === l.id;
      return I(
        K,
        P ? "Drew a line from " + _(l.label) + " to " + O + "." : "Drew a line from " + O + " to " + _(l.label) + ".",
        { laneId: l.laneId, cardId: l.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const l = A(t.card), x = t.kind === "disconnect_cards" ? A(t.to, l.laneId).id : t.note.trim(), S = t.kind === "disconnect_cards" ? _(i.cards.find((D) => D.id === x).label) : "the note " + x, O = (D) => D.parentId === l.id && D.childId === x || D.parentId === x && D.childId === l.id, $ = i.lines ?? [];
      return $.some(O) ? (i.lines = $.filter((D) => !O(D)), I(se(i, n, l.laneId, l.id), "Took away the line between " + _(l.label) + " and " + S + ".", { laneId: l.laneId, cardId: l.id })) : I(e, _(l.label) + " and " + S + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
    }
  }
  throw new G("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(l, x, S = !1) {
    const O = { laneId: x.id, cardId: l.id };
    if (l.laneId === x.id)
      return I(e, _(l.label) + " is already " + (d ? "at " : "in ") + _(x.label) + ".", O, !1);
    const $ = $t(e, l.id, x.id);
    if (!$) {
      const D = dt(e, l.id, x.id) ?? "That move is not available.", K = Hn(e, l.id, x.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (S && K) return I(se(K, n, x.id, l.id), "Moved " + _(l.label) + " to " + _(x.label) + " anyway. " + D, O);
      const P = new G(D, "refused", x.id, l.id);
      throw K && (P.overridable = !0), P;
    }
    return I(se($, n, x.id, l.id), "Moved " + _(l.label) + " to " + _(x.label) + ".", O);
  }
}
function qi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new G(r === "amount" ? J.notAmounts : J.notTasks, "not_on_this_board", n);
}
function uo(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function et(e, t, n = {}) {
  const r = (w) => ({ refused: { index: 0, kind: null, laneId: null, ...w } });
  let o;
  try {
    o = ce(e);
  } catch (w) {
    return r({ reason: "The workshop cannot be read: " + (w instanceof Error ? w.message : String(w)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], u = [], f = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [w, A] of t.entries()) {
    const E = A?.kind, I = xr.find(($) => $.kind === E);
    if (!A || typeof A != "object" || !I)
      return r({
        index: w,
        kind: typeof E == "string" ? E : null,
        code: "invalid_edit",
        reason: "There is no edit called " + _(String(E)) + ". The edits are " + qt(xr.map(($) => $.kind)) + "."
      });
    const C = ll(A, I);
    if (C) return r({ index: w, kind: I.kind, code: "invalid_edit", reason: C });
    const N = Ao(o);
    if (!I.boards.includes(N))
      return r({ index: w, kind: I.kind, code: "not_on_this_board", reason: I.refusals[N] ?? "This workshop does not take " + I.kind + "." });
    const L = (A.kind === "move_card" || A.kind === "set_task" || A.kind === "nest_card" || A.kind === "place_tile") && A.override !== !0, l = ($, D) => {
      if (!L || $ !== "refused") return { reason: D };
      const K = et(o, [{ ...A, override: !0 }], n);
      return "refused" in K ? { reason: D } : { reason: K.report.overrides?.[0]?.sentence ?? D, overridable: !0 };
    };
    let x;
    try {
      x = dl(o, A, N, n.selection, f);
    } catch ($) {
      if (!($ instanceof G)) throw $;
      const D = $.overridable ? { reason: $.reason, overridable: !0 } : l($.code, $.reason);
      return r({
        index: w,
        kind: I.kind,
        ...D,
        code: $.code,
        laneId: $.laneId,
        ...$.cardId && { cardId: $.cardId },
        ...$.candidates && { candidates: $.candidates },
        ...$.limits && { limits: $.limits }
      });
    }
    const S = o.behaviour && !rl(I.kind) && I.kind !== "set_appearance" ? qe().check(o, x.board) : null;
    if (S && "refused" in S)
      return r({ index: w, kind: I.kind, ...l("refused", S.refused.sentence), code: "refused", laneId: S.refused.laneId, cardId: S.refused.cardId });
    const O = fl(o, x.board);
    if (O) return r({ index: w, kind: I.kind, reason: O, code: "not_on_this_board", laneId: x.laneId ?? null });
    if (A.override === !0)
      for (const $ of x.board.cards)
        $.override && Sd(o, $) && u.push({ index: w, cardId: $.id, laneId: $.laneId, fromLaneId: $.override.from, sentence: $.override.sentence });
    o = x.board, d.push({
      index: w,
      kind: I.kind,
      said: x.said,
      changed: x.changed ?? !0,
      ...x.laneId && { laneId: x.laneId },
      ...x.cardId && { cardId: x.cardId }
    });
  }
  const k = new Map(i.cards.map((w) => [w.id, w.laneId])), b = o.cards.flatMap((w) => {
    const A = k.get(w.id);
    return A === void 0 || A === w.laneId ? [] : [{ cardId: w.id, fromLaneId: A, toLaneId: w.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: b, ...u.length && { overrides: u } } };
}
function cl(e, t) {
  const n = me(e);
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
    const i = Qe(n).fixed?.(e, t);
    if (i) return i;
    const d = e.lanes.find((u) => {
      const f = t.lanes.find((k) => k.id === u.id);
      return u.floor !== f.floor || u.cap !== f.cap || u.capacity !== f.capacity;
    });
    if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? J.launchLanes : n && Qe(n).fixed?.(e, t) || null;
}
const ul = {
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
function fl(e, t) {
  const n = ce(e), r = Ao(n);
  let o;
  try {
    o = ce(t);
  } catch (f) {
    return So(f instanceof Error ? f.message : String(f), r);
  }
  const i = Ao(o), d = (f, k) => f.lanes.length === k.lanes.length && f.lanes.every((b) => k.lanes.some((w) => w.id === b.id)), u = (f, k) => f.lanes.every((b, w) => k.lanes[w]?.id === b.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(n, o) ? J.keepsCards : J.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(n, o)) return J.keepsOrder;
  if (me(n) && i === r && r !== "grid" && !(d(n, o) && u(n, o))) return vr[r];
  if (me(n) && i === r) {
    const f = cl(n, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(n, o)) return J.releaseLanes;
    if (!u(n, o)) return J.releaseOrder;
    if (o.cards.some((f) => !n.cards.some((k) => k.id === f.id))) return J.releaseCards;
  }
  return r !== i ? "This board is a " + ul[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? qe().replacement(n, o) : null;
}
const hl = ["single", "multi", "truefalse", "order", "match", "sort"], pl = ["place", "estimate", "rank", "tree", "slot"], pc = ["connect", "quadrant", "spot", "band", "route"], mc = (e) => hl.includes(e), wc = (e) => pl.includes(e), gc = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], St = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), ml = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, pe = (e) => {
  throw new Error(e);
}, Ir = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : pe(t), on = (e, t) => typeof e == "string" && ml.test(e) ? e : pe(t);
function Bi(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? pe(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? pe("Use plain text without control characters.") : e.trim();
}
const Ar = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && pe(n + " does not take " + r + ".");
};
function wl(e, t, n) {
  const r = Ir(e, "A knowledge check’s questions are an object.");
  Ar(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && pe("A knowledge check is for practice or graded.");
  const o = on(r.tray, "Name the column answer chips start in.");
  t.includes(o) || pe("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > St.questions) && pe("A knowledge check has 1 to " + St.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = r.questions.map((f, k) => {
    const b = Ir(f, "A question is an object.");
    Ar(b, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const w = on(b.qid, "Question IDs are short alphanumeric slugs.");
    d.has(w) && pe("Each question has its own ID."), d.add(w);
    const A = Bi(b.prompt, St.prompt, "Question " + (k + 1));
    (!Array.isArray(b.lanes) || b.lanes.length < 1 || b.lanes.length > St.columns) && pe("Question " + (k + 1) + " has 2 to " + St.columns + " columns to answer in.");
    const E = b.lanes.map((C) => on(C, "Name a question’s columns by their IDs."));
    new Set(E).size !== E.length && pe("Question " + (k + 1) + " names each column once."), E.some((C) => !t.includes(C)) && pe("Question " + (k + 1) + " names a column that is not on the board."), E.includes(o) && pe("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: w, prompt: A, lanes: E, cards: [] };
    return b.labels !== void 0 && ((!Array.isArray(b.labels) || b.labels.length !== E.length) && pe("Question " + (k + 1) + " says what each of its columns says, one each."), I.labels = b.labels.map((C) => Bi(C, St.label, "A choice"))), (!Array.isArray(b.cards) || b.cards.length < 1 || b.cards.length > St.sortCards) && pe("Question " + (k + 1) + " has 1 to " + St.sortCards + " answer chips."), I.cards = b.cards.map((C) => {
      const N = on(C, "Name a question’s answer chips by their IDs.");
      return n.includes(N) || pe("Question " + (k + 1) + " names an answer chip that is not on the board."), i.has(N) && pe("Each answer chip answers one question."), i.add(N), N;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: u };
}
const yc = (e, t) => le().readAnswerQuestions(e, t), kc = (e, t, n) => le().readQuizKeyEntry(e, t, n);
function gl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const bc = (e, t) => le().readQuizKey(e, t);
function yl(e, t) {
  const n = e.quiz ?? pe("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && pe("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = Ir(o, "A placement is an object.");
    Ar(i, ["cardId", "laneId", "index"], "A placement");
    const d = on(i.cardId, "A placement names a chip by its ID."), u = on(i.laneId, "A placement names a column by its ID."), f = n.questions.find((b) => b.cards.includes(d)) ?? pe("That chip is not an answer on this board.");
    r.has(d) && pe("Place each chip once."), r.add(d), u !== n.tray && !f.lanes.includes(u) && pe("That chip answers question " + (n.questions.indexOf(f) + 1) + ": put it in one of its columns.");
    const k = i.index === void 0 ? 0 : i.index;
    return (typeof k != "number" || !Number.isInteger(k) || k < 0 || k > 24) && pe("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: u, index: k };
  });
}
function vc(e, t) {
  const n = yl(e, t), r = new Map(n.map((f) => [f.cardId, f])), o = e.cards.map((f) => r.has(f.id) ? { ...f, laneId: r.get(f.id).laneId } : { ...f }), i = (f, k) => r.has(f.id) ? r.get(f.id).index : 25 + k, d = o.map((f, k) => ({ card: f, i: k, r: i(f, k) })), u = e.lanes.flatMap((f) => d.filter((k) => k.card.laneId === f.id).sort((k, b) => k.r - b.r || k.i - b.i).map((k) => k.card));
  return { ...e, cards: u };
}
function xc(e, t) {
  const n = e.quiz ?? pe("This board is not a knowledge check."), r = n.questions.find((k) => k.qid === t) ?? pe("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((k) => o.has(k.id)).map((k) => {
    const b = r.lanes.indexOf(k.id);
    return b >= 0 && r.labels ? { ...k, label: r.labels[b] } : { ...k };
  }), d = new Set(r.cards), u = gl(e), f = e.behaviour && u ? { ...e.behaviour, rules: e.behaviour.rules.map((k) => k.id === u.id ? { ...k, questions: u.questions.filter((b) => b.qid === t) } : k) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((k) => d.has(k.id)).map((k) => ({ ...k })),
    quiz: { ...n, questions: [{ ...r }] },
    ...f && { behaviour: f }
  };
}
const Ic = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Ac(e, t, n) {
  return le().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Sc(e) {
  return e.score + " of " + e.max;
}
const Co = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Cc(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? Co.right : Co.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
const Oc = (e) => le().answerRuleSentence(e), Lc = (e, t, n) => le().answerRuleCheck(e, t, n);
function kl(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function Mc(e, t, n) {
  return le().readResponseKeyEntry(e, t, n);
}
function Tc(e, t) {
  return le().readResponse(e, t);
}
function $c(e, t, n) {
  return le().gradeResponse(e, t, n);
}
const bl = ["after-answer", "always", "host"], Ec = ["counts", "distribution", "rank", "heat", "edges"];
function Pc(e) {
  if (!bl.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function xs(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return le().readDistribution(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: d, ...u } = n;
    return xs(u, t);
  }
  const r = Object.keys(n).find((d) => d !== "counts" && d !== "viewer");
  if (r) throw new Error("A tally does not take " + r + ".");
  if (n.viewer !== void 0 && n.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  const o = n.viewer === "host" ? { viewer: "host" } : {};
  if (n.counts === void 0) return o;
  if (!n.counts || typeof n.counts != "object" || Array.isArray(n.counts)) throw new Error("A tally counts by column.");
  const i = {};
  for (const [d, u] of Object.entries(n.counts)) {
    if (!t.includes(d)) throw new Error("A tally counts a column that is not on the board.");
    if (typeof u != "number" || !Number.isInteger(u) || u < 0 || u > 1e9) throw new Error("A tally counts whole numbers.");
    i[d] = u;
  }
  return { ...o, counts: i };
}
const Nc = (e) => le().tallyRuleSentence(e);
function vl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function Is(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function xl(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Il(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((w) => w.kind === "write" && w.on).map((w) => w.card) ?? []), o = e.cards.filter((w) => w.laneId === t);
  if (r.size && o.length && o.every((w) => r.has(w.id))) return n ? "Your answer" : "";
  const i = vl(e);
  if (!i || t === e.quiz?.tray) return null;
  const d = e.tally?.viewer === "host";
  if (i.show === "host" && !d) return null;
  if (i.show === "after-answer" && !d && !Is(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: u, total: f } = xl(e), k = u[t] ?? 0, b = f ? Math.round(100 * k / f) : 0;
  return n ? b + " percent, " + k + " of " + f : b + "% · " + k;
}
const Al = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), Sr = (e) => {
  const [t, n, r] = e.map(Al);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Sl = (e, t) => {
  const [n, r] = [Sr(e), Sr(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function As(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; Sr(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Sl(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const Di = Object.freeze({
  backgroundColor: rr.sticky.style.backgroundColor,
  textColor: rr.sticky.style.foregroundColor,
  borderColor: As(rr.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Rc = "#fffdf6", Cl = 48, Bt = 44, Lt = 4, Mt = 40, Kr = 22, Ss = 84, Fi = (e) => Math.min(Bt, Math.max(Kr, Math.ceil(e * 1.45) + 14)), Ur = 98, Ol = 88, Ll = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function Cs(e, t, n, r = 228, o = Kr, i = !0) {
  if (!i) {
    const b = Math.min(r, n), w = t + Ur - Lt - o, A = { x: e + 8, y: t + 6, width: r, height: Math.max(Mt, w - Lt - (t + 6)) }, E = { x: e + 8 + Math.round((r - b) / 2), y: w, width: b, height: o };
    return { label: A, counter: E, strip: { x: e + 8, y: A.y + Mt + Lt, width: r, height: Bt } };
  }
  const d = { x: e + 8, y: t + 6, width: r - Cl, height: Mt }, u = d.y + d.height + Lt, f = Math.min(Ss, n), k = { x: e + 8 + r - Bt - Lt - f, y: u + (Bt - o) / 2, width: f, height: o };
  return { label: d, counter: k, strip: { x: e + 8, y: u, width: r, height: Bt } };
}
function Ml(e, t, n, r = 228, o = Kr, i = Mt) {
  const d = Math.min(Ss, n), u = Math.max(Mt, Math.min(i, Ur - 6 - Lt)), f = { x: e + 8, y: t + 6, width: r - d - Lt, height: u }, k = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((Mt - o) / 2)), width: d, height: o };
  return { label: f, counter: k, strip: { x: e + 8, y: f.y + Mt + Lt, width: r, height: Bt } };
}
function Tl(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function lr(e, t, n, r) {
  for (let k = t; k > 11; k--) {
    const b = Math.max(1, Math.floor(n / (k * 0.55)));
    if (e.split(`
`).reduce((A, E) => A + Math.max(1, Math.ceil(E.length / b)), 0) * k * 1.3 <= r) return { text: e, fontSize: k };
  }
  const o = Math.min(t, 11), d = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, d - 1)), f = u.lastIndexOf(" ");
  return { text: (f > d / 2 ? u.slice(0, f) : u).trimEnd() + "…", fontSize: o };
}
function _c(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function $l(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), u = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...u && { caption: r(u) } };
  }) };
}
const Bn = 5, Os = (e) => e.points ?? 1;
function Cr(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? Os(r) : 0), 0);
}
function El(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (f) => ({ laneId: f, label: e.lanes.find((k) => k.id === f)?.label ?? f, weight: Cr(e, f) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: u };
}
function Pl(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= Bn ? { label: n[1].trim(), weight: r } : { label: t };
}
const Wc = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function zc(e) {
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
    let u = i.after;
    for (; u !== null; ) {
      if (d.has(u) || !r.has(u) || o.includes(i.id) && !o.includes(u)) return null;
      d.add(u), u = r.get(u).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: n, hung: o };
}
function Nl(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function jc(e, t) {
  return Nl(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const Ls = ["firstPrint", "secondPrint", "thirdPrint"], Ms = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function qc(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...Ms, route: t.route };
  for (const r of Ls) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function Bc(e = new URLSearchParams()) {
  const t = { ...Ms };
  for (const r of Ls) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function Dc(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const Fc = ["answer", "arrive", "all-placed", "host"], Rl = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), Hc = (e) => le().readRevealBody(e), Gc = (e, t) => le().readWriteBody(e, t), Kc = (e) => le().revealRuleSentence(e), Uc = (e, t) => le().writeRuleSentence(e, t);
function Hi(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function fo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function Gi(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, Rl.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function _l(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = jl(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), zl(t), t;
}
function Wl(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function zl(e) {
  return e && Wl(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function dr(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function En(e) {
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
function jl(e) {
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
function Pn() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const rn = {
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
}, ql = "var(--slatebox-board-font, system-ui, sans-serif)", Or = "http://www.w3.org/2000/svg", Ki = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function mt(e, t, n) {
  const r = document.createElementNS(Or, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Ki(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Ki(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function cr(e, t, n) {
  n && (t.setAttribute("data-board-anim", n.kind), nl() && le().animateOnce(e, t, n));
}
function sn(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const u = [];
  for (const f of t)
    if (f.t === "line") {
      const k = mt("line", {
        x1: f.x1,
        y1: f.y1,
        x2: f.x2,
        y2: f.y2,
        "stroke-width": f.width ?? 1,
        ...f.dash ? { "stroke-dasharray": f.dash } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { stroke: f.color });
      e.appendChild(k), cr(e, k, f.anim);
    } else if (f.t === "rect") {
      const k = mt("rect", {
        x: f.x,
        y: f.y,
        width: Math.max(0, f.w),
        height: Math.max(0, f.h),
        rx: f.rx ?? 0,
        ...f.opacity !== void 0 ? { opacity: f.opacity } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { fill: f.color });
      e.appendChild(k), cr(e, k, f.anim);
    } else if (f.t === "text") {
      const k = mt("text", {
        x: f.x,
        y: f.y,
        "font-size": f.size ?? 13,
        "text-anchor": f.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...f.bold ? { "font-weight": 600 } : {},
        ...f.role ? { "data-board-layer": f.role } : {},
        ...f.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: f.color, ...f.halo ? { stroke: f.halo } : {} });
      k.style.setProperty("font-family", f.font ?? ql), f.lines && f.lines.length > 1 ? f.lines.forEach((b, w) => {
        const A = mt("tspan", { x: f.x, dy: w ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        A.textContent = w < f.lines.length - 1 ? b + " " : b, k.appendChild(A);
      }) : k.textContent = f.text, e.appendChild(k);
    } else {
      if (f.unlink && n) {
        const { cardId: b, waitsOn: w, label: A } = f.unlink, E = w + ">" + b, I = r?.armed === E, C = mt("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": E,
          "aria-label": I ? A + ". " + (f.unlink.armed ?? "Tap again to remove it") + "." : A,
          role: "button",
          tabindex: 0,
          ...I ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: I ? rn.refuse : "transparent" });
        let N = !1;
        C.addEventListener("pointerdown", (L) => {
          L.stopPropagation(), N = L.pointerType === "touch" || L.pointerType === "pen";
        }), C.addEventListener("click", (L) => {
          if (L.stopPropagation(), N && r && r.armed !== E) {
            r.arm(E);
            return;
          }
          r?.arm(null), n(b, w);
        }), C.addEventListener("keydown", (L) => {
          L.key !== "Enter" && L.key !== " " || (L.preventDefault(), L.stopPropagation(), n(b, w));
        }), C.addEventListener("focus", () => {
          C.style.setProperty("stroke", rn.accept), C.setAttribute("opacity", "0.35");
        }), C.addEventListener("blur", () => {
          I || (C.style.setProperty("stroke", "transparent"), C.removeAttribute("opacity"));
        }), e.appendChild(C), u.push(C);
      } else if (f.pick && o) {
        const { key: b, label: w } = f.pick, A = mt("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": b,
          "data-board-pick": "",
          "aria-label": w,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        A.addEventListener("pointerdown", (E) => E.stopPropagation()), A.addEventListener("click", (E) => {
          E.stopPropagation(), o(b);
        }), A.addEventListener("keydown", (E) => {
          E.key !== "Enter" && E.key !== " " || (E.preventDefault(), E.stopPropagation(), o(b));
        }), A.addEventListener("focus", () => {
          A.style.setProperty("stroke", rn.accept), A.setAttribute("opacity", "0.35");
        }), A.addEventListener("blur", () => {
          A.style.setProperty("stroke", "transparent"), A.removeAttribute("opacity");
        }), e.appendChild(A), u.push(A);
      }
      const k = mt(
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
      if (e.appendChild(k), cr(e, k, f.anim), f.arrow) {
        const { x: b, y: w, angle: A } = f.arrow;
        e.appendChild(mt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${b} ${w}) rotate(${A})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const b = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, w = mt("text", {
          x: b.x,
          y: b.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: rn.refuse });
        w.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(w);
      }
    }
  d && u.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Ui(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function Bl(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(Or, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(Or, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && Ui(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let f = null, k;
  const b = {
    armed: null,
    arm(A) {
      clearTimeout(k), b.armed = A, A && (k = setTimeout(() => b.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && w.draw(...f);
    }
  }, w = {
    draw(A, E, I) {
      if (d || !r) return;
      f = [A, E, I];
      const { origin: C } = I, N = t(E ?? A, I, A), L = (S) => S.t === "text" && (S.role === "clamp" || S.role === "refusal") || S.t === "rect" && !!S.role?.startsWith("grip-");
      for (const S of [o, i])
        S.setAttribute("transform", `translate(${C.x} ${C.y})`), S.toggleAttribute("data-workshop-focused", !!I.boardFocused);
      sn(o, N.filter((S) => !L(S)), I.onUnlink, b, I.onPick), sn(i, N.filter(L));
      const l = I.above && I.above.parentNode === r ? I.above : null, x = l ? l.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, x === o ? o.nextSibling : x), i.firstChild && (i.parentNode !== r || Ui(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, u?.disconnect(), clearTimeout(k), o.remove(), i.remove();
    }
  };
  return w;
}
const Dl = "http://www.w3.org/2000/svg";
function Fl(e) {
  if (!e) return { open: "#1f7a5c", refuse: "#c2410c", dim: "#6b6a64", halo: "#ffffff" };
  const t = $o(e), n = (r, ...o) => o.find((i) => /^#[0-9a-f]{6}$/i.test(i) && jn(i, t.column) >= r) ?? qn(t.column, "#111111", "#ffffff");
  return { open: n(3, e.accent, "#6fd0a4", "#1f7a5c"), refuse: n(4.5, "#ff9a62", "#b93c0b"), dim: Me(t.column, n(3, e.ink, e.paper), 0.35), halo: t.column };
}
function Xe(e, t) {
  const n = document.createElementNS(Dl, e);
  for (const [r, o] of Object.entries(t)) n.setAttribute(r, String(o));
  return n;
}
const ur = (e, t, n, r, o) => {
  const i = Math.max(0, Math.min(o, n / 2, r / 2));
  return `M ${e + i} ${t} H ${e + n - i} Q ${e + n} ${t} ${e + n} ${t + i} V ${t + r - i} Q ${e + n} ${t + r} ${e + n - i} ${t + r} H ${e + i} Q ${e} ${t + r} ${e} ${t + r - i} V ${t + i} Q ${e} ${t} ${e + i} ${t} Z`;
};
function Yi(e, t, n) {
  const r = [], o = e.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  let i = "", d = 0;
  for (const u of o) {
    if (/[A-Za-z]/.test(u)) {
      i = u, d = 0, r.push(u);
      continue;
    }
    const f = Number(u), k = i === "H" ? t : i === "V" ? n : d % 2 === 0 ? t : n;
    r.push(String(Math.round((f + k) * 100) / 100)), d++;
  }
  return r.join(" ");
}
function Hl(e) {
  const t = e?.canvas?.node, n = Xe("g", { "data-drop-cues": "", "pointer-events": "none", "data-export-never": "" }), r = Xe("g", { "data-drop-cues-top": "", "pointer-events": "none", "data-export-never": "" });
  let o = !1;
  const i = () => {
    for (; n.firstChild; ) n.removeChild(n.firstChild);
    for (; r.firstChild; ) r.removeChild(r.firstChild);
    n.remove(), r.remove();
  };
  return {
    clear: i,
    draw(d) {
      if (o || !t || (i(), !d.targets.length && !d.ghost)) return;
      const u = Fl(d.palette), f = Math.max(1, d.scale ?? 1);
      for (const w of [n, r]) w.setAttribute("transform", `translate(${d.origin.x} ${d.origin.y})`);
      for (const w of d.targets) {
        const A = d.over === w.name, E = w.ring ? 5 * f : 0, I = { x: w.x - E, y: w.y - E, w: w.width + E * 2, h: w.height + E * 2 }, C = Xe("path", {
          d: ur(I.x, I.y, I.w, I.h, w.ring ? 12 : 10),
          "data-cue-target": w.name,
          "data-cue": w.open ? A ? "over" : "open" : "refused",
          ...w.reason && { "data-cue-reason": w.reason },
          fill: w.ring ? "none" : w.open ? u.open : u.dim,
          "fill-opacity": w.open ? A ? 0.18 : 0.1 : 0.28,
          stroke: w.open ? u.open : u.refuse,
          "stroke-width": (w.open ? A ? 3 : 2 : 1.5) * f,
          "stroke-opacity": w.open ? A ? 0.95 : 0.75 : 0.6,
          ...!w.open && { "stroke-dasharray": `${6 * f} ${5 * f}` }
        });
        if (n.appendChild(C), w.line && w.open && n.appendChild(Xe("line", {
          x1: w.line.x1,
          y1: w.line.y,
          x2: w.line.x2,
          y2: w.line.y,
          stroke: u.open,
          "stroke-width": (A ? 14 : 10) * f,
          "stroke-opacity": A ? 0.35 : 0.22,
          "stroke-linecap": "round",
          "data-cue-line": w.name
        })), !w.open) {
          const N = I.x + I.w - 12 * f, L = I.y + 12 * f, l = Xe("g", { "data-cue-mark": w.name });
          l.appendChild(Xe("circle", { cx: N, cy: L, r: 7 * f, fill: u.halo, stroke: u.refuse, "stroke-width": 1.75 * f })), l.appendChild(Xe("line", { x1: N - 4.5 * f, y1: L + 4.5 * f, x2: N + 4.5 * f, y2: L - 4.5 * f, stroke: u.refuse, "stroke-width": 1.75 * f, "stroke-linecap": "round" })), r.appendChild(l);
        }
        !w.open && A && w.reason && b(w.reason, I.x + I.w / 2, I.y - 8 * f);
      }
      if (d.picked) {
        const w = d.picked, A = 5 * f;
        n.appendChild(Xe("path", w.path ? { d: Yi(w.path, w.x, w.y), fill: "none", stroke: u.open, "stroke-width": A * 2 + 3 * f, "stroke-linejoin": "round", "stroke-opacity": 0.95, "data-cue-picked": "" } : { d: ur(w.x - A, w.y - A, w.width + A * 2, w.height + A * 2, 12 * f), fill: "none", stroke: u.open, "stroke-width": 3 * f, "stroke-opacity": 0.95, "data-cue-picked": "" }));
      }
      if (d.refusal && b(d.refusal.text, d.refusal.x, d.refusal.y), d.ghost) {
        const w = d.ghost;
        if (n.appendChild(Xe("path", {
          d: w.path ? Yi(w.path, w.x, w.y) : ur(w.x, w.y, w.width, w.height, 10),
          fill: u.open,
          "fill-opacity": 0.12,
          stroke: u.open,
          "stroke-width": 2 * f,
          "stroke-dasharray": `${7 * f} ${5 * f}`,
          "data-cue-ghost": ""
        })), w.text) {
          const A = Xe("text", {
            x: w.x + w.width / 2,
            y: w.y - 8 * f,
            "text-anchor": "middle",
            "font-size": 18 * f,
            "font-weight": 600,
            fill: u.open,
            stroke: u.halo,
            "stroke-width": 4 * f,
            "paint-order": "stroke",
            "stroke-linejoin": "round",
            "font-family": "var(--slatebox-board-font, system-ui, sans-serif)",
            "data-cue-ghost-text": ""
          });
          A.textContent = w.text, r.appendChild(A);
        }
      }
      const k = d.above && d.above.parentNode === t ? d.above : null;
      n.firstChild && t.insertBefore(n, k ? k.nextSibling : t.firstChild), r.firstChild && t.appendChild(r);
      function b(w, A, E) {
        const I = Xe("text", {
          x: A,
          y: E,
          "text-anchor": "middle",
          "font-size": 16 * f,
          "font-weight": 600,
          fill: u.refuse,
          stroke: u.halo,
          "stroke-width": 4 * f,
          "paint-order": "stroke",
          "stroke-linejoin": "round",
          "font-family": "var(--slatebox-board-font, system-ui, sans-serif)",
          "data-cue-said": ""
        });
        I.textContent = w, r.appendChild(I);
      }
    },
    destroy() {
      o = !0, i();
    }
  };
}
const be = {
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
}, ho = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, Gl = (e) => e.replace(/\.$/, ""), Kl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Yr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return Ul(e);
  const t = [], n = El(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, u = (f) => t.push(d ? { ...f, warn: d } : f);
    if (i.kind === "bin" && i.lane) u({ icon: "bin", text: ho(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) u({ icon: "gate", text: ho(e, i.into) + " needs " + (i.needs ?? []).map((f) => Kl[f] ?? f).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, k) => [r[k], f]) });
      else {
        const f = i.from, k = i.to.filter((b) => Math.abs(r.indexOf(b) - r.indexOf(f)) === 1).map((b) => [f, b]);
        u({ icon: "oneway", text: ho(e, f) + " → " + i.to.map((b) => ho(e, b)).join(" or ") + " only", seams: k });
      }
  }
  return t;
}
function Ul(e) {
  if (!Za()) return [];
  let t;
  try {
    t = qe().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = Gl(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: d, text: Yl(o), ...i && { warn: i } });
  }
  return n;
}
function Yl(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const Tt = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function Ts(e, t, n, r, o = 12) {
  const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (k, b, w) => `A${+b * i} ${+w * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (k, b, w) => `${+(t + +b * i).toFixed(1)},${+(n + +w * i).toFixed(1)}`), u = (f, k = 1.6) => ({ t: "path", d: d(f), color: r, width: k * i });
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
const Qr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function an(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + Tt(e.text, 13 * t, n) + 10 * t);
}
function Nn(e, t, n, r, o = {}) {
  const i = 24 * r, d = 10 * r, u = n.icon ? 17 * r : 0, f = o.width ?? an(n, r, o.bold), k = o.ink ?? be.chipInk, b = [{
    t: "path",
    d: Qr(e, t, f, i, i / 2),
    color: n.warn ? be.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? be.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && b.push(...Ts(n.icon, e + d, t + 6 * r, k, 12 * r));
  const w = o.width !== void 0 && !n.icon;
  return b.push({
    t: "text",
    x: w ? e + f / 2 : e + d + u,
    y: t + 16.5 * r,
    text: n.text,
    color: k,
    size: 13 * r,
    role: o.role ?? "legend",
    ...w && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), b;
}
const Ql = (e, t) => Math.round(24 * t + Tt(e.toUpperCase(), 13 * t, !0) * 1.22);
function Qi(e, t, n, r, o = $s) {
  return [
    { t: "path", d: Qr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...Ts(e, t - 6, n - 6, o.badgeInk)
  ];
}
const $s = {
  title: be.title,
  chip: be.chip,
  chipInk: be.chipInk,
  kicker: be.focus,
  kickerInk: be.focusInk,
  badge: be.badge,
  badgeInk: be.badgeInk,
  badgeLine: be.badgeLine
};
function Lr(e) {
  const t = e.appearance?.palette;
  if (!t) return $s;
  const n = $o(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Ji = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function Jl(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), d = [];
  let u = "";
  for (const b of i) {
    const w = u ? u + " " + b : b;
    u && Tt(w, t, o) > n ? (d.push(u), u = b) : u = w;
  }
  if (u && d.push(u), d.length <= r) return d;
  const f = d.slice(0, r);
  let k = f[r - 1];
  for (; k.length > 1 && Tt(k + "…", t, o) > n; ) k = k.replace(/\s*\S+$/, "") || k.slice(0, -1);
  return f[r - 1] = k.replace(/[\s,.;:–-]+$/, "") + "…", f;
}
const Zl = "Preview · not added yet", Mr = 24, Dn = 6, Xl = 2.5, go = (e) => Math.round(Math.min(Dn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, yo = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Es(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Dn, Math.max(1, n.scale ?? 1)), d = i > Xl || n.lesson ? [] : Yr(e), u = n.lesson ? Mr : 18, f = u * i, k = (n.lesson ? Mr + 12 : 30) * i, b = (U, Ce) => {
    const oe = (n.narrow && Ce <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (Tt(U, u * Ce, !0) <= oe) return U;
    const de = Math.max(3, Math.floor(oe / (u * Ce * 0.58)) - 1);
    return U.slice(0, de).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, w = e.callout, A = !w || !!w.text, E = Math.min(i, 1.6), I = 26 * E, C = Math.round(I * 1.24), N = 1.15 * E, L = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, l = w ? Jl(w.text ?? e.title, I, L, 4) : [], x = b(e.title, i), S = t.width, O = [], $ = [A ? 2 + Tt(b(e.title, 1), u, !0) + 14 : 2];
  n.narrow && d.length && ($[0] = 1 / 0, $.push(2));
  for (const U of d) {
    const Ce = an(U, 1);
    let oe = $.findIndex((de) => de + Ce <= S);
    oe < 0 && ($.push(2), oe = $.length - 1), O.push({ x: $[oe], row: oe, item: U, width: Ce }), $[oe] += Ce + 6;
  }
  const D = r + t.width, K = O.flatMap((U) => {
    const Ce = r + Math.round(U.x * i);
    let oe = U.item, de = an(oe, i);
    if (Ce + de > D) {
      let he = oe.text;
      const ct = (Oe) => Ce + an({ ...oe, text: Oe + "…" }, i) <= D;
      for (; he.length > 1 && !ct(he); ) he = he.replace(/\s*\S+$/, "") === he ? he.slice(0, -1) : he.replace(/\s*\S+$/, "") || he.slice(0, -1);
      if (!ct(he)) return [];
      oe = { ...oe, text: he.replace(/[\s,.;:–-]+$/, "") + "…" }, de = an(oe, i);
    }
    return [{ x: Ce, row: U.row, item: oe, width: de }];
  }), P = !A && !O.length ? 0 : Math.max(1, ...O.map((U) => U.row + 1)), W = o - 14 * i - P * k, Z = 24 * N, te = w ? W - (P ? 6 * i : 0) - l.length * C - 10 * E - Z : W, Y = w ? Ql(w.kicker, N) : 0, q = w ? r + 2 + Math.max(Y, ...l.map((U) => Tt(U, I, !0))) : r, H = !!(n.focused || n.draft), Te = n.narrow ? 8 : 16, $e = H ? { x: r - Te, y: te - 18 * i, width: t.width + 2 * Te, height: o + t.height + Te - (te - 18 * i) } : null, Re = Math.max(i, n.tagScale ?? i), Ee = $e ? $e.y - 12 * Re : te, F = Math.max(A ? r + 2 + Tt(x, f, !0) : r, q);
  return {
    k: i,
    tagK: Re,
    legend: d,
    placed: K,
    rows: P,
    title: x,
    titleShown: A,
    titleY: W,
    titleSize: f,
    titleRight: F,
    rowH: k,
    frame: $e,
    top: Ee,
    callout: w ? { kicker: w.kicker, y: te, kickerK: N, kickerH: Z, kickerWidth: Y, prompt: l, promptSize: I, promptLead: C, promptScale: E } : null
  };
}
function Tr(e, t, n = {}) {
  const r = Es(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((b) => b.x + b.width)), d = o ? o.x : 0, u = r.top, f = Math.max(o ? o.x + o.width : t.width, i), k = o ? o.y + o.height : t.height;
  return { x: d, y: u, width: f - d, height: k - u };
}
function Zi(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleShown: u, titleY: f, titleSize: k, rowH: b, frame: w, callout: A } = Es(e, t, n), E = !!n.lesson, I = t.x ?? 0, C = Lr(e), N = [];
  if (w) {
    const L = Qr(w.x, w.y, w.width, w.height, 18);
    n.focused && N.push({ t: "path", d: L, color: be.focus, width: 12, strokeOpacity: 0.1, fill: be.focusTint, role: "focus-glow" }), N.push({
      t: "path",
      d: L,
      color: n.focused ? be.focus : be.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (A) {
    N.push(...Nn(I + 2, A.y, { text: A.kicker.toUpperCase() }, A.kickerK, { fill: C.kicker, ink: C.kickerInk, bold: !0, role: "board-callout-kicker", width: A.kickerWidth }));
    const L = A.y + A.kickerH + 10 * A.promptScale + A.promptSize * 0.92;
    N.push({
      t: "text",
      x: I + 2,
      y: L,
      text: A.prompt.join(" "),
      lines: A.prompt,
      lineHeight: A.promptLead,
      color: C.title,
      size: A.promptSize,
      bold: !0,
      role: "board-callout",
      font: Ji
    });
  }
  u && N.push({
    t: "text",
    x: I + 2,
    y: f + (E ? Mr + 3 : 19) * r,
    text: d,
    color: C.title,
    size: k,
    bold: !0,
    role: "board-title",
    ...E && { font: Ji }
  });
  for (const L of i) N.push(...Nn(L.x, f + L.row * b + 2 * r, L.item, r, { fill: C.chip, ink: C.chipInk }));
  if (w) {
    const L = w.y - 12 * o;
    if (n.focused) {
      const l = { text: "Editing" };
      N.push(...Nn(w.x + 18, L, l, o, { fill: be.focus, ink: be.focusInk, bold: !0, role: "focus-tag" })), N.push(...Nn(
        w.x + 18 + an(l, o, !0) + 6 * o,
        L,
        { text: "Done" },
        o,
        { fill: be.halo, ink: be.focus, line: be.focus, bold: !0, role: "focus-done" }
      ));
    } else
      N.push(...Nn(w.x + 18, L, { text: Zl }, o, { fill: be.previewFill, ink: be.previewInk, bold: !0, role: "draft-tag" }));
  }
  return N;
}
function Xi(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((d) => d.laneId === i);
  for (const i of Yr(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: u, strip: f } = Cs(d.x, d.y, 0);
      r.push(...Qi(i.icon, u.x + Bt / 2, f.y + f.height / 2, "badge-" + i.lane, Lr(e)));
    }
    for (const [u, f] of i.seams ?? []) {
      const k = o(u), b = o(f);
      !k || !b || k.row !== b.row || r.push(...Qi(i.icon, (k.x + k.width + b.x) / 2, k.y + Ur + Ol / 2, "seam-" + u + ">" + f, Lr(e)));
    }
  }
  return r;
}
function Vl(e) {
  const t = Yr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const Yc = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Vi = "http://www.w3.org/2000/svg";
function es(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function ed(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Vi, "g") : null, r = typeof document < "u" ? document.createElementNS(Vi, "g") : null;
  for (const b of [n, r])
    b?.setAttribute("data-board-chrome", ""), b?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (b) => ({ layout: b.layout, focused: b.focused, draft: b.draft, scale: b.scale, tagScale: b.tagScale, narrow: b.narrow, places: b.places, room: b.room, ...b.lesson && { lesson: !0 } }), u = (b, w) => {
    const A = Tr(b.board, b.size, w);
    return { x: b.origin.x + A.x, y: b.origin.y + A.y, width: A.width, height: A.height };
  }, f = (b) => ({ ...d(b), focused: !1, draft: !1, scale: 1, tagScale: 1 }), k = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(b) {
      if (!i) return null;
      const w = Math.min(i.maxScale ?? Dn, go(b));
      return u(i, { ...d(i), scale: w, tagScale: i.maxScale === 1 ? 1 : yo(b, !!(i.narrow && !i.draft), w) });
    },
    plainBox() {
      return i ? u(i, f(i)) : null;
    },
    paintPlain(b, w) {
      if (!i) return;
      const A = f(i);
      b.removeAttribute("data-workshop-focused"), sn(b, Zi(i.board, { width: i.size.width, height: i.size.height }, A)), w && (w.removeAttribute("data-workshop-focused"), sn(w, Xi(i.board, A)));
    }
  };
  return es(e).add(k), {
    draw(b) {
      if (o || !t || !n || !r) return;
      i = b;
      const w = d(b);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${b.origin.x} ${b.origin.y})`), I.toggleAttribute("data-workshop-focused", !!b.focused), I.toggleAttribute("data-workshop-draft", !!b.draft), I.setAttribute("data-board-scope", b.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", Vl(b.board)), sn(n, Zi(b.board, { width: b.size.width, height: b.size.height }, w)), sn(r, Xi(b.board, w));
      const A = n.querySelector('[data-board-layer="focus-done-box"]');
      if (A && b.onDone) {
        const I = b.onDone;
        A.setAttribute("role", "button"), A.setAttribute("tabindex", "0"), A.setAttribute("aria-label", "Done changing " + b.board.title), A.setAttribute("pointer-events", "all"), A.setAttribute("cursor", "pointer"), A.addEventListener("pointerdown", (C) => C.stopPropagation()), A.addEventListener("click", (C) => {
          C.stopPropagation(), I();
        }), A.addEventListener("keydown", (C) => {
          const N = C.key;
          N !== "Enter" && N !== " " || (C.preventDefault(), C.stopPropagation(), I());
        });
      }
      const E = b.under && b.under.parentNode === t ? b.under : null;
      E ? n.nextSibling !== E && t.insertBefore(n, E) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const b = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], w = b.length ? b : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let A = !1;
      for (const E of w)
        typeof E.animate == "function" && (E.style.setProperty("transform-box", "fill-box"), E.style.setProperty("transform-origin", "left center"), E.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), A = !0);
      return A;
    },
    destroy() {
      o = !0, es(e).delete(k), n?.remove(), r?.remove();
    }
  };
}
const $r = "handle-_link-", Er = "handle-_route-", Fn = 40, Ps = 44;
function fr(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(Fn, Math.ceil(Ps / t)));
}
function Ns(e) {
  if (e.startsWith($r)) return { kind: "link", from: e.slice($r.length) };
  if (e.startsWith(Er)) {
    const [t, n] = e.slice(Er.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const Rs = (e) => !!e.lanes[0]?.station, Et = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Jr(e) {
  const { places: t } = lt(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function ts(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, k = Math.min(u, f), b = Math.hypot(i, d) || 1;
  return { x: r + i * k + i / b * n, y: o + d * k + d / b * n };
}
function _s(e) {
  if (!Rs(e)) return [];
  const t = Jr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = t.get(i);
        if (!d) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, k = ts(o, f, -8), b = ts(d, u, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: k.x, y1: k.y, x2: b.x, y2: b.y });
      }
  }
  return n;
}
function td(e, t) {
  for (const [n, r] of Jr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function Ws(e, t, n = Fn) {
  if (!Rs(e)) return [];
  const r = Jr(e), o = n / Fn, i = (u, f, k, b, w) => ({ options: {
    id: u,
    name: b,
    text: w ? "+" : "",
    xPos: t.x + f - n / 2,
    yPos: t.y + k - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: wt(n, n, n / 2),
    backgroundColor: w ? "#2f5fd0" : "#fffef8",
    foregroundColor: w ? "#ffffff" : "#2f5fd0",
    borderColor: w ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const u of e.lanes) {
    const f = r.get(u.id);
    f && d.push(i($r + u.id, f.x + f.width, f.y + f.height, "Draw a path from " + u.label, !0));
  }
  for (const u of _s(e))
    d.push(i(Er + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + Et(e, u.from) + " to " + Et(e, u.to), !1));
  return d;
}
function nd(e, t) {
  const n = Ns(t);
  return n ? n.kind === "link" ? `Draw a path from ${Et(e, n.from)}: drag it onto another step.` : `End of the path from ${Et(e, n.from)} to ${Et(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function od(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((d) => d.id === t.from);
  if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Et(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((d) => d !== t.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, n] } } : d);
  return { next: { ...e, lanes: i } };
}
function rd(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
    for (const u of i) d.includes(u) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
    for (const u of d) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
  }
  return [...n, ...r];
}
function id(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? Fn, i = Math.max(24, o * Ps / Fn);
  for (const d of _s(e)) {
    const u = Et(e, d.from) + " to " + Et(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, k = !r && t.picked === d.key;
    n.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: k ? rn.accept : "transparent", width: k ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + u + (k ? ", selected" : "") } });
  }
  if (t.clamp) {
    const d = Ws(e, { x: 0, y: 0 }, o).find((k) => k.options.id === t.clamp.name)?.options, u = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: u, y: f, text: t.clamp.text, color: rn.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let zs = null;
const Pr = /* @__PURE__ */ new Set();
function Qc(e) {
  zs = e;
  for (const t of Pr) t();
}
const ns = "#1f7a5c", os = "#5b9a85", hr = "#c2410c", sd = "#a8761b", ad = {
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
}, rs = { canMove: !1, canSelect: !1 }, pr = "A card's line joins notes and cards on its own board.", Rn = /* @__PURE__ */ new WeakMap();
function ld(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function Jc(e, t, n = {}) {
  const r = Un(n.scope);
  let o = ce(t);
  const i = n.kit, d = (s) => !!me(s) && !i;
  if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? Bl(e, id) : void 0), f = n.chrome === !1 ? null : ed(e);
  let k = 1, b = 1, w = null, A = null, E = /* @__PURE__ */ new Set(), I = null, C = null;
  const N = !!n.draft, L = !!n.still, l = Number(n.chromeMaxScale), x = L ? 1 : Math.min(Dn, Math.max(1, Number.isFinite(l) ? l : Dn));
  let S = !!n.readOnly || N || L;
  const O = !!n.answering, $ = !!n.lesson, D = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)) || o.kind === "axis" && kl(o).includes(s);
  let K = n.release ?? null, P = n.earlier ?? null;
  const W = (s) => O && !!i?.cardOfPart && D(i.cardOfPart(o, s) ?? ""), Z = (s) => O && fo(o).has(s), te = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let Y = S || d(o), q = !1;
  const H = /* @__PURE__ */ new Map(), Te = /* @__PURE__ */ new Map(), $e = /* @__PURE__ */ new Map(), Re = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map();
  let F = null, U = null, Ce = null, oe = null, de = null;
  const he = /* @__PURE__ */ new Map(), ct = /* @__PURE__ */ new Map(), Oe = /* @__PURE__ */ new Map();
  let Ie = null, Pe = null;
  function Pt(s, a) {
    Pe && clearTimeout(Pe.timer), Pe = { name: s, reason: a, timer: setTimeout(() => {
      Pe = null, q || Q(C ?? o);
    }, 3e3) };
  }
  let Je = Promise.resolve(), nt = null, we = as(n.layout, $), ge = we;
  const pn = { ...n.style, ...$ && { lesson: !0 } };
  let De = /* @__PURE__ */ new Map(), Fe = /* @__PURE__ */ new Set(), Gt = null, He = !1, Yn = n.controls ?? "off", Nt = null, zo = null;
  const ri = () => en();
  Pr.add(ri);
  let mn = fr(1), Qn = null, Kt = null, ot = null, Jn = !1;
  const _e = /* @__PURE__ */ new Map();
  ht(o);
  const ee = n.origin ? { x: n.origin.x, y: n.origin.y } : dd(e), Zn = r ? r + ":" : "", Ge = (s) => Ee.get(s) ?? (Zn ? s.startsWith(Zn) ? s.slice(Zn.length) : null : s), ii = (s) => ye(s)?.kind === "column" && !/^column-q-/.test(Ge(s) ?? ""), ye = (s) => {
    const a = Ge(s);
    return a === null ? null : ld(a);
  };
  function ue(s) {
    const a = Re.get(s);
    if (a) return a;
    const c = Zn + s;
    if (H.has(c) && !Ee.has(c) || !e.nodes.one?.(c)) return c;
    const h = aa(c, (m) => !!e.nodes.one?.(m) || Ee.has(m));
    return Re.set(s, h), Ee.set(h, s), console.warn(`WORKSHOP: the slate already has a note named "${c}". It stays the slate's own; the workshop draws its note as "${h}".`), h;
  }
  function wn(s, a = 1) {
    let c = [];
    try {
      c = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", h);
    }
    return c.length ? Yd(s, c, a) : { x: s.x, y: s.y };
  }
  function ua(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", p);
    }
    const { width: c, height: h } = i ? i.places(o, we) : ht(o);
    let m = 1 / 0;
    for (const p of a)
      [p.x, p.y, p.width, p.height].every(Number.isFinite) && p.x >= ee.x + c && p.y < ee.y + h && p.y + p.height > ee.y && (m = Math.min(m, p.x - 32 - ee.x));
    return Number.isFinite(m) ? { ...s, maxWidth: m } : s;
  }
  function fa(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (c) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", c);
    }
    return a.some((c) => [c.x, c.y, c.width, c.height].every(Number.isFinite) && s.x < c.x + c.width && s.x + s.width > c.x && s.y < c.y + c.height && s.y + s.height > c.y);
  }
  function ha(s, a) {
    const c = [...Rn.get(e) ?? []].filter((y) => y !== Do);
    if (!c.length) return null;
    const { id: h, note: m } = Ii(s, a), p = { id: h, options: m }, g = yr(o, s).some((y) => o.cards.some((v) => v.id !== s && (v.id === y.parentId || v.id === y.childId)));
    for (const y of c) {
      let v = null;
      try {
        v = y.verdict(p, a);
      } catch (M) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", M);
      }
      if (v) return { board: y, ...v, reason: g ? pr : v.reason };
    }
    return null;
  }
  function pa(s, a, c, h) {
    const { added: m, answer: p } = no(a, c, "", !0), g = wn(c), y = () => {
      if (!m || e.nodes.one(m.id) !== m) return;
      let v;
      try {
        v = s.take(m, h, g);
      } catch (z) {
        console.warn("WORKSHOP: another board could not take the card", z);
      }
      if (v === "taken") return;
      const M = Math.round(g.x), T = Math.round(g.y);
      m.position?.(M, T, () => e.updateSelectionResizeRotate?.(), void 0, Pn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [dr({ ...m.options, x: M, y: T })] });
    };
    !p || typeof p.then != "function" ? y() : p.then((v) => {
      v === !0 && !q && y();
    }, () => {
    });
  }
  const jo = Hl(e);
  let ie = null, We = null, Ut = null, Yt = null;
  function gn(s) {
    return !o.cards.find((c) => c.id === s) || q || Y || C || O && !D(s) || O && Z(s) ? !1 : O || !rt();
  }
  function Xn(s, a) {
    if (!gn(s)) return;
    const h = H.get(ue(ne.card(s)))?.options ?? {}, m = { x: (h.width ?? 0) / 2, y: (h.height ?? 0) / 2 };
    let p = null;
    try {
      p = (i?.chooser ?? n.chooseCandidate)?.(o, s, m, we) ?? null;
    } catch (y) {
      console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", y);
    }
    const g = ie?.cardId === s;
    if (ie = { cardId: s, via: a, grab: m, evaluate: p }, We = null, yn(), a === "tap" && !g) {
      const y = o.cards.find((v) => v.id === s);
      e.announce?.(`${ae(y)} picked up. Tap a lit place to move it there; tap it again or press Escape to put it down.`);
    }
  }
  function kt(s = !1) {
    if (!ie) return;
    const a = o.cards.find((c) => c.id === ie.cardId);
    ie = null, We = null, yn(), s && a && e.announce?.(`${ae(a)} put down. It stays where it was.`);
  }
  function Qt(s) {
    if (Yt && Yt.cardId === s && Yt.board === o && Yt.layout === ge) return Yt.targets;
    let a = null;
    try {
      a = i?.dropTargets?.(o, s, ge) ?? null;
    } catch (c) {
      console.warn("WORKSHOP: the board kit could not say where the card may go", c);
    }
    return a || (a = !i || i.laneCues ? ma(s) : []), Yt = { cardId: s, board: o, layout: ge, targets: a }, a;
  }
  function ma(s) {
    const a = o.cards.find((p) => p.id === s);
    if (!a) return [];
    const c = new Set(wr(o, s).map((p) => p.id)), h = i ? i.places(o, ge).parts.filter((p) => p.name.startsWith("column-")).map((p) => ({ laneId: p.name.slice(7), x: p.x, y: p.y, width: p.width, height: p.height })) : o.lanes.flatMap((p) => {
      const g = H.get(ue(ne.column(p.id)))?.options;
      return g ? [{ laneId: p.id, x: (g.x ?? 0) - ee.x, y: (g.y ?? 0) - ee.y, width: g.width ?? 0, height: g.height ?? 0 }] : [];
    }), m = [];
    for (const p of o.lanes) {
      const g = p.id === a.laneId;
      if (g && o.rank?.lane !== p.id) continue;
      const y = h.find((M) => M.laneId === p.id);
      if (!y) continue;
      const v = g || c.has(p.id);
      m.push({
        name: ne.column(p.id),
        x: y.x,
        y: y.y,
        width: y.width,
        height: y.height,
        open: v,
        ...!v && { reason: dt(o, s, p.id) ?? "That move is not available." }
      });
    }
    return m;
  }
  function Jt(s, a) {
    const c = Ze(a);
    let h = null;
    for (const m of s) {
      const p = m.ring ? 5 : 0;
      c.x >= m.x - p && c.x <= m.x + m.width + p && c.y >= m.y - p && c.y <= m.y + m.height + p && (h = m);
    }
    return h;
  }
  function yn() {
    if (q) return;
    ie && !gn(ie.cardId) && (ie = null, We = null);
    const s = F?.cardId ?? U?.cardId ?? ie?.cardId ?? null;
    if (!s || I || oe) {
      jo.clear();
      return;
    }
    const a = Qt(s), c = F ? F.outcome : U ? U.laneId ? { kind: "candidate", laneId: U.laneId, next: U.next } : null : We?.outcome ?? null, h = F ? kn : We?.point ?? null, m = h ? Jt(a, h) : U?.laneId ? a.find((R) => R.name === ne.column(U.laneId)) ?? null : null;
    let p = m?.name ?? null;
    c?.kind === "candidate" && !m && (p = a.find((R) => R.name === ne.column(c.laneId))?.name ?? null);
    const g = h && Ze(h), y = go(ro()), v = c?.kind === "refused" && g && (!m || m.open) ? { text: c.reason, x: g.x, y: g.y - 28 * y } : null;
    let M = null;
    if (c?.kind === "candidate") {
      const R = tr(c.next).find((re) => re.options.id === ne.card(s))?.options;
      R && (M = { x: Number(R.xPos) - ee.x, y: Number(R.yPos) - ee.y, width: Number(R.width), height: Number(R.height) }, R.hitBox && Object.assign(M, { path: R.vectorPath, ...!F && { text: String(R.text ?? "").split(`
`).pop() } }));
    }
    const T = o.lanes.map((R) => H.get(ue(ne.column(R.id)))?.svgGroup?.node).reduce((R, re) => re && (!R || R.compareDocumentPosition(re) & 4) ? re : R, null), z = !F && !U && ie ? ue(ne.card(ie.cardId)) : null, X = z ? H.get(z)?.options : null, j = z ? Te.get(z) : null, B = X ? {
      x: (X.x ?? 0) - ee.x,
      y: (X.y ?? 0) - ee.y,
      width: X.width ?? 0,
      height: X.height ?? 0,
      ...j?.hitBox && j.vectorPath && { path: String(j.vectorPath) }
    } : null;
    jo.draw({ origin: ee, targets: a, over: p, refusal: v, ghost: M, palette: o.appearance?.palette, above: T, picked: B, scale: y });
  }
  let kn = null;
  function wa(s, a) {
    const c = H.get(ue(ne.card(s)));
    if (!c || !ie || !gn(s))
      return kt(), !1;
    const { grab: h, evaluate: m } = ie;
    F = { cardId: s, evaluate: m, grab: h, outcome: { kind: "home" } };
    const p = eo(s, a, m);
    if (p.kind === "outside" || p.kind === "home")
      return F = null, kt(), !1;
    ie = null, We = null;
    try {
      Ke.onEnd(c, a, { clientX: 0, clientY: 0, pointerType: "mouse" });
    } finally {
      F = null;
    }
    return Q(o), !0;
  }
  let bn = 0;
  const si = (s) => {
    if (!ie || F || I || s.buttons || s.pointerType === "touch" || typeof e.clientToWorld != "function") return;
    const a = { x: s.clientX, y: s.clientY };
    bn || (bn = requestAnimationFrame(() => {
      if (bn = 0, !ie || F || q) return;
      const c = e.clientToWorld(a);
      if (We && Math.hypot(We.point.x - c.x, We.point.y - c.y) < 3) return;
      const h = ga(ie.cardId, c);
      if (We && ss(We.outcome, h) && Jt(Qt(ie.cardId), We.point) === Jt(Qt(ie.cardId), c)) {
        We.point = c;
        return;
      }
      We = { point: c, outcome: h }, yn();
    }));
  };
  function ga(s, a) {
    const c = F;
    F = { cardId: s, evaluate: ie.evaluate, grab: ie.grab, outcome: { kind: "home" } };
    try {
      return eo(s, a, ie.evaluate);
    } finally {
      F = c;
    }
  }
  const ai = (s) => {
    const a = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id"), c = a && H.has(a) ? ye(a) : null;
    c?.kind === "card" && (!ie || ie.cardId !== c.key) && !F && Xn(c.key, "key");
  }, li = (s) => {
    if (ie?.via !== "key") return;
    const a = s.relatedTarget?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    a && H.has(a) && ye(a)?.kind === "card" || kt();
  };
  let qo = null;
  const di = (s) => {
    if (s.key !== "Escape" || ie?.via !== "tap" || U || F || qo === s) return;
    const a = s.target, c = e.element?.ownerDocument?.body;
    a && a !== c && a !== c?.parentNode && !e.element?.contains?.(a) || kt(!0);
  };
  e.element?.addEventListener?.("pointermove", si), e.element?.addEventListener?.("focusin", ai), e.element?.addEventListener?.("focusout", li), e.element?.ownerDocument?.addEventListener?.("keydown", di);
  const Ke = {
    governs(s) {
      if (H.get(s.id) !== s) return null;
      const a = ye(s.id)?.kind;
      return a === "card" && O && Z(ye(s.id).key) ? { canMove: !1, canEditText: !Y && !C, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !Y && D(ye(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !Y, canEditText: !Y && !C && o.kind !== "release-plan", canConnect: Sn() } : a === "lane" ? { canMove: !1, canEditText: !Y && !C && !O } : a === "handle" && O ? W(Ge(s.id)) ? { canMove: !Y && !C, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : rs : a === "handle" ? { canMove: !Y && !C && !O, canEditText: !1, ...!we.narrow && { cursor: i ? "ew-resize" : "grab" }, ...we.narrow && { edgePan: !1 } } : rs;
    },
    onStart(s, a) {
      const c = ye(s.id), h = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (c.kind === "handle") {
        const g = Y || C ? null : i ? i.handleDrag(o, Ge(s.id), h, we) : Da(Ge(s.id));
        return g ? (ve(), vt(), Pe && (clearTimeout(Pe.timer), Pe = null), I = { name: Ge(s.id), follow: g, last: null }, !0) : !1;
      }
      const m = c.key;
      if (Y || C || !o.cards.some((g) => g.id === m) || O && !D(m)) return !1;
      ve(), vt();
      let p = null;
      try {
        p = (i?.chooser ?? n.chooseCandidate)?.(o, m, h, we) ?? null;
      } catch (g) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", g);
      }
      return ie = null, We = null, kn = a, F = { cardId: m, evaluate: p, grab: h, outcome: { kind: "home" } }, Q(o, { skip: m }), !0;
    },
    onMove(s, a) {
      if (I) {
        I.last = I.follow(Ze(a)), Q(I.last.next, { grip: I.name, layout: ua(I.last.layout) }), V(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!F) return;
      const c = kn;
      kn = a;
      const h = eo(F.cardId, a, F.evaluate);
      if (ss(h, F.outcome)) {
        c && F && Jt(Qt(F.cardId), c) !== Jt(Qt(F.cardId), a) && yn();
        return;
      }
      F.outcome = h;
      const m = h.kind === "candidate" ? h.next : null;
      Q(m ?? o, { skip: F.cardId }), V(n.onPreview, m);
    },
    onEnd(s, a) {
      if (I) {
        const { follow: g, name: y } = I, v = g(Ze(a));
        if (I = null, V(n.onPreview, null), v.refusal) {
          Pt(y, v.refusal), Q(o), e.announce?.(v.refusal), V(n.onRefuse, { laneId: null, reason: v.refusal });
          const T = v.override && is(v.override.edit);
          T && Ln(T, o.cards.find((z) => z.id === T)?.laneId ?? "", v.refusal, v.override);
        } else so(v.next, {}) || Q(o);
        const M = nr(o, Ge(s.id));
        return M ? { accept: !0, settle: M } : { accept: !1 };
      }
      if (!F) return { accept: !1 };
      const { cardId: c, evaluate: h } = F, m = eo(c, a, h), p = o.cards.find((g) => g.id === c);
      if (F = null, kn = null, V(n.onPreview, null), m.kind === "candidate" && i) {
        if (!so(m.next, { cardId: c, laneId: m.laneId }, c))
          return Q(o, { skip: c }), { accept: !1 };
        m.said && (Pt("card-" + c, m.said), e.announce?.(m.said));
        const g = nr(o, Ge(s.id));
        return g ? { accept: !0, settle: g } : { accept: !0 };
      }
      if (m.kind === "candidate") {
        o = m.next, Q(o, { skip: c });
        const g = o.lanes.find((M) => M.id === m.laneId);
        e.announce?.(`${ae(p)} moved to ${g.label}. ${Ct(o, g.id)}.`);
        const y = o.rank?.lane === m.laneId ? { index: le().rankOrder(o).indexOf(c) } : {};
        V(n.onChange, Ye(o), { cardId: c, laneId: m.laneId, ...y });
        const v = nr(o, Ge(s.id));
        return v ? { accept: !0, settle: v } : { accept: !0 };
      }
      if (m.kind === "refused") {
        const g = m.override ? m.override.to ?? i?.overrideWords?.(o, m.override.edit) : void 0;
        _a(ae(p), { cardId: c, laneId: m.laneId, reason: m.reason }, g ?? (i && m.laneId === p.laneId ? "there" : void 0));
        const y = s?.id;
        y && setTimeout(() => {
          q || e.effect?.(y, "shake");
        }, 200), m.near && Pt("card-" + c, m.reason), i ? m.override && Ln(c, m.laneId, m.reason, m.override) : m.near || Ln(c, m.laneId, m.reason);
      } else if (m.kind === "outside" && gr() && !rt() && !O) {
        const g = ko(o, c);
        if (!g) {
          const y = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = ha(c, a);
          if (v?.reason)
            return Q(o, { skip: c }), v.board.flash(v.laneId, v.reason), e.announce?.(`${ae(p)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), V(n.onRefuse, { cardId: c, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return pa(v.board, c, y, a), { accept: !0 };
          const M = fa(y);
          return no(c, M ? wn(y) : y, M ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        Q(o, { skip: c }), e.announce?.(g), V(n.onRefuse, { cardId: c, laneId: null, reason: g });
      } else
        Q(o, { skip: c }), m.kind === "outside" && (e.announce?.(`${ae(p)} was not dropped on a lane. It stays where it was.`), V(n.onRefuse, { cardId: c, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, V(n.onPreview, null), Q(o);
        return;
      }
      const a = F && o.cards.find((c) => c.id === F.cardId);
      F = null, V(n.onPreview, null), Q(o, { skip: ye(s.id)?.key }), a && e.announce?.(`Move cancelled. ${ae(a)} stays where it was.`);
    },
    placeholderOf(s) {
      const a = ye(s.id);
      return a?.kind !== "card" || !Z(a.key) || te.get(a.key) ? null : oo(a.key, !0) || null;
    },
    onTextCommit(s, a, c) {
      const h = ye(s.id);
      if (h?.kind === "card" && Z(h.key)) {
        if (Y || C) return !1;
        const B = fo(o).get(h.key), R = Gi(B, a === oo(h.key, !0) ? "" : a), re = te.get(h.key) ?? "";
        return R === re ? (Q(o), !1) : (R ? te.set(h.key, R) : te.delete(h.key), e.announce?.(R ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), V(n.onChange, Ye(o), { cardId: h.key, write: { cardId: h.key, text: R } }), Q(o), oo(h.key));
      }
      if (!h || Y || C || O) return !1;
      const m = h.kind === "card" ? zr(o.cards.find((B) => B.id === h.key) ?? {}) : null;
      m && (a = a.split(`
`).filter((B) => B.trim() !== m).join(`
`));
      let p = a.replace(/\s+/g, " ").trim();
      const g = h.kind === "card" ? fo(o).get(h.key) : void 0;
      g && (p = Gi({ ...g, private: !1 }, p));
      const y = h.kind === "lane" ? o.lanes.find((B) => B.id === h.key)?.label : void 0;
      y && p.endsWith("…") && y !== p && y.startsWith(p.slice(0, -1).trimEnd()) && (p = y);
      const v = [], M = me(o), T = M && h.kind === "card" ? Qe(M).renamed(o, h.key, p) : null;
      T && (p = T.label, v.push(...T.edits));
      const z = h.kind === "lane" ? { laneId: h.key, label: p } : { cardId: h.key, label: p };
      v.unshift(h.kind === "lane" ? { kind: "rename_lane", lane: { id: h.key }, label: p } : { kind: "rename_card", card: { id: h.key }, label: p });
      const X = et(o, v);
      if ("refused" in X) {
        const { reason: B } = X.refused;
        return e.announce?.(`${c} keeps its name. ${B}`), V(n.onRefuse, { ...h.kind === "lane" ? { laneId: h.key } : { cardId: h.key }, rename: z, reason: B }), !1;
      }
      if (JSON.stringify(X.workshop) === JSON.stringify(o))
        return Q(o), !1;
      const j = h.kind === "card";
      return j && e.beginHostStep?.(), o = X.workshop, h.kind === "card" && ct.set(h.key, p), j && e.endHostStep?.(), Q(o), e.announce?.(T ? X.report.edits.map((B) => B.said).join(" ") : `${c} renamed to ${p}.`), V(n.onChange, Ye(o), { rename: z, ...i ? { edits: v } : {} }), T ? !1 : p;
    },
    onKeyDown(s, a) {
      const c = ye(s.id);
      if (Y || C || F || I || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (oe && (oe.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== oe.key) && wi(), oe && a.key === "Escape")
        return a.preventDefault(), wi(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (oe && a.key === "Enter") {
        a.preventDefault();
        const g = oe.choices[oe.at];
        return oe = null, V(n.onPreview, null), o = g.next, Q(o), e.announce?.(g.done), V(n.onChange, Ye(o), { ...c?.kind === "card" ? { cardId: c.key } : {}, edits: g.edits }), !0;
      }
      const h = i?.keyChoices?.(o, Ge(s.id), a.key);
      if (h) {
        a.preventDefault();
        const g = [], y = [];
        for (const T of typeof h == "string" ? [] : h) {
          const z = et(o, T.edits);
          "refused" in z ? y.push(`${T.said}: ${z.refused.reason}`) : g.push({ ...T, next: z.workshop, done: z.report.edits.map((X) => X.said).join(" ") });
        }
        if (!g.length)
          return e.announce?.(typeof h == "string" ? h : y.join(" ")), !0;
        const v = oe && oe.node === s.id ? (oe.at + 1) % g.length : 0;
        oe = { node: s.id, key: a.key.toLowerCase(), choices: g, at: v }, Q(g[v].next), V(n.onPreview, g[v].next);
        const M = g.length > 1 ? ` (${v + 1} of ${g.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${g[v].said}${M} Enter to make it, Escape to cancel.`), !0;
      }
      const m = i?.keyEdit?.(o, Ge(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (m) {
        a.preventDefault();
        const g = et(o, m);
        if ("refused" in g) {
          e.announce?.(g.refused.reason), V(n.onRefuse, { laneId: g.refused.laneId, ...c?.kind === "card" ? { cardId: c.key } : {}, reason: g.refused.reason });
          const y = m.length === 1 && g.refused.overridable ? is(m[0]) : null;
          y && Ln(y, o.cards.find((v) => v.id === y)?.laneId ?? "", g.refused.reason, { edit: m[0] });
        } else so(g.workshop, c?.kind === "card" ? { cardId: c.key } : {});
        return !0;
      }
      if (c?.kind !== "card") return !1;
      const p = o.cards.find((g) => g.id === c.key);
      if (!p) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), mi(p.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && o.rank?.lane === p.laneId && !pi()) {
        a.preventDefault();
        const g = le().rankStep(o, p.id, a.key === "ArrowUp" ? -1 : 1);
        return g.board && (o = g.board, Q(o), V(n.onChange, Ye(o), { cardId: p.id, laneId: p.laneId, index: g.at })), e.announce?.(ae(p) + g.said), !0;
      }
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && pi())
        return a.preventDefault(), mi(p.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (U?.cardId !== p.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: g, next: y, spot: v } = U;
        if (U = null, g === null)
          return V(n.onPreview, null), no(p.id, v), !0;
        const M = o;
        o = y, Q(o), bt(g), V(n.onPreview, null);
        const T = o.lanes.find((z) => z.id === g);
        return e.announce?.(`${ae(p)} moved to ${T.label}. ${Ct(o, g)}.`), V(n.onChange, Ye(o), { cardId: p.id, laneId: g, ...i ? { edits: i.editsBetween(M, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), vt(), e.announce?.(`Move cancelled. ${ae(p)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => H.get(a.id) === a).map((a) => a.id);
      Jn = s.length === 1, H.clear(), Te.clear(), $e.clear(), _e.clear(), Re.clear(), Ee.clear(), F = null, U = null, Q(C ?? o, { animate: !1 }), s.length === 1 && (Je = Je.then(() => {
        Jn = !1;
        const a = H.get(s[0]);
        if (!q && a && !(e.getSelectedNodes?.() ?? []).length) {
          const c = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
        }
        Zt();
      }));
    }
  }, ya = Ke.onKeyDown;
  Ke.onKeyDown = (s, a) => {
    const c = ye(s?.id);
    if (a.key === "Escape" && ie?.via === "tap" && !U && !F && !oe && !I && c?.kind === "card" && c.key === ie.cardId)
      return qo = a, kt(!0), !0;
    const h = ya.call(Ke, s, a);
    return h && a.key === "Escape" && (qo = a), h;
  }, Ke.onFreeMove = (s, a) => {
    if (!vn() || s.options?.isComment) return Fo();
    const c = xn(a), h = In(s), m = An(s), p = o.lanes.filter((v) => !m && zt(o, v.id, h) === null).map((v) => v.id), g = c && i?.noteUnder?.(o, Ze(a), we);
    g && (h.under = g), er(h, a);
    const y = c ? m ?? zt(o, c, h) : null;
    de && de.noteId === s.id && de.laneId === c && de.refusal === y || (de = { noteId: s.id, laneId: c, refusal: y, open: p }, ut());
  }, Ke.onFreeDrop = (s, a, c) => {
    if (Fo(), !vn() || s.options?.isComment) return;
    const h = xn(a);
    if (!h) return;
    const m = In(s), p = i?.noteUnder?.(o, Ze(a), we);
    p && (m.under = p), Vo(m, a), er(m, a);
    const g = o.lanes.find((v) => v.id === h), y = An(s) ?? zt(o, h, m);
    return y ? (ve(!1), Ie = { laneId: h, reason: y, timer: setTimeout(() => ve(), 1500) }, ut(), e.announce?.(`${Ho(m.label)} can't go in ${g.label}. ${y}`), V(n.onRefuse, { noteId: s.id, laneId: h, reason: y }), "refused") : (Uo([{ node: s, offer: m, from: c }], h), "taken");
  }, Ke.onFreeGroupDrop = (s, a, c) => {
    if (Fo(), !vn() || s.some((y) => y.options?.isComment)) return;
    const h = xn(a);
    if (!h) return;
    const m = o.lanes.find((y) => y.id === h), p = s.map((y) => ({ node: y, offer: Vo(In(y), a) })), g = Ca(p, h);
    if (g) {
      ve(!1), Ie = { laneId: h, reason: g, timer: setTimeout(() => ve(), 1500) }, ut(), e.announce?.(`${gi(p.map((y) => Ho(y.offer.label)))} can't go in ${m.label}. ${g}`);
      for (const { node: y } of p) V(n.onRefuse, { noteId: y.id, laneId: h, reason: g });
      return "refused";
    }
    return Uo(p.map((y, v) => ({ ...y, from: c?.[v] })), h), "taken";
  }, Ke.onFreeTextCommit = (s) => {
    if (!vn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, c = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, h = xn(c);
    if (!h) return;
    const m = Vo(In(s), c), p = o.lanes.find((z) => z.id === h), g = An(s) ?? zt(o, h, m);
    if (!g) {
      Uo([{ node: s, offer: m }], h);
      return;
    }
    ve(!1), Ie = { laneId: h, reason: g, timer: setTimeout(() => ve(), 1500) }, ut(), e.announce?.(`${Ho(m.label)} can't go in ${p.label}. ${g} It is beside the board.`), V(n.onRefuse, { noteId: s.id, laneId: h, reason: g });
    const { width: y } = ht(o), v = wn({ x: ee.x + y + 32, y: a.y ?? ee.y, width: a.width ?? 0, height: a.height ?? 0 }), M = Math.round(v.x), T = Math.round(v.y);
    s.position(M, T, () => e.updateSelectionResizeRotate?.(), void 0, Pn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [dr({ ...s.options, x: M, y: T })] });
  }, Ke.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...he], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ke.onUndoRestore = (s, a) => {
    if (q) return;
    const c = new Map((s?.cards ?? []).map((p) => [p.id, p])), h = new Map(s?.pairs ?? []), m = (p) => he.get(p) ?? h.get(p) ?? p;
    for (const p of a.added) {
      const g = m(p), y = o.cards.find((M) => M.id === g);
      if (!y || c.has(g)) continue;
      o = ce({ ...o, cards: o.cards.filter((M) => M !== y), lines: nn(o.lines, g, p) }), Q(o);
      const v = V(n.onChange, Ye(o), { cardId: g, cardToNote: { noteId: p }, via: "undo" });
      e.holdTrade?.(p, v), mr(v);
    }
    for (const p of a.removed) {
      const g = m(p), y = c.get(g);
      if (!y || o.cards.some((R) => R.id === g)) continue;
      const v = (s?.lines ?? []).filter((R) => R.parentId === g || R.childId === g), M = qr(o, y), T = {
        id: g,
        label: M,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, z = [y.laneId, ...o.lanes.map((R) => R.id)].find((R) => _n(o, R, T));
      if (!z) {
        e.announce?.(`${ae(y)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = Pa(_n(o, z, T), g, s?.cards ?? []), g !== p && he.set(p, g), Q(o);
      const X = o.cards.findIndex((R) => R.id === g), j = o.cards.slice(X + 1).find((R) => R.laneId === z)?.id, B = V(n.onChange, Ye(o), { cardId: g, laneId: z, noteToCard: {
        noteId: p,
        label: M,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...j ? { before: j } : {},
        ...v.length ? { lines: nn(v, g, p) } : {}
      }, via: "undo" });
      e.holdTrade?.(p, B), mr(B);
    }
    for (const p of c.values()) {
      const g = o.cards.find((M) => M.id === p.id);
      if (!g || g.label === p.label || ct.get(p.id) !== g.label) continue;
      const y = [{ kind: "rename_card", card: { id: p.id }, label: p.label }], v = et(o, y);
      "refused" in v || (o = v.workshop, ct.set(p.id, p.label), Q(o), e.announce?.(`${ae(g)} is called ${ae(p)} again.`), V(n.onChange, Ye(o), { rename: { cardId: p.id, label: p.label }, ...i ? { edits: y } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && Ea(s.lines);
  };
  let Bo = !1;
  Ke.onNodeAdded = (s) => {
    q || H.get(s.id) === s || (Hi(o)?.notes?.includes(s.id) && (ft.delete(s.id), queueMicrotask(() => {
      q || Promise.resolve(s.ready).then(() => {
        q || Yo(Mn ?? o);
      }, () => {
      });
    })), !Bo && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (Bo = !0, queueMicrotask(() => {
      Bo = !1, q || ut();
    })));
  }, Ke.onLine = (s, a) => {
    q || queueMicrotask(() => {
      q || Ta(s, a);
    });
  };
  const ka = e.setDragPolicy(Ke), Do = {
    verdict(s, a) {
      if (!vn()) return null;
      const c = xn(a);
      if (!c) return null;
      const h = In(s), m = i?.noteUnder?.(o, Ze(a), we);
      return m && (h.under = m), er(h, a), { laneId: c, laneLabel: o.lanes.find((p) => p.id === c).label, reason: An(s) ?? zt(o, c, h) };
    },
    take: (s, a, c) => Ke.onFreeDrop?.(s, a, c),
    flash(s, a) {
      q || !o.lanes.some((c) => c.id === s) || (ve(!1), Ie = { laneId: s, reason: a, timer: setTimeout(() => ve(), 1500) }, ut());
    }
  };
  Rn.has(e) || Rn.set(e, /* @__PURE__ */ new Set()), Rn.get(e).add(Do);
  const ba = !!(n.onSelect || u || n.onRuleEdit), va = e.onSelectionChange?.(() => {
    if (ie && !Ut) {
      const s = e.getSelectedNodes?.() ?? [];
      s.length && !s.some((a) => a?.id === ue(ne.card(ie.cardId))) && kt();
    }
    ba && (Zt(), Ti(), Yn === "selected" && en());
  });
  let Vn = null;
  const ci = (s) => {
    const c = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, h = c && H.has(c) ? Li(c) : null;
    h !== Vn && (Vn = h, Ti());
  };
  u && e.element?.addEventListener?.("pointerover", ci);
  const ui = (s) => {
    if (Ut = null, s && !q && (typeof s.button != "number" || s.button === 0)) {
      const p = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, g = p && H.has(p) ? ye(p) : null;
      Ut = {
        pointerId: s.pointerId,
        x: s.clientX,
        y: s.clientY,
        world: typeof e.clientToWorld == "function" ? e.clientToWorld({ x: s.clientX, y: s.clientY }) : null,
        card: g?.kind === "card" ? g.key : null,
        part: !!(g && g.kind !== "card" && g.kind !== "column"),
        armed: ie?.cardId ?? null,
        via: ie?.via ?? null
      };
    }
    if (U && vt(), A && !s?.target?.closest?.("[data-board-pick]") && (A = null, ze && xt(ze), queueMicrotask(Zt)), Kt = null, ot && (clearTimeout(ot), ot = null), !s || q || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((p) => ue(ne.lane(p.id))));
    if ((e.getSelectedNodes?.() ?? []).some((p) => !a.has(p?.id))) return;
    const c = o.lanes.flatMap((p) => [ne.caption(p.id), ne.column(p.id)]).map((p) => H.get(ue(p))).filter(Boolean), h = c.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), c, { padding: 0 }) : null, m = h ? ye(h.id) : null;
    m && (Kt = { pointerId: s.pointerId, laneId: m.key, x: s.clientX, y: s.clientY });
  }, fi = (s) => {
    const a = Ut;
    if (Ut = null, a && s.pointerId === a.pointerId && Math.hypot(s.clientX - a.x, s.clientY - a.y) <= 6 && !F && !I && !q && xa(a)) {
      Kt = null, ot && (clearTimeout(ot), ot = null);
      return;
    }
    const c = Kt;
    Kt = null, !(!c || s.pointerId !== c.pointerId || Math.hypot(s.clientX - c.x, s.clientY - c.y) > 6) && (ot = setTimeout(() => {
      if (ot = null, q || F || I || !o.lanes.some((m) => m.id === c.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const h = H.get(ue(ne.lane(c.laneId)));
      h && e.selectNodes?.([h]);
    }, 350));
  }, hi = () => {
    Kt = null, Ut = null;
  };
  function xa(s) {
    const a = s.armed && ie?.cardId === s.armed ? s.armed : null;
    if (a && s.card === a)
      return s.via === "tap" ? (kt(!0), !0) : (Xn(a, "tap"), !0);
    if (a && s.world) {
      const c = Qt(a), h = Jt(c, s.world);
      if (s.card && h?.name !== ne.card(s.card) && gn(s.card))
        return Xn(s.card, "tap"), !0;
      if (s.part)
        return kt(), !1;
      const m = H.get(ue(ne.card(a)));
      return wa(a, s.world) ? (m && setTimeout(() => {
        if (q || H.get(m.id) !== m) return;
        const p = () => e.selectNodes?.([m]);
        typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(p) : p();
      }, 0), !0) : !1;
    }
    return s.card && gn(s.card) && Xn(s.card, "tap"), !1;
  }
  e.element?.addEventListener?.("pointerdown", ui, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", fi, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", hi, !0), ja(), Q(o, { animate: !1 });
  function eo(s, a, c) {
    const h = o.cards.find((T) => T.id === s);
    if (!h) return { kind: "outside" };
    if (i) {
      const T = Ze(a), z = i.refusalAt(o, s, F?.grab ?? { x: 0, y: 0 }, T, we);
      if (z && !z.lands) return { kind: "refused", laneId: z.laneId, reason: z.reason, ...z.override && { override: z.override } };
      const { width: X, height: j } = ht(o), B = T.y >= 0 && T.y <= j;
      if (z?.override && B && (T.x < -40 || T.x > X + 40)) return { kind: "refused", laneId: z.laneId, reason: z.reason, override: z.override };
      if (T.x < -40 || T.y < -40 || T.x > X + 40 || T.y > j + 40) return { kind: "outside" };
      let R = o;
      try {
        R = c?.(T) ?? o;
      } catch (re) {
        console.warn("WORKSHOP: the board kit's chooser threw", re);
      }
      return JSON.stringify(R) === JSON.stringify(o) ? z ? { kind: "refused", laneId: z.laneId, reason: z.reason, near: !0, ...z.override && { override: z.override } } : { kind: "home" } : { kind: "candidate", laneId: R.cards.find((re) => re.id === s)?.laneId ?? h.laneId, next: R, ...z && { said: z.reason } };
    }
    const m = o.lanes.map((T) => H.get(ue(ne.column(T.id)))).filter(Boolean), p = e.hitTestNodes(a, m, { padding: 6 }), g = p ? ye(p.id).key : null;
    if (!g) return { kind: "outside" };
    if (o.rank?.lane === g) {
      const T = Ia(s, g, a);
      if (g === h.laneId) return T === o ? { kind: "home" } : { kind: "candidate", laneId: g, next: T };
      if (T) return { kind: "candidate", laneId: g, next: T };
    }
    if (g === h.laneId) return { kind: "home" };
    const y = $t(o, s, g);
    if (!y) return { kind: "refused", laneId: g, reason: dt(o, s, g) ?? "That move is not available." };
    if (!c) return { kind: "candidate", laneId: g, next: y };
    let v = null;
    try {
      v = c({ x: a.x - ee.x, y: a.y - ee.y });
    } catch (T) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", T), { kind: "candidate", laneId: g, next: y };
    }
    const M = v?.cards.find((T) => T.id === s)?.laneId;
    return !v || !M || M === h.laneId ? { kind: "home" } : { kind: "candidate", laneId: M, next: v };
  }
  function Ia(s, a, c) {
    const h = o.cards.find((p) => p.id === s).laneId === a ? o : $t(o, s, a), m = h && lt(o, { layout: we, rows: Qo() }).places.find((p) => p.laneId === a);
    return m ? le().rankDropped(o, h, s, Ze(c).y - m.y - Be.top - Be.height / 2, Be.row) : h;
  }
  function pi() {
    return i ? !1 : new Set(lt(o, { layout: we }).places.map((s) => s.row)).size > 1;
  }
  function mi(s, a, c = !1) {
    const h = o.cards.find((j) => j.id === s), m = wr(o, s), p = U?.cardId === s && U.laneId === null ? U.side : void 0;
    if (p !== void 0) {
      if (c || a === p) return;
      const j = p > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (vt(), j.id === h.laneId) {
        bt(j.id, C ?? o), e.announce?.(`${ae(h)} is back in ${j.label}.`);
        return;
      }
      if (m.includes(j)) {
        const R = $t(o, s, j.id);
        U = { cardId: s, laneId: j.id, next: R }, Q(R), bt(j.id, R), V(n.onPreview, R), e.announce?.(`${ae(h)} to ${j.label}: ${Ct(R, j.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = dt(o, s, j.id) ?? "That move is not available.";
      ve(), Ie = { laneId: j.id, reason: B, timer: setTimeout(() => ve(), 1500) }, Q(C ?? o), bt(j.id, C ?? o), e.announce?.(`${ae(h)} can't move to ${j.label}. ${B}`), V(n.onRefuse, { cardId: s, laneId: j.id, reason: B });
      return;
    }
    const g = U?.cardId === s ? U.laneId : h.laneId;
    let y;
    if (c) {
      const { places: j } = lt(o, { layout: we }), B = j.find((R) => R.laneId === g);
      y = j.filter((R) => R.column === B.column && (R.row - B.row) * a > 0).sort((R, re) => (R.row - re.row) * a).map((R) => o.lanes.find((re) => re.id === R.laneId));
    } else {
      const j = o.lanes.findIndex((B) => B.id === g);
      y = a > 0 ? o.lanes.slice(j + 1) : o.lanes.slice(0, j).reverse();
    }
    const v = y[0] && !m.includes(y[0]) ? y[0] : null, M = v !== null && Ce?.cardId === s && Ce.laneId === v.id;
    if (Ce = null, v && !M) {
      const j = dt(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !Y && !C && !rt() && !O && (i ? !("refused" in et(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : Hn(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ve(), vt(), Ie = { laneId: v.id, reason: j, timer: setTimeout(() => ve(), 1500) }, Q(C ?? o), bt(v.id, C ?? o), e.announce?.(`${ae(h)} can't move to ${v.label} by this board's rules. ${j} Move it anyway? Cancel, then press the arrow again to pass over it.`), Ce = { cardId: s, laneId: v.id }, Ln(s, v.id, j, B);
        return;
      }
    }
    const T = y.find((j) => m.includes(j)), z = v && T ? `${ae(h)} can't go in ${v.label}: ${dt(o, s, v.id) ?? "that move is not available."} ` : "";
    if (ve(), !T) {
      const j = y[0];
      if (!j) {
        if (!c && gr()) {
          const R = ko(o, s);
          if (R) {
            e.announce?.(R), V(n.onRefuse, { cardId: s, laneId: null, reason: R });
            return;
          }
          Aa(h, a);
          return;
        }
        e.announce?.(`${ae(h)} has no lane to move to on that side.`);
        return;
      }
      const B = dt(o, s, j.id) ?? "That move is not available.";
      Ie = { laneId: j.id, reason: B, timer: setTimeout(() => ve(), 1500) }, Q(U?.next ?? C ?? o), bt(j.id, U?.next ?? C ?? o), e.announce?.(`${ae(h)} can't move to ${j.label}. ${B}`), V(n.onRefuse, { cardId: s, laneId: j.id, reason: B });
      return;
    }
    if (T.id === h.laneId) {
      vt(), bt(T.id, C ?? o), e.announce?.(`${ae(h)} is back in ${T.label}.`);
      return;
    }
    const X = $t(o, s, T.id);
    U = { cardId: s, laneId: T.id, next: X }, Q(X), bt(T.id, X), V(n.onPreview, X), e.announce?.(`${z}${ae(h)} to ${T.label}: ${Ct(X, T.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function bt(s, a = o) {
    const c = i ? qa(a, ne.column(s)) : lt(a, { layout: we, rows: Qo() }).places.find((v) => v.laneId === s), h = e.canvas?.viewbox?.();
    if (!c || !h || !(h.width > 0) || !(h.height > 0)) return;
    const m = 16, p = (v, M, T, z) => M + m * 2 >= z || v - m < T ? v - m - T : v + M + m > T + z ? v + M + m - (T + z) : 0, g = p(ee.x + c.x, c.width, h.x, h.width), y = p(ee.y + c.y, c.height, h.y, h.height);
    (g || y) && e.panBy?.({ x: g, y });
  }
  function Zt() {
    if (!n.onSelect || Jn) return;
    const s = q ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && H.get(s[0].id) === s[0] ? ye(s[0].id) : null;
    A && s.some((g) => !E.has(g.id)) && (A = null, ze && xt(ze));
    const [c, h] = A ? A.split(">") : [], m = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : c && h && !a ? { path: { from: c, to: h } } : null, p = m ? JSON.stringify(m) : null;
    p !== Gt && (Gt = p, V(n.onSelect, m));
  }
  function wi() {
    oe && (oe = null, Q(o), V(n.onPreview, null));
  }
  function vt() {
    U && (U = null, V(n.onPreview, null), Q(C ?? o));
  }
  function Aa(s, a) {
    const { width: c } = ht(o), h = H.get(ue(ne.card(s.id)))?.options, m = h?.width ?? 228, p = wn({
      x: a > 0 ? ee.x + c + 32 : ee.x - m - 32,
      y: h?.y ?? ee.y,
      width: m,
      height: h?.height ?? 76
    }, a), g = us(o, s.id);
    U = { cardId: s.id, laneId: null, side: a, spot: p, next: o }, Q(o), V(n.onPreview, g), e.announce?.(`${ae(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function rt() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function vn() {
    return !q && !Y && !C && !F && !rt() && !O && gr();
  }
  function Fo() {
    de && (de = null, q || ut());
  }
  function xn(s) {
    const a = o.lanes.map((h) => H.get(ue(ne.column(h.id)))).filter(Boolean), c = e.hitTestNodes(s, a, { padding: 6 });
    return c ? ye(c.id)?.key ?? null : null;
  }
  function In(s) {
    const a = s.options ?? {}, c = Ds({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), h = String(a.text ?? ""), m = h.replace(/\s+/g, " ").trim(), p = {};
    h.trim() !== m && h.length <= 4e3 && (p.text = h.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (p.shape = a.shape);
    for (const y of ["width", "height"]) Number.isFinite(a[y]) && a[y] >= 10 && a[y] <= 4e3 && (p[y] = Math.round(a[y]));
    if (_r(a.image)) {
      p.image = { src: a.image };
      for (const [y, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (p.image[y] = a[v]);
    }
    a.link?.data && ls({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (p.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const g = Sa(s);
    return { id: s.id, label: m, ...c ? { look: c } : {}, ...Object.keys(p).length ? { asNote: p } : {}, ...g.length ? { lines: g } : {} };
  }
  function Sa(s) {
    const a = /* @__PURE__ */ new Map(), c = (h) => typeof h == "string" && !!H.get(h) && H.get(h) === e.nodes.one(h);
    for (const h of s.relationships?.getAssociations?.() ?? [])
      (h.targetPoint || !c(h.childId)) && a.set(h.id, Cn(h));
    for (const h of e.nodes?.allNodes ?? [])
      if (!(h === s || c(h.id)))
        for (const m of h.relationships?.getAssociations?.() ?? [])
          m.childId === s.id && !m.targetPoint && a.set(m.id, Cn(m));
    for (const h of yr(o, s.id)) a.set(h.id, h);
    return [...a.values()];
  }
  function gi(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Ca(s, a) {
    for (const { node: p } of s) {
      const g = An(p);
      if (g) return g;
    }
    const c = o.lanes.find((p) => p.id === a), h = yt(o, a);
    if (c.capacity !== void 0 && !c.station && h + s.length > c.capacity) {
      const p = c.capacity - h;
      return p > 0 ? `It has room for ${p} more ${p === 1 ? "card" : "cards"}.` : `It already holds ${h} of ${c.capacity} ${c.capacity === 1 ? "card" : "cards"}.`;
    }
    let m = o;
    for (const { offer: p } of s) {
      const g = zt(m, a, p);
      if (g) return g;
      m = _n(m, a, p);
    }
    return null;
  }
  function An(s) {
    if (s.options?.image && !_r(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !ls({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Oa(s) ? pr : null;
  }
  function Xt(s) {
    return !!s && H.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Oa(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && Xt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !Xt(a))) {
        for (const c of a.relationships?.getAssociations?.() ?? []) if (c.childId === s.id && !c.targetPoint) return !0;
      }
    return !1;
  }
  const Ho = (s) => s || "This note", ae = (s) => s.label || "The empty card", yi = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : ad[a] ?? "shape";
  }, Go = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, ki = (s) => {
    const a = s.flatMap((c) => {
      const h = yi(c.asNote?.shape);
      return h ? [{ card: c, word: h }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: c } = a[0];
      return c === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Go(c)}: drag it off the board to get its ${c} back.`;
    }
    return " " + a.map(({ card: c, word: h }) => h === "shape" ? `${ae(c)} had its own shape` : `${ae(c)} was ${Go(h)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, La = (s) => {
    const a = yi(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${Go(a)} again.` : "";
  };
  function Sn() {
    return !q && !Y && !C && !rt() && !O && Ld(o);
  }
  function Cn(s) {
    const a = { id: s.id, parentId: s.parentId, childId: s.childId };
    for (const h of [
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
      const m = s[h];
      m != null && m !== "" && (a[h] = m);
    }
    for (const h of ["sourceAnchor", "targetAnchor"]) {
      const m = s[h];
      m && Number.isFinite(m.x) && Number.isFinite(m.y) && (a[h] = { x: m.x, y: m.y });
    }
    const c = s.targetPoint;
    return c && Number.isFinite(c.x) && Number.isFinite(c.y) && (a.targetPoint = { x: c.x, y: c.y }, delete a.targetAnchor), a;
  }
  function bi(s, a) {
    const c = { ...s };
    return c.showParentArrow = a.showChildArrow ?? !0, c.showChildArrow = a.showParentArrow ?? !1, delete c.sourceAnchor, delete c.targetAnchor, a.targetAnchor && (c.sourceAnchor = a.targetAnchor), a.sourceAnchor && (c.targetAnchor = a.sourceAnchor), c;
  }
  function vi(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (H.get(s.id) === s) {
      const a = ye(s.id);
      return a?.kind === "card" && o.cards.some((c) => c.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || Xt(s) ? null : s.id;
  }
  function Ko(s, a) {
    if (s.cards.some((h) => h.id === a)) {
      const h = H.get(ue(ne.card(a)));
      return h?.relationships && h.svgGroup ? h : null;
    }
    const c = e.nodes.one(a);
    return c && H.get(a) !== c && !Xt(c) && c.svgGroup ? c : null;
  }
  function xi(s) {
    const a = [];
    for (const c of s) {
      const h = e.nodes.one(c.parentId);
      if (!h?.relationships || H.get(h.id) === h || h.relationships.hasAssociationId?.(c.id)) continue;
      if (c.targetPoint) {
        const g = h.relationships.addFloatingAssociation(c.targetPoint, En(c));
        a.push({ type: "addRelationship", data: { ...g } });
        continue;
      }
      const m = e.nodes.one(c.childId);
      if (!m || H.get(m.id) === m) continue;
      const p = h.relationships.addAssociation(m, En(c));
      a.push({ type: "addRelationship", data: { ...p } });
    }
    return a;
  }
  function Ma(s) {
    const a = /* @__PURE__ */ new Set();
    for (const c of s.lines ?? []) {
      if (c.targetPoint) {
        const z = Ko(s, c.parentId);
        if (!z || H.get(z.id) !== z) continue;
        const X = { ...c, parentId: z.id }, j = JSON.stringify(X);
        a.add(c.id);
        const B = _e.get(c.id);
        if (B && B.key === j && B.holder === z && !B.other && z.relationships.hasAssociationId?.(c.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(c.id), z.relationships.addFloatingAssociation(c.targetPoint, En(X)), _e.set(c.id, { holder: z, other: null, swapped: !1, key: j });
        continue;
      }
      const h = Ko(s, c.parentId), m = Ko(s, c.childId);
      if (!h || !m || h === m) continue;
      const p = H.get(h.id) !== h, g = p ? m : h, y = p ? h : m, v = p ? bi({ ...c, parentId: g.id, childId: y.id }, c) : { ...c, parentId: g.id, childId: y.id }, M = JSON.stringify(v);
      a.add(c.id);
      const T = _e.get(c.id);
      T && T.key === M && T.holder === g && T.other === y && g.relationships.hasAssociationId?.(c.id) || (T && e.nodes.one(T.holder.id) === T.holder && T.holder.relationships?.removeAssociation?.(c.id), g.relationships.addAssociation(y, En(v)), _e.set(c.id, { holder: g, other: y, swapped: p, key: M }));
    }
    for (const [c, h] of [..._e])
      a.has(c) || (e.nodes.one(h.holder.id) === h.holder && h.holder.relationships?.hasAssociationId?.(c) && h.holder.relationships.removeAssociation(c), _e.delete(c));
  }
  function to(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, c = s.id ?? s.childId;
    !a?.relationships || !c || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(c) || !s.id) && a.relationships.removeAssociation(c);
    });
  }
  let On = null;
  function Ta(s, a) {
    if (s === "addRelationship") {
      if (_e.get(a?.id)?.holder.id === a?.parentId) return;
      const c = !!a?.targetPoint, h = e.nodes.one(a?.parentId), m = c ? null : e.nodes.one(a?.childId), p = vi(h), g = c ? null : vi(m);
      if (Xt(h)) return;
      const y = On?.lineId === a?.id ? o.lines?.find((X) => X.id === a?.id) : void 0;
      y && (On = null);
      const v = (X) => {
        to(a), y && Q(C ?? o), e.announce?.(X), V(n.onRefuse, { reason: X, laneId: null });
      };
      if (!Sn()) {
        to(a), y && Q(C ?? o);
        return;
      }
      if (Xt(m)) return v(pr);
      if (!p || !g && !c) return v(y ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const M = c ? String(a.childId) : g;
      if (y) {
        const X = o.cards.some((re) => re.id === p), j = !c && o.cards.some((re) => re.id === g);
        if (!X && !j) return Rt({ remove: y.id });
        const B = { ...Cn(a), id: y.id, parentId: p, childId: M }, R = Wn(o, B);
        if (R) return v(R);
        to(a), Rt({ set: B });
        return;
      }
      const T = ta(o, p, M, Cn(a)), z = Wn(o, T);
      if (z) return v(z);
      to(a), Rt({ set: T });
      return;
    }
    if (s === "removeRelationship") {
      const c = [..._e].find(([m, p]) => (m === a?.id || !a?.id && p.other?.id === a?.childId) && p.holder.id === a?.parentId)?.[0];
      if (!c) return;
      const h = _e.get(c);
      if (_e.delete(c), e.nodes.one(h.holder.id) !== h.holder || h.other && e.nodes.one(h.other.id) !== h.other || !Sn())
        return Sn() || q ? void 0 : Q(C ?? o);
      On = { lineId: c }, queueMicrotask(() => {
        q || On?.lineId !== c || (On = null, Rt({ remove: c }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const c of Array.isArray(a) ? a : [a]) {
        const h = [..._e].find(([T, z]) => T === c?.associationId && z.holder.id === c?.id);
        if (!h) continue;
        const [m, p] = h, g = o.lines?.find((T) => T.id === m), y = p.holder.relationships?.getAssociations?.().find((T) => T.id === m);
        if (!g || !y) continue;
        if (!Sn()) {
          Q(C ?? o);
          continue;
        }
        const v = Cn(y), M = p.swapped ? bi({ ...v, id: g.id, parentId: g.parentId, childId: g.childId }, v) : { ...v, id: g.id, parentId: g.parentId, childId: g.childId };
        JSON.stringify($a(M)) !== JSON.stringify(g) && (_e.set(m, { ...p, key: "" }), Rt({ set: M }));
      }
  }
  function $a(s) {
    return bo({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Rt(s) {
    const a = o.lines?.find((y) => y.id === ("set" in s ? s.set.id : s.remove)), c = "set" in s ? bo(o, s.set) : fs(o, s.remove);
    if (!c || c === o) return;
    e.beginHostStep?.(), o = c, e.endHostStep?.(), Q(C ?? o);
    const h = "set" in s ? s.set : a, m = [h.parentId, h.childId].map((y) => o.cards.find((v) => v.id === y)?.label ?? e.nodes.one(y)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), p = (y) => m[y] || (y === 1 && h.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${p(0)} to ${p(1)} changed.` : h.targetPoint ? `${p(0)} has a line to a point on the canvas.` : `${p(0)} is joined to ${p(1)}.` : `The line from ${p(0)} to ${p(1)} was taken away.`);
    const g = V(n.onChange, Ye(o), { line: s });
    mr(g, () => {
      if (q || o !== c) return;
      const y = a ? bo(o, a) : "set" in s ? fs(o, s.set.id) : null;
      y && (o = y, Q(C ?? o));
    });
  }
  function Ea(s) {
    const a = new Map(s.map((h) => [h.id, h])), c = new Map((o.lines ?? []).map((h) => [h.id, h]));
    for (const h of c.keys()) a.has(h) || Rt({ remove: h });
    for (const [h, m] of a)
      JSON.stringify(c.get(h)) !== JSON.stringify(m) && Wn(o, m) === null && Rt({ set: m });
  }
  function Uo(s, a) {
    let c = o;
    const h = /* @__PURE__ */ new Map(), m = s.map(({ node: v, offer: M, from: T }) => {
      let z = M.lines;
      for (const [B, R] of h) z = nn(z, B, R);
      c = _n(c, a, { ...M, ...z ? { lines: z } : {} });
      const X = c.cards[c.cards.length - 1];
      X.id !== v.id && h.set(v.id, X.id);
      const j = { ...v.options ?? {}, ...T ? { x: T.x, y: T.y } : {} };
      return { node: v, card: X, kept: j, lines: nn(z ?? [], v.id, X.id), under: M.under, day: M.day };
    });
    e.beginHostStep?.(), o = c;
    let p = o;
    for (const { node: v, card: M } of m)
      M.id !== v.id && he.set(v.id, M.id), Oe.set(ue(ne.card(M.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Vt(() => e.removeNode(v.id));
    e.endHostStep?.(), Q(o), Na(ue(ne.card(m[0].card.id)));
    const g = m.length === 1 && cs(o, m[0].card) === "" && m[0].card.label ? m[0].card : null;
    g && Ra(ue(ne.card(g.id)), g.label);
    const y = o.lanes.find((v) => v.id === a);
    e.announce?.(m.length === 1 ? `${ae(m[0].card)} is now a card in ${y.label}. ${Ct(o, a)}.${ki([m[0].card])}` : `${gi(m.map(({ card: v }) => ae(v)))} are now cards in ${y.label}. ${Ct(o, a)}.${ki(m.map(({ card: v }) => v))}`);
    for (const { node: v, card: M, kept: T, lines: z, under: X, day: j } of m) {
      const B = { cardId: M.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: qr(o, M),
        ...X && { under: X },
        ...j !== void 0 && { day: j },
        ...M.look ? { look: M.look } : {},
        ...M.asNote ? { asNote: M.asNote } : {},
        ...z.length ? { lines: z } : {}
      } }, R = () => {
        o !== p || !o.cards.some((Le) => Le.id === M.id) || (o = ce({ ...o, cards: o.cards.filter((Le) => Le.id !== M.id), lines: nn(o.lines, M.id, v.id) }), p = o, Q(o));
      }, re = V(n.onChange, Ye(o), B);
      e.holdTrade?.(v.id, re), Ai(re, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!q) {
          if (R(), !e.nodes.one(T.id)) {
            e.beginHostStep?.();
            const Le = Vt(() => e.addNode({ ...T }));
            Le && (Le.announcedByCreator = !0), e.endHostStep?.();
            const je = nn(z, M.id, v.id).filter((ke) => !o.cards.some((It) => It.id === ke.parentId || It.id === ke.childId));
            Le?.ready?.then?.(() => {
              q || Vt(() => xi(je));
            });
          }
          e.announce?.(`${ae(M)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        q || (R(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${ae(M)} on the board first.`));
      });
    }
  }
  function Ii(s, a) {
    const c = o.cards.find((T) => T.id === s), h = Te.get(ue(ne.card(s))) ?? {}, m = js(c), p = e.nodes.one(m) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : m, g = (pn.cornerRadius ?? 0) > 0, y = c.asNote, v = cs(o, c), M = {
      id: p,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: y?.width ?? h.width ?? 228,
      height: y?.height ?? h.height ?? 76,
      text: v,
      shape: y?.shape ?? (g ? "roundedrectangle" : "rectangle"),
      backgroundColor: c.look?.backgroundColor ?? h.backgroundColor,
      fontColor: c.look?.textColor ?? h.foregroundColor,
      fontSize: c.look?.fontSize ?? h.fontSize,
      borderColor: c.look?.borderColor ?? h.borderColor,
      borderWidth: c.look?.borderWidth ?? h.borderWidth,
      ...c.look?.fontFamily ?? h.fontFamily ? { fontFamily: c.look?.fontFamily ?? h.fontFamily } : {}
    };
    y?.image && Object.assign(M, {
      image: y.image.src,
      ...y.image.width ? { imageOrigWidth: y.image.width } : {},
      ...y.image.height ? { imageOrigHeight: y.image.height } : {}
    }), y?.link && (M.link = { ...y.link });
    for (const T of Object.keys(M)) M[T] === void 0 && delete M[T];
    return { id: p, note: M };
  }
  function no(s, a, c = "", h = !1) {
    const m = o.cards.find((ke) => ke.id === s), p = o.lanes.find((ke) => ke.id === m.laneId), g = o.cards.findIndex((ke) => ke.id === s), y = o.cards.slice(g + 1).find((ke) => ke.laneId === m.laneId)?.id, { id: v, note: M } = Ii(s, a), T = m.asNote, z = yr(o, s), { leave: X } = Ed(o, s, v), j = us(o, s, v);
    e.beginHostStep?.(), o = j;
    const B = o;
    v !== s ? he.set(v, s) : he.delete(v);
    const R = Vt(() => e.addNode(M));
    R && (R.announcedByCreator = !0), e.endHostStep?.(), Q(o);
    const re = Promise.resolve(R?.ready).then(() => q || !R || e.nodes.one(v) !== R ? [] : Vt(() => xi(X))).catch(() => []);
    R?.ready?.then?.(() => {
      if (q || e.nodes.one(v) !== R) return;
      const ke = () => e.selectNodes?.([R]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(ke) : ke();
    }), h || e.announce?.(`${ae(m)} is now a note on the canvas.${c} ${p.label}: ${Ct(o, p.id)}.${La(T?.shape)}`);
    const Le = () => {
      e.nodes.one(v) === R && (e.beginHostStep?.(), Vt(() => e.removeNode(v)), e.endHostStep?.());
    }, je = V(n.onChange, Ye(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, je), Ai(je, () => {
      re.then((ke) => {
        R && e.nodes.one(v) === R && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: dr(R.options) } }, ...ke]);
      });
    }, () => {
      if (!q) {
        if (Le(), o === B && !o.cards.some((ke) => ke.id === s)) {
          const ke = {
            id: s,
            label: m.label,
            ...m.look ? { look: m.look } : {},
            ...m.asNote ? { asNote: m.asNote } : {},
            ...z.length ? { lines: z } : {}
          }, It = _n(o, m.laneId, ke, y);
          It && (o = It, Q(o));
        }
        e.announce?.(`${ae(m)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      q || (Le(), e.keepTrade?.(v), e.announce?.(`Someone else took ${ae(m)} off the lanes first.`));
    }), { added: R, answer: je };
  }
  function Pa(s, a, c) {
    const h = c.map((v) => v.id), m = h.indexOf(a), p = s.cards.find((v) => v.id === a);
    if (m < 0 || !p) return s;
    const g = s.cards.filter((v) => v !== p), y = g.findIndex((v) => h.indexOf(v.id) > m);
    return g.splice(y < 0 ? g.length : y, 0, p), ce({ ...s, cards: g });
  }
  function Na(s) {
    Je = Je.then(() => {
      const a = H.get(s);
      if (q || !a) return;
      const c = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
    });
  }
  function Ra(s, a) {
    Je = Je.then(() => {
      const c = H.get(s);
      q || Y || O || !c?.editor?.startInline || c.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Vt(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function Ai(s, a, c, h) {
    if (!s || typeof s.then != "function") return a();
    const m = s.then((p) => {
      p === !0 ? a() : p === !1 ? c() : p === "taken" && h();
    }, () => c());
    e.holdUntil?.(m);
  }
  function Ln(s, a, c, h) {
    if (!n.confirmOverride || Y || C || rt() || O) return;
    const m = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, p = (j, B) => {
      if (!h) {
        const re = Hn(j, s, a, B);
        return re && { next: re };
      }
      const R = et(j, [{ ...h.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in R ? null : { next: R.workshop, said: R.report.edits.map((re) => re.said).join(" ") };
    }, g = p(o, m);
    if (!g) return;
    const y = o.cards.find((j) => j.id === s), v = o.lanes.find((j) => j.id === a);
    if (!y) return;
    const M = g.next.cards.find((j) => j.id === s)?.override?.sentence ?? c, T = h?.to ?? (h && i?.overrideWords?.(o, h.edit));
    let z;
    const X = { cardId: s, laneId: a, card: y.label, lane: v?.label ?? "", reason: M, ...T && { to: T } };
    try {
      z = n.confirmOverride(X);
    } catch (j) {
      console.error("WORKSHOP: confirmOverride threw", j);
      return;
    }
    Promise.resolve(z).then((j) => {
      if (j !== !0 || q || Y || C || rt()) return;
      const B = o.cards.find((Le) => Le.id === s), R = B && p(o, { by: V(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !R) {
        e.announce?.(`${B ? ae(B) : "That card"} can't be moved ${T ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = R.next, Q(o), e.announce?.(R.said ?? `${ae(B)} moved to ${v?.label ?? ""} anyway. ${M}`);
      const re = o.cards.find((Le) => Le.id === s)?.laneId ?? a;
      V(n.onChange, Ye(o), { cardId: s, laneId: re, override: !0, reason: M, ...h && { edits: [{ ...h.edit, override: !0 }] } });
    }, () => {
    });
  }
  function _a(s, a, c) {
    ve(!1), Ie = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => ve(), 1500) }, Q(o, { skip: a.cardId });
    const h = o.lanes.find((m) => m.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${c ?? "to " + (h?.label ?? "that lane")}. ${a.reason}`), V(n.onRefuse, a);
  }
  function ve(s = !0) {
    Ie && (clearTimeout(Ie.timer), Ie = null, s && !q && ut());
  }
  function ut() {
    Q(F && F.outcome.kind === "candidate" ? F.outcome.next : U?.next ?? C ?? o, { skip: F?.cardId });
  }
  function oo(s, a = !1) {
    const c = o.cards.find((h) => h.id === s)?.label ?? "";
    return a ? c : te.get(s) || c;
  }
  const ft = /* @__PURE__ */ new Map();
  function Yo(s) {
    const a = Hi(s), c = new Set(q ? [] : a?.notes ?? []), h = O || Y, m = a && a.after !== "answer" || s.kind === "axis" ? le().revealDue(s, a?.after, !!K) : Is(s), p = [];
    for (const y of /* @__PURE__ */ new Set([...ft.keys(), ...c])) {
      const v = e.nodes?.one?.(y);
      if (!v) {
        c.has(y) || ft.delete(y);
        continue;
      }
      const M = c.has(y) ? h ? m ? 1 : 0 : 0.55 : 1, T = ft.get(y) ?? 1;
      M !== T && (v.setNoteOpacity?.(M, { duration: T === 0 && M === 1 && !Pn() ? 420 : 0 }), T === 0 && M === 1 && p.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", c.has(y)), c.has(y) ? ft.set(y, M) : ft.delete(y);
    }
    const g = p.filter(Boolean).join(" ");
    g && e.announce?.("Revealed: " + g);
  }
  function Si(s) {
    const a = tr(s, Qo()), c = new Map(a.map((g) => [g.options.id, g.options]));
    if (O) for (const g of fo(s).keys()) {
      const y = c.get(ne.card(g));
      if (!y) continue;
      const v = te.get(g);
      if (y.text = oo(g), y.textYAlign = v ? "top" : "middle", y.textXAlign = v ? "left" : "center", !v) {
        y.textOpacity = 0.62;
        continue;
      }
      delete y.textOpacity;
      const M = s.cards.find((Ue) => Ue.id === g), T = s.cards.filter((Ue) => Ue.laneId === M?.laneId), z = Math.max(13, Math.min(Number(y.fontSize) || 15, ge.writeCardHeight ? 20 : 15)), X = Number(y.width) || 0, j = Number(y.height) || 0, B = Math.max(1, Math.floor((X - 24) / (z * 0.47))), R = v.split(/\s+/).reduce((Ue, $n) => {
        const or = Ue[Ue.length - 1];
        return or && (or + " " + $n).length <= B ? Ue[Ue.length - 1] = or + " " + $n : Ue.push($n), Ue;
      }, []).reduce((Ue, $n) => Ue + Math.max(1, Math.ceil($n.length / B)), 0), re = Math.ceil(R * z * 1.3 + 24);
      if (y.fontSize = z, re <= j || T[T.length - 1]?.id !== g) continue;
      const Le = (Ue) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(Ue ?? ""))?.[1] ?? 0);
      y.height = re, y.vectorPath && (y.vectorPath = wt(X, re, Le(y.vectorPath)));
      const je = M && c.get(ne.column(M.laneId));
      if (!je) continue;
      const ke = Number(y.yPos) + re + 10, It = Number(je.yPos);
      ke > It + Number(je.height) && (je.height = ke - It, je.vectorPath && (je.vectorPath = wt(Number(je.width), je.height, Le(je.vectorPath))));
    }
    const h = (g, y, v, M = !1) => {
      const T = c.get(ne.column(g));
      T && (T.borderColor = y, T.borderWidth = v, delete T.borderStyle);
      const z = M && c.get(ne.lane(g));
      z && (z.borderColor = y, z.borderWidth = v);
    }, m = F?.cardId ?? U?.cardId;
    De = /* @__PURE__ */ new Map();
    const p = !i?.dropTargets;
    if (m) {
      const g = o.cards.find((M) => M.id === m)?.laneId, y = wr(o, m);
      if (!i || i.laneCues)
        for (const M of y) M.id !== g && (h(M.id, os, 2), De.set(M.id, "open"));
      if (i?.laneCues) {
        for (const M of o.lanes) if (!y.includes(M)) {
          const T = c.get(ne.column(M.id));
          T && (T.backgroundColor = "#e9e8e2"), De.set(M.id, "closed");
        }
      }
      const v = F ? F.outcome : U?.laneId ? { kind: "candidate", laneId: U.laneId } : null;
      v?.kind === "candidate" && (p && h(v.laneId, ns, 3, !0), De.set(v.laneId, "over")), v?.kind === "refused" && (p && h(v.laneId, hr, 3), De.set(v.laneId, "refused"));
    }
    if (de && !m) {
      for (const g of de.open) g !== de.laneId && (h(g, os, 2), De.set(g, "open"));
      de.laneId && !de.refusal && (h(de.laneId, ns, 3, !0), De.set(de.laneId, "over")), de.laneId && de.refusal && (h(de.laneId, hr, 3), De.set(de.laneId, "refused"));
    }
    if (U?.laneId === null && U.spot) {
      const g = c.get(ne.card(U.cardId));
      g && (g.xPos = U.spot.x, g.yPos = U.spot.y);
    }
    if (Ie) {
      De.set(Ie.laneId, "refused"), h(Ie.laneId, hr, 3, !0);
      const g = c.get(ne.caption(Ie.laneId));
      if (g && (g.text = Ie.reason, g.foregroundColor = "#b42318", !i)) {
        const y = c.get(ne.column(Ie.laneId));
        y && (g.xPos = y.xPos + 6, g.width = y.width - 12, g.height = 30, g.vectorPath = wt(g.width, 30, 0), g.backgroundColor = "transparent");
      }
    }
    if (Fe = /* @__PURE__ */ new Set(), C && s === C) {
      const g = (v, M) => JSON.stringify(v) === JSON.stringify(M), y = (v) => {
        const M = c.get(v);
        M && (M.borderStyle = "dashed", M.borderColor = sd, M.borderWidth = 2, Fe.add(ue(v)));
      };
      for (const v of s.cards) g(v, o.cards.find((M) => M.id === v.id)) || y(ne.card(v.id));
      for (const v of s.lanes) g(v, o.lanes.find((M) => M.id === v.id)) || y(ne.lane(v.id));
    }
    for (const g of a) {
      g.options.id = ue(g.options.id);
      for (const y of g.relationships.associations)
        y.parentId = ue(y.parentId), y.childId = ue(y.childId);
    }
    return a;
  }
  function Qo() {
    return F || U ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function Ci(s, a) {
    const c = s?.svgGroup?.node;
    if (!c || typeof document > "u") return;
    let h = [...c.children].find((m) => m.hasAttribute("data-sb-hit"));
    if (!a.hitBox) {
      h?.remove();
      return;
    }
    h || (h = document.createElementNS("http://www.w3.org/2000/svg", "rect"), h.setAttribute("data-sb-hit", ""), h.setAttribute("fill", "transparent"), h.setAttribute("pointer-events", "all"), c.insertBefore(h, c.firstChild)), h.setAttribute("width", String(a.width)), h.setAttribute("height", String(a.height));
  }
  function Q(s, a = {}) {
    if (q) return;
    ge = a.layout ?? we, nt = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const c = Si(s), h = [];
    for (const { options: p } of c) {
      const g = p.id;
      if (H.has(g)) continue;
      const y = Oe.get(g);
      Oe.delete(g);
      const v = y && a.animate !== !1 && !Pn() ? { ...p, xPos: y.x, yPos: y.y } : p, M = e.nodes.add(_l(v));
      H.set(g, M), Te.set(g, { ...v }), M.ready && h.push(M.ready.then(() => {
        if (H.get(g) !== M) return;
        M.applyGovernance?.(), Ci(M, p), ii(g) && M.toBack?.(!1), ye(g)?.kind === "handle" && M.svgGroup?.front?.();
        const T = $i(nt?.model ?? s, g);
        T && M.svgGroup?.node?.setAttribute("aria-label", T);
      }).catch(() => {
      }));
    }
    const m = nt;
    Je = Promise.all([Je, ...h]).then(() => {
      q || nt !== m || Wa(Si(m.model), m);
    }).catch((p) => console.warn("WORKSHOP: could not draw the workshop", p));
  }
  function Wa(s, a) {
    const c = new Set(s.map((m) => m.options.id)), h = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [p, g] of [...H]) {
        if (c.has(p)) continue;
        for (const [v, M] of [...$e])
          M.parentId !== p && M.childId !== p || (M.parent.relationships?.removeAssociation(v), $e.delete(v));
        e.deselectNode?.(g), g.editor?.cancelInline?.(), H.delete(p), Te.delete(p);
        const y = Ee.get(p);
        y && (Ee.delete(p), Re.delete(y)), e.nodes.remove(p);
      }
      for (const { options: p } of s) {
        const g = p.id, y = H.get(g);
        if (!y?.svgGroup) continue;
        const v = Te.get(g) ?? {}, M = y.editor?.isInlineEditing?.();
        (p.fontSize !== v.fontSize || p.foregroundColor !== v.foregroundColor || p.fontWeight !== v.fontWeight || p.textOpacity !== v.textOpacity || p.textYAlign !== v.textYAlign || p.textXAlign !== v.textXAlign) && (y.options.fontSize = p.fontSize, y.options.fontColor = p.foregroundColor, y.options.fontWeight = p.fontWeight, p.textOpacity !== v.textOpacity && (y.options.textOpacity = p.textOpacity ?? 1), p.textYAlign !== v.textYAlign && (y.options.textYAlign = p.textYAlign), p.textXAlign !== v.textXAlign && (y.options.textXAlign = p.textXAlign ?? "center"), y.applyTextStyle?.()), (p.width !== v.width || p.height !== v.height || p.vectorPath && p.vectorPath !== v.vectorPath) && (p.vectorPath ? (y.options.width = p.width, y.options.height = p.height, y.setShape?.(y.options.shape, p.vectorPath), ii(g) && y.toBack?.(!1)) : y.setSize?.(p.width, p.height)), p.text !== v.text && !M && y.setText?.(p.text), p.backgroundColor !== v.backgroundColor && y.setColors?.(p.backgroundColor), (p.borderColor !== v.borderColor || p.borderWidth !== v.borderWidth || p.borderStyle !== v.borderStyle) && (y.options.borderColor = p.borderColor, y.options.borderWidth = p.borderWidth, y.options.borderStyle = p.borderStyle, y.applyBorder?.());
        const T = p.xPos !== v.xPos || p.yPos !== v.yPos || Math.abs((y.options.x ?? 0) - p.xPos) > 0.5 || Math.abs((y.options.y ?? 0) - p.yPos) > 0.5;
        if (g !== (a.skip && ue(ne.card(a.skip))) && g !== (a.grip && ue(a.grip)) && T) {
          const j = a.animate && !Pn() ? 180 : 0, B = h.includes(y) ? () => {
            !q && H.get(g) === y && (e.getSelectedNodes?.() ?? []).includes(y) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && j && h.length === 1 && y.resizeRotate?.disable?.(), y.position(p.xPos, p.yPos, B, void 0, j);
        }
        const z = $i(a.model, g);
        z && y.svgGroup.node.getAttribute("aria-label") !== z && y.svgGroup.node.setAttribute("aria-label", z), Fe.has(g) ? y.svgGroup.node.setAttribute("data-workshop-proposed", "") : y.svgGroup.node.removeAttribute("data-workshop-proposed"), y.svgGroup.node.toggleAttribute?.("data-workshop-focused", He), y.svgGroup.node.toggleAttribute?.("data-workshop-draft", N);
        const X = ye(g);
        if (X?.kind === "column") {
          const j = De.get(X.key);
          j ? y.svgGroup.node.setAttribute("data-workshop-drop", j) : y.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        X?.kind === "handle" && y.svgGroup.front?.(), Ci(y, p), Te.set(g, { ...p });
      }
      const m = /* @__PURE__ */ new Map();
      for (const p of s) for (const g of p.relationships.associations) m.set(g.id, g);
      for (const [p, g] of [...$e])
        m.has(p) && H.get(g.parentId) === g.parent && H.get(g.childId) === g.child || (g.parent.relationships?.removeAssociation(p), $e.delete(p));
      for (const [p, g] of m) {
        if ($e.has(p)) continue;
        const y = H.get(g.parentId), v = H.get(g.childId);
        !y?.relationships || !v?.svgGroup || (y.relationships.addAssociation(v, En(g)), $e.set(p, { parentId: g.parentId, childId: g.childId, parent: y, child: v }));
      }
      Ma(a.model);
    }), xt(a.model), yn(), Mn = a.model, Zo(), Yo(a.model), e.notifyNodeChanged?.();
  }
  let Mn = null;
  function Tn() {
    return !!ge.narrow || ge.lanesPerRow === 1;
  }
  function Jo() {
    let s;
    try {
      s = Ud(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: ge, focused: He, draft: N, scale: k, tagScale: b, narrow: Tn(), room: s, ...$ && { lesson: $ } };
  }
  function Oi() {
    if (x === 1) return [1, 1];
    const s = ro(), a = Math.min(x, go(s));
    return [a, Math.round(yo(s, Tn() && !N, a) * 20) / 20];
  }
  function Zo() {
    if (!f || q) return;
    [k, b] = Oi();
    const s = Mn ?? o, a = i ? i.places(s, ge) : lt(s, { layout: ge }), c = i || s.lanes[0]?.station ? void 0 : a.places;
    let h = null;
    for (const g of H.values()) {
      const y = g.svgGroup?.node;
      y?.parentNode && (!h || y.compareDocumentPosition(h) & 4) && (h = y);
    }
    f.draw({
      board: s,
      scope: r,
      origin: ee,
      size: { width: a.width, height: a.height },
      ...Jo(),
      places: c,
      under: h,
      maxScale: x,
      ...n.onFocusDone && { onDone: () => V(n.onFocusDone) }
    });
    const m = i ? $l(a.parts, a.width, a.height).places : void 0;
    zo = { places: c?.map((g) => ({ ...g, ...ca(s, g, pn) })) ?? m, width: a.width, height: a.height }, en();
  }
  function za() {
    return (q ? [] : e.getSelectedNodes?.() ?? []).some((a) => H.get(a.id) === a);
  }
  function en() {
    const s = zs, a = Mn ?? o;
    if (!!!(s && zo && !q && !Y && !N && !L && !C && !O && Yn !== "off" && (Yn === "always" || He || za()))) {
      Nt?.remove(), Nt = null;
      return;
    }
    let h;
    try {
      h = s.controls(a, zo, { scale: Math.min(2, k), finger: Tn() });
    } catch {
      h = [];
    }
    Nt ? Nt.update(h, ee) : Nt = s.draw(e, r ?? "main", h, {
      origin: ee,
      announce: (m) => e.announce?.(m),
      onRuleEdit: (m, p) => {
        if (q || Y || !n.onRuleEdit) return !1;
        const g = V(n.onRuleEdit, m, p);
        return g instanceof Promise ? g.then(Boolean, () => !1) : !!g;
      }
    });
  }
  function ja() {
    const s = e.canvas?.node, a = Oi;
    if ([k, b] = a(), x === 1 || !f || !s || typeof MutationObserver > "u") return;
    let c = null;
    const h = new MutationObserver(() => {
      c && clearTimeout(c), c = setTimeout(() => {
        c = null;
        const [m, p] = a();
        q || m === k && p === b || (k = m, b = p, Zo());
      }, 120);
    });
    h.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), w = () => {
      h.disconnect(), c && clearTimeout(c);
    };
  }
  let ze = null;
  function Li(s) {
    const a = ye(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Ge(s)) ?? null : null;
  }
  function Mi() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (F) return F.cardId;
    if (Vn) return Vn;
    const s = q ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && H.get(s[0].id) === s[0] ? Li(s[0].id) : null;
  }
  let Xo = null;
  function Ti() {
    q || !u || !ze || Mi() !== Xo && xt(ze);
  }
  function xt(s) {
    if (u) {
      ze = s, Xo = Mi();
      const a = o.lanes.map((m) => H.get(ue(ne.column(m.id)))?.svgGroup?.node).reduce((m, p) => p && (!m || m.compareDocumentPosition(p) & 4) ? p : m, null), c = e.canvas?.viewbox?.(), h = c && [c.x, c.y, c.width, c.height].every(Number.isFinite) ? { x: c.x - ee.x, y: c.y - ee.y, width: c.width, height: c.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: ee,
        layout: ge,
        above: a,
        view: h,
        announce: (m) => e.announce?.(m),
        focus: Xo,
        boardFocused: He,
        picked: A,
        onPick: Fa,
        gripSize: mn,
        release: K,
        earlier: P,
        answering: O,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : F?.outcome.kind === "candidate" && F.outcome.said ? { name: "card-" + F.cardId, text: F.outcome.said } : !I && Pe ? { name: Pe.name, text: Pe.reason } : null,
        refused: !!I?.last?.refusal || !I && !!Pe,
        onUnlink: (m, p) => {
          if (Y || C || F || I || rt()) return;
          const g = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: p }, to: { id: m } } : { kind: "unlink_tasks", card: { id: m }, waitsOn: { id: p } }, y = et(o, [g]);
          "refused" in y ? e.announce?.(y.refused.reason) : so(y.workshop, o.lanes[0]?.station ? { laneId: p } : { cardId: m });
        }
      });
    }
  }
  function Ze(s) {
    return { x: s.x - ee.x, y: s.y - ee.y };
  }
  function Vo(s, a) {
    const c = i?.noteDay?.(o, Ze(a), ge);
    return typeof c == "number" && Number.isFinite(c) && (s.day = c), s;
  }
  function er(s, a) {
    const c = i?.noteCell?.(o, Ze(a), ge);
    return c ? s.cell = c : delete s.cell, s;
  }
  function ht(s) {
    return i ? i.places(s, ge) : { ...lt(s, { layout: we }), parts: [] };
  }
  function qa(s, a) {
    const c = i.places(s, ge).parts.find((h) => h.name === a);
    return c ? { x: c.x, y: c.y, width: c.width, height: c.height } : void 0;
  }
  function ro() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function Ba() {
    Qn?.(), Qn = null, mn = fr(ro());
    const s = e.canvas?.node;
    if (!io() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const c = () => {
      if (a = null, q || !io()) return;
      if (I || F) {
        a = setTimeout(c, 250);
        return;
      }
      const m = fr(ro());
      Math.abs(m - mn) < 2 || (mn = m, Q(C ?? o));
    }, h = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(c, 200);
    });
    h.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), Qn = () => {
      h.disconnect(), a && clearTimeout(a);
    };
  }
  function io() {
    return !i && !!o.lanes[0]?.station && He && !Y && !C && !rt();
  }
  function Da(s) {
    const a = Ns(s);
    if (!a || !io()) return null;
    const c = o;
    return (h) => {
      const m = td(c, h), p = od(c, a, a.kind === "link" && m === a.from ? null : m);
      return p.next ? { next: p.next } : { next: c, clampedReason: p.refusal, refusal: p.refusal };
    };
  }
  function Fa(s) {
    if (q || He) return;
    const a = e.getSelectedNodes?.() ?? [];
    E = new Set(a.map((p) => p.id)), A = s, a.length && e.clearSelection?.(), ze && xt(ze), Zt();
    const [c, h] = s.split(">"), m = (p) => o.lanes.find((g) => g.id === p)?.label ?? p;
    e.announce?.(`Path from ${m(c)} to ${m(h)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function tr(s, a) {
    if (!i) {
      const c = Kd(s, { native: !0, origin: ee, rows: a, layout: we, style: pn }).nodes;
      return io() ? [...c, ...Ws(o, ee, mn)] : c;
    }
    return i.notes(s, ge, ee, pn);
  }
  function so(s, a, c) {
    const h = i ? i.editsBetween(o, s) : rd(o, s);
    if (!h.length) return !1;
    const m = et(o, h);
    return "refused" in m ? (e.announce?.(m.refused.reason), V(n.onRefuse, { ...a, laneId: m.refused.laneId, reason: m.refused.reason }), !1) : (o = m.workshop, Q(o, { skip: c }), e.announce?.(m.report.edits.map((p) => p.said).join(" ")), V(n.onChange, Ye(o), { ...a, edits: h }), !0);
  }
  function $i(s, a) {
    const c = ye(a);
    if (c?.kind === "lane" || c?.kind === "caption") {
      if (c.kind === "caption" && s.lanes.some((m) => m.station)) return null;
      const h = s.lanes.find((m) => m.id === c.key);
      return h ? `${h.label}, ${Ct(s, h.id)}` : null;
    }
    if (c?.kind === "card") {
      const h = s.cards.find((g) => g.id === c.key), m = h && i?.cardName?.(s, h.id);
      if (m) return m;
      const p = h && s.lanes.find((g) => g.id === h.laneId);
      return h && p ? `${h.label || "Empty card"}, in ${p.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return c?.kind === "handle" ? i ? i.label?.(s, Ge(a)) ?? null : nd(s, Ge(a)) : null;
  }
  function nr(s, a) {
    const c = tr(s).find((h) => h.options.id === a)?.options;
    return c ? { x: c.xPos, y: c.yPos } : null;
  }
  function _t() {
    (F || I) && e.cancelGovernedDrag?.("host"), F = null, I = null, U && (U = null, V(n.onPreview, null)), ve(!1);
  }
  return {
    toCanvas(s) {
      if (q || Y || rt() || O) return "This workshop is view-only here.";
      if (!o.cards.some((p) => p.id === s)) return "That card is no longer on the board.";
      const a = ko(o, s);
      if (a) return a;
      U && vt(), C && (_t(), C = null, Q(o), e.refreshGovernance?.());
      const { width: c } = ht(o), h = H.get(ue(ne.card(s)))?.options, m = o.cards.find((p) => p.id === s);
      return no(s, wn({
        x: ee.x + c + 32,
        y: h?.y ?? ee.y,
        width: m?.asNote?.width ?? h?.width ?? 228,
        height: m?.asNote?.height ?? h?.height ?? 76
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
      const { width: s, height: a } = ht(o);
      return { x: ee.x, y: ee.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = ht(o);
      if (!f) return { x: ee.x, y: ee.y, width: s, height: a };
      const c = Tr(o, { width: s, height: a }, { ...Jo(), scale: 1, tagScale: yo(1, Tn() && !N) });
      return { x: ee.x + c.x, y: ee.y + c.y, width: c.width, height: c.height };
    },
    frameAt(s) {
      const { width: a, height: c } = ht(o);
      if (!f) return { x: ee.x, y: ee.y, width: a, height: c };
      const h = Math.min(x, go(s)), m = Tr(o, { width: a, height: c }, { ...Jo(), scale: h, tagScale: x === 1 ? 1 : Math.round(yo(s, Tn() && !N, h) * 20) / 20 });
      return { x: ee.x + m.x, y: ee.y + m.y, width: m.width, height: m.height };
    },
    get focused() {
      return He;
    },
    setRelease(s) {
      q || (K = s ?? null, Yo(Mn ?? o), ze && xt(ze));
    },
    setEarlier(s) {
      q || (P = s ?? null, ze && xt(ze));
    },
    setFocused(s) {
      if (q) return;
      const a = He;
      He = !!s;
      for (const c of H.values()) c.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", He);
      a !== He && (A && (A = null, queueMicrotask(Zt)), !i && o.lanes[0]?.station ? (_t(), Ba(), Q(C ?? o)) : ze && xt(ze), Zo());
    },
    pulse() {
      return !q && !!f?.pulse();
    },
    get written() {
      return Object.fromEntries(te);
    },
    setControls(s) {
      q || (Yn = s === "always" || s === "selected" ? s : "off", en());
    },
    setLayout(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = as(s, $);
      i ? i.places(o, a) : lt(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(we) && (_t(), we = a, Q(C ?? o));
    },
    whenDrawn: () => Je,
    update(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = ce(s);
      _t(), o = a;
      const c = Y;
      Y = S || d(o), Q(C ?? o), Y !== c && e.refreshGovernance?.();
    },
    preview(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = s ? ce(s) : null;
      _t(), C = a, en(), Q(C ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const c = o.lanes.find((h) => h.id === s);
      q || !c || (ve(!1), Ie = { laneId: s, reason: a, timer: setTimeout(() => ve(), 1500) }, ut(), e.announce?.(`${c.label}: ${a}`));
    },
    setReadOnly(s) {
      S = !!s;
      const a = S || d(o);
      q || Y === a || (_t(), Y = a, en(), Q(C ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!q) {
        _t(), q = !0, Rn.get(e)?.delete(Do), Qn?.(), w?.(), f?.destroy(), Pr.delete(ri), Nt?.remove(), Nt = null, Pe && clearTimeout(Pe.timer), e.element?.removeEventListener?.("pointerdown", ui, !0), e.element?.removeEventListener?.("pointermove", si), e.element?.removeEventListener?.("focusin", ai), e.element?.removeEventListener?.("focusout", li), e.element?.ownerDocument?.removeEventListener?.("keydown", di), bn && cancelAnimationFrame(bn), ie = null, jo.destroy(), ot && clearTimeout(ot), e.element?.ownerDocument?.removeEventListener?.("pointerup", fi, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", hi, !0), va?.();
        for (const [s, a] of ft) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of ft.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        ft.clear(), u && e.element?.removeEventListener?.("pointerover", ci), e.withPolicyAuthority(() => {
          for (const [s, a] of _e) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of $e) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of H)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), $e.clear(), _e.clear(), H.clear(), Te.clear(), Re.clear(), Ee.clear(), ka(), u?.destroy(), Jn = !1, Zt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function Ye(e) {
  if (!e.tally && !e.truth) return e;
  const { tally: t, truth: n, ...r } = e;
  return r;
}
function V(e, ...t) {
  try {
    return e?.(...t);
  } catch (n) {
    console.error("WORKSHOP: a host callback threw", n);
    return;
  }
}
function mr(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function is(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function ss(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function as(e, t = !1) {
  const n = t ? { lesson: !0 } : {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), e?.laneWidth !== void 0 && (n.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (n.writeCardHeight = e.writeCardHeight), n;
}
function dd(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function cd(e) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s callout is an object.");
  const t = e, n = Object.keys(t).find((i) => i !== "kicker" && i !== "text");
  if (n) throw new Error("A board’s callout does not take " + n + ".");
  const r = (i, d, u) => {
    if (typeof i != "string" || !i.trim() || i.trim().length > d || /[\u0000-\u0008\u000b-\u001f\u007f]/.test(i)) throw new Error(u + " has 1 to " + d + " characters of plain text.");
    return i.replace(/\s+/g, " ").trim();
  }, o = { kicker: r(t.kicker, 24, "A callout’s kicker") };
  return t.text !== void 0 && (o.text = r(t.text, 300, "A callout’s prompt")), o;
}
const ud = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Zc = (e, t) => le().axisFraction(e, t);
function me(e) {
  return ud.includes(e.kind) ? e.kind : void 0;
}
function Ne(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function tt(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function fd(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = Po(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function Po(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function po(e) {
  const t = me(e);
  return t ? Qe(t).cards[0] : Hs;
}
const No = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function Nr(e) {
  if (typeof e != "string" || !No.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function js(e) {
  return e.noteId ?? e.id;
}
function Ro(e) {
  const t = Po(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function qs(e) {
  const t = Ne(e);
  let n;
  try {
    n = new URL(tt(t.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: n.href, alt: tt(t.alt, 240) };
}
function Ve(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const Bs = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, hd = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function Rr(e) {
  const t = Ne(e), n = {}, r = (i) => {
    if (typeof i != "string" || !Bs.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, d, u) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < d || i > u) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !hd.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function Ds(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        Rr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return Rr(t);
}
function _r(e) {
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
function ls(e) {
  try {
    return !!Oo({ link: e });
  } catch {
    return !1;
  }
}
function Oo(e) {
  const t = Ne(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Ne(t.image);
    if (!_r(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
const un = 96, pd = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, md = ["solid", "dashed", "dotted"], wd = 1e7;
function fn(e) {
  const t = Ne(e);
  if (typeof t.id != "string" || !pd.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: Nr(t.parentId), childId: Nr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const u = t[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > d) throw new Error("A line's look is out of range.");
      n[o] = u;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !Bs.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!md.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = Ne(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= wd;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const d = Ne(i), u = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!u(d.x) || !u(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: d.x, y: d.y };
  }
  return n;
}
function gd(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(fn).map((r) => Fs(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (Ot(n.map((r) => r.id), "line ID"), n.length > un) throw new Error(`A workshop holds up to ${un} lines.`);
  return n;
}
function Fs(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function Ot(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function Zr({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function yd(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const dn = (e) => "lane-" + e, gt = (e) => "card-" + e, Lo = (e) => "image-" + e;
function Xc(e, t = {}) {
  const n = yd(e), r = ne.of(t.scope);
  return Zr(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = n.filter((f) => f.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...u, ...i.map((f) => r.card(f.id))] };
  });
}
const Xr = 5, Hs = 24, Mo = 3;
function kd(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (d, u) => typeof d == "string" && d.trim().length > 0 && d.length <= u && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : bd(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function bd(e) {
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
function ce(e) {
  const t = Ne(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !me(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = me(t), o = r ? Qe(r) : void 0, i = { id: Ve }, d = tt(t.title, 120), u = t.quiz !== void 0 && t.quiz !== null, f = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), k = u && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (f ? 1 : 2) || t.lanes.length > (k ? Wi.slots + 1 : Xr + (u ? 1 : 0)))
    throw new Error(u ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const b = o?.cards ?? [Hs, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > b[0]) throw new Error(b[1]);
  const w = t.lanes.map((L) => {
    const l = Ne(L), x = { id: Ve(l.id), label: tt(l.label) };
    if (l.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (l.capacity !== void 0) {
      const S = n ? 576 : 24;
      if (typeof l.capacity != "number" || !Number.isInteger(l.capacity) || l.capacity < 1 || l.capacity > S)
        throw new Error(`Lane capacity must be a whole number from 1 to ${S}.`);
      x.capacity = l.capacity;
    }
    if (o?.readLane?.(l, x, i), l.station !== void 0) {
      const S = Ne(l.station), O = k ? Wi.columns : Mo, $ = (K, P = Mo) => {
        if (typeof K != "number" || !Number.isInteger(K) || K < 0 || K >= P)
          throw new Error("Use map coordinates from 0 to " + (P - 1) + ".");
        return K;
      };
      if (!Array.isArray(S.next) || S.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const D = S.next.map(Ve);
      Ot(D, "onward stop"), x.station = { column: $(S.column, O), row: $(S.row), next: D, outcome: tt(S.outcome, 160) }, S.image !== void 0 && (x.station.image = qs(S.image));
    }
    return x;
  }), A = w.map((L) => L.id);
  Ot(A, "lane ID");
  const E = t.weigh === void 0 ? void 0 : vd(t.weigh, A, !!(n || r || t.experience !== void 0 || w.some((L) => L.station)));
  if (r && w.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || w.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (w.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (w.some((L) => L.station)) {
    if (!w.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    Ot(w.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of w)
      if (L.station.next.some((l) => l === L.id || !A.includes(l))) throw new Error("Connect each stop to another station on this map.");
  }
  const I = t.cards.map((L) => {
    const l = Ne(L), x = { id: Ve(l.id), label: r ? tt(l.label) : fd(l.label), laneId: Ve(l.laneId) };
    if (!A.includes(x.laneId)) throw new Error("Card refers to an unknown lane.");
    if (l.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      x.override = kd(l.override, A, x.laneId);
    }
    if (l.allowedLaneIds !== void 0) {
      if (!Array.isArray(l.allowedLaneIds) || l.allowedLaneIds.length > w.length) throw new Error("Invalid allowed lanes.");
      if (x.allowedLaneIds = l.allowedLaneIds.map(Ve), Ot(x.allowedLaneIds, "allowed lane"), !x.allowedLaneIds.includes(x.laneId) && !x.override || !x.allowedLaneIds.every((S) => A.includes(S)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (l.look !== void 0) {
      const S = Rr(l.look);
      S && (x.look = S);
    }
    if (l.asNote !== void 0) {
      const S = Oo(l.asNote);
      S && (x.asNote = S);
    }
    if (l.noteId !== void 0 && l.noteId !== x.id && (x.noteId = Nr(l.noteId)), l.free !== void 0) {
      if (l.free !== !0 || !w.some((S) => S.station)) throw new Error("Only a map’s cards can be free of its paths.");
      x.free = !0;
    }
    if (o?.readCard(l, x, i), !r && t.rank !== void 0 && t.rank !== null && l.order !== void 0 && (x.order = le().readRankKey(l.order)), E && l.points !== void 0 && (x.points = xd(l.points)), n) {
      if (typeof l.points != "number" || !Number.isInteger(l.points) || l.points < 1 || l.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (x.points = l.points, l.dependsOn !== void 0) {
        if (!Array.isArray(l.dependsOn) || l.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        x.dependsOn = l.dependsOn.map(Ve), Ot(x.dependsOn, "dependency");
      }
    }
    return x;
  });
  Ot(I.map((L) => L.id), "card ID");
  const C = { version: 1, title: d, lanes: w, cards: I };
  if (E && (C.weigh = E), t.experience !== void 0) {
    const L = Ne(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    C.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    C.signals = t.signals.map((L) => {
      const l = Ne(L), x = Ve(l.cardId), S = Ve(l.laneId);
      if (!I.some((O) => O.id === x) || !A.includes(S))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ve(l.id),
        label: tt(l.label),
        cardId: x,
        laneId: S,
        whenPresent: tt(l.whenPresent, 160),
        whenAbsent: tt(l.whenAbsent, 160)
      };
    }), Ot(C.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = gd(t.lines, new Set(I.map((l) => l.id)));
    L.length && (C.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    C.presentationOrder = Zr({ lanes: w, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    C.quiz = wl(t.quiz, A, I.map((l) => l.id));
  }
  if (t.rank !== void 0 && t.rank !== null && (C.rank = le().readRank(t.rank, A, C.quiz?.tray, !!(n || r || t.experience !== void 0 || w.some((L) => L.station)))), C.quiz?.questions.some((L) => L.lanes.length < 2) && !C.rank && r !== "nest")
    throw new Error("Question " + (C.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (C.truth = le().readTruth(t.truth, C)), t.tally !== void 0 && t.tally !== null) {
    const L = C.rank && t.tally.as === "rank";
    C.tally = L ? le().readRankTally(t.tally, I.map((l) => l.id)) : xs(t.tally, A);
  }
  const N = cd(t.callout);
  if (N && (C.callout = N), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    C.behaviour = qe().validate(t.behaviour, { ...C, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = Ga(t.appearance, Ka({ lanes: w, kind: t.kind, nest: t.nest }));
    L && (C.appearance = L);
  }
  if (C.rank?.top !== void 0 && le().checkRankTop(C), n)
    return C.kind = "release-plan", Qa(C), C;
  if (r && o) {
    C.kind = r, o.readBoard(t, C, i);
    const L = o.validate(C);
    if (L) throw new Error(L);
    return C;
  }
  for (const L of w)
    if (yt({ cards: I.filter((l) => !l.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return C;
}
function yt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function vd(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Ne(e), o = (d) => {
    const u = Ve(d);
    if (!t.includes(u)) throw new Error("A board weighs two of its own columns.");
    return u;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function xd(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > Bn) throw new Error("A card weighs from 1 to " + Bn + ".");
  return e;
}
const Gs = 65536;
function Vc(e) {
  const t = JSON.stringify(ce(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > Gs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function eu(e) {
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
  return ce(r);
}
function Vr(e, t, n) {
  const r = me(e);
  return r ? Qe(r).planMove(e, t, n) : void 0;
}
function To(e, t) {
  if (me(e)) return e.lanes.filter((r) => Vr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Gn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && ys(e, t) ? e.lanes.filter((r) => r.id === t.laneId || yt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && yt(e, r.id) < (r.capacity ?? 1 / 0));
}
function Wr(e, t, n) {
  const r = e.cards.find((d) => d.id === t), o = Vr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const d = Gn(e, r, n);
    if (!d) throw new Error("Move is unavailable.");
    return d;
  }
  if (!r || !To(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((d) => d === r ? _o({ ...r, laneId: n }) : d) };
  return e.rank?.lane === n ? le().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? le().rankRemove(i, t, n) : i;
}
function Id(e, t, n) {
  if (!t.cards.find((u) => u.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((u) => u.id === n ? _o(u) : u) };
  let i = !1;
  try {
    ce(o);
  } catch {
    i = !0;
  }
  const d = me(e);
  return !i && d && (i = Qe(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in qe().check(e, o)), i ? t : o;
}
function _o(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function $t(e, t, n) {
  const r = ei(e, t, n);
  if (!r || r === e) return r;
  const o = Id(e, r, t);
  return e.behaviour && "refused" in qe().check(e, o) ? null : o;
}
function Ad(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function tu(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Sd(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function nu(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function ou(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function ru(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || $t(e, t, n) || Hn(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : dt(e, t, n) ?? "That move is not available.";
}
function Ks(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Cd(e, t, n, r) {
  return { ...Ks(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function Hn(e, t, n, r) {
  const o = e.cards.find((k) => k.id === t);
  if (!o || o.laneId === n || !e.lanes.some((k) => k.id === n) || !Ad(e) || $t(e, t, n)) return null;
  const i = dt(e, t, n) ?? "That move is not available.", d = ei(e, t, n), u = d && d !== e ? d : me(e) ? { ...e, cards: [...e.cards.filter((k) => k.id !== t), o] } : e, f = Cd(o, i, r);
  try {
    return ce({ ...u, cards: u.cards.map((k) => k.id === t ? { ..._o(k), laneId: n, override: f } : k) });
  } catch {
    return null;
  }
}
function iu(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const d = r.get(i.id), u = _o(i);
    if (!d) return u;
    const f = d.laneId !== i.laneId, k = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !k) return d.override ? { ...u, override: d.override } : u;
    if (!i.override) return u;
    if (f && !k) {
      const I = Hn(e, i.id, i.laneId, n)?.cards.find((C) => C.id === i.id)?.override;
      return I ? { ...u, override: I } : u;
    }
    const b = e.kind === "launch-plan" || e.kind === "hiring-plan", w = me(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : b ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!w.length) return u;
    const A = et(e, w, { actor: { by: Ks(n).by, via: "chat" }, now: n.at }), E = "refused" in A ? void 0 : A.workshop.cards.find((I) => I.id === i.id);
    return E?.override && E.laneId === i.laneId && (E.lag ?? 0) === (i.lag ?? 0) && E.duration === i.duration && (E.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: E.override } : u;
  });
  return { ...t, cards: o };
}
const Od = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function zr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Od[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function ei(e, t, n) {
  const r = e.cards.find((d) => d.id === t);
  if (!r || !e.lanes.some((d) => d.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Gn(e, r, n);
  const o = Vr(e, t, n);
  if (o !== void 0) return o;
  const i = Qd(e, t, n);
  return i || (n === "prototype" && Ht(e) === "customer-interviews" ? null : To(e, r).some((d) => d.id === n) ? Wr(e, t, n) : null);
}
function wr(e, t) {
  return e.lanes.filter((n) => $t(e, t, n.id) !== null);
}
function dt(e, t, n) {
  const r = ei(e, t, n);
  if (r !== null) {
    const w = r === e || !e.behaviour ? null : qe().check(e, r);
    return w && "refused" in w ? w.refused.sentence : null;
  }
  const o = e.cards.find((w) => w.id === t), i = e.lanes.find((w) => w.id === n);
  if (!o || !i) return "That move is not available.";
  const d = me(e), u = d && Qe(d).refusal;
  if (u) return u(e, t, n);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const w = Dt(e, n), A = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, E = Gn(A, o, n);
    return E ? `Needs ${Dt(E, n) - w} points. It already holds ${w} of ${i.capacity} points.` : f;
  }
  const k = e.lanes.find((w) => w.id === o.laneId);
  if (k?.station && !ys(e, o) && !k.station.next.includes(n)) return `${i.label} can't be reached from ${k.label}.`;
  const b = yt(e, n);
  if (i.capacity !== void 0 && b >= i.capacity && !(k?.station && o.free)) {
    const w = k?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${b} of ${i.capacity} ${w}.`;
  }
  return f;
}
function gr(e) {
  return !0;
}
function Ld(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !Ht(e);
}
function Md(e) {
  const t = Ht(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Td(e) {
  const t = Po(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const $d = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function hn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && $d.test(t) && !n.has(t) ? t : Kn(e, "card");
}
function zt(e, t, n) {
  const r = e.lanes.find((u) => u.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Md(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= po(e) ? `This board is at its size limit of ${po(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Zs(e, t, n) ? null : dt(Js(e, t, n), hn(e, n.id), t);
  if (me(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = Xs(e, t, n);
    return typeof u == "string" ? u : ds(e, u);
  }
  if (e.cards.length >= po(e)) return `This board is at its size limit of ${po(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = yt(e, t);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const u = Ys(n.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((k) => k.id));
    if ((e.lines?.length ?? 0) + u.filter((k) => !f.has(k.id)).length > un)
      return `A workshop holds up to ${un} lines.`;
  }
  return ds(e, { ...e, cards: [...e.cards, { id: hn(e, n.id), label: Ro(ti(n) || Ft(e)), laneId: t }] });
}
function ds(e, t) {
  if (!e.behaviour) return null;
  const n = qe().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function Us(e) {
  try {
    return e && typeof e == "object" ? Ds(e) : void 0;
  } catch {
    return;
  }
}
function jr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      Oo({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? Oo(t) : void 0;
}
function Ys(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = fn(r);
    } catch {
      const i = (u) => {
        const { id: f, parentId: k, childId: b, targetPoint: w } = Ne(r);
        return fn({ id: f, parentId: k, childId: b, ...u ? { targetPoint: w } : {} });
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
function Wo(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function nn(e, t, n) {
  return e && e.map((r) => Wo(r, t, n));
}
function Qs(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function _n(e, t, n, r) {
  if (zt(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Zs(e, t, n, r);
  if (me(e)) {
    const N = Xs(e, t, n), L = N.cards[N.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((x) => x.id === r && x.laneId === t);
    return l < 0 ? N : { ...N, cards: [...e.cards.slice(0, l), L, ...e.cards.slice(l)] };
  }
  const o = Us(n.look), i = ti(n), d = i || Ft(e);
  let u = jr(n.asNote);
  i || (u = { ...u, text: "" }), d.length > 80 && u?.text === void 0 && d.length <= 4e3 && (u = { ...u, text: d });
  const f = hn(e, n.id), k = f !== n.id && typeof n.id == "string" && No.test(n.id) ? n.id : void 0, b = e.lanes.some((N) => N.station), w = e.weigh && !u?.text ? Pl(d) : void 0, A = {
    id: f,
    label: Ro(w?.weight ? w.label : d),
    laneId: t,
    ...w?.weight ? { points: w.weight } : {},
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...k ? { noteId: k } : {},
    ...b ? { free: !0 } : {}
  }, E = r === void 0 ? -1 : e.cards.findIndex((N) => N.id === r && N.laneId === t), I = E < 0 ? [...e.cards, A] : [...e.cards.slice(0, E), A, ...e.cards.slice(E)], C = n.lines === void 0 ? void 0 : Qs(e, Ys(n.lines).map((N) => Wo(N, n.id, A.id)));
  return ce({ ...e, cards: I, ...C ? { lines: C } : {} });
}
function Js(e, t, n, r) {
  const { label: o, points: i } = Td(typeof n.label == "string" ? n.label : ""), d = hn(e, n.id), u = d !== n.id && typeof n.id == "string" && No.test(n.id) ? n.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, k = r === void 0 ? -1 : e.cards.findIndex((b) => b.id === r && b.laneId === t);
  return { ...e, cards: k < 0 ? [...e.cards, f] : [...e.cards.slice(0, k), f, ...e.cards.slice(k)] };
}
function Zs(e, t, n, r) {
  const o = Js(e, t, n, r), i = hn(e, n.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === t) return ce(o);
  const u = Gn(o, d, t);
  return u ? ce(u) : null;
}
function Xs(e, t, n) {
  const r = ti(n), o = Qe(me(e)).fromNote(e, r, Ft(e, n.under), n);
  if (typeof o == "string") return o;
  const i = et(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, u = hn(e, n.id), f = u !== n.id && typeof n.id == "string" && No.test(n.id) ? n.id : void 0, k = Us(n.look), b = r ? jr(n.asNote) : { ...jr(n.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: u,
    ...f ? { noteId: f } : {},
    ...k ? { look: k } : {},
    ...b ? { asNote: b } : {}
  };
  const w = Qe(me(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && w.landNote ? w.landNote(i.workshop, u, n.day) : i.workshop;
}
function ti(e) {
  return typeof e?.label == "string" ? Po(e.label) : "";
}
function cs(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === Ft(e, t.parentId) || t.label === Ft(e)) ? "" : n !== void 0 && n !== "" && Ro(n) === t.label ? n : qr(e, t);
}
function Vs(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = zr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = me(e), r = zr(t), o = n ? Qe(n).cardText(e, t) : e.rank ? le().rankCardText(e, t, t.label) : t.label;
  return r ? o + `
` + r : o;
}
function qr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = me(e);
  return n ? Qe(n).noteText(e, t) : t.label;
}
function ko(e, t) {
  const n = e.cards.find((r) => r.id === t);
  if (!n) return "That card is no longer on the board.";
  if (Ht(e)) return "This card stays on the board.";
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
function us(e, t, n = ea(e, t)) {
  if (ko(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((u) => u !== t) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => Wo(i, t, n));
  return ce({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Ed(e, t, n = ea(e, t)) {
  const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => Wo(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function ea(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? js(n) : t;
}
function yr(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function Wn(e, t) {
  if (e.kind) return Pd;
  let n;
  try {
    n = fn(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = Fs(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= un ? `A workshop holds up to ${un} lines.` : null;
}
const Pd = "Lines join the cards of a lane workshop to notes and to each other.";
function bo(e, t) {
  return Wn(e, t) !== null ? null : ce({ ...e, lines: Qs(e, [fn(t)]) });
}
function fs(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? ce({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function ta(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${t}->${n}`;
  for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
  return fn({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Nd(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function na(e, t) {
  return oa(e, t, !1);
}
function Ct(e, t) {
  return oa(e, t, !0);
}
function oa(e, t, n) {
  const r = e.lanes.find((I) => I.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = Dt(e, t);
    return r.capacity ? I + (n ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = me(e);
  if (o) return Qe(o).caption(e, t);
  const i = Jd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.rank && le().rankLaneCaption(e, t, e.behaviour ? qe().laneLimit(e, t) : r.capacity, n);
  if (typeof d == "string") return d;
  const u = Il(e, t, n);
  if (u !== null) return u;
  const f = e.cards.filter((I) => I.laneId === t).length, k = e.behaviour ? qe().laneLimit(e, t) : r.capacity, b = yt(e, t), w = (I) => I + (I === 1 ? " card" : " cards");
  if (n) {
    const I = hs(e, t) ? ", weighing " + Cr(e, t) : "";
    return k !== void 0 && b !== f ? b + " of " + k + " · " + w(f - b) + I : (k !== void 0 ? f + " of " + k : w(f)) + I;
  }
  const A = k !== void 0 && b !== f ? b + " / " + k + " · +" + (f - b) : k !== void 0 ? f + " / " + k : String(f);
  if (!hs(e, t)) return A;
  const E = (e.weigh.for === t ? "+" : "−") + Cr(e, t);
  return k !== void 0 ? A + " · " + E : E;
}
const hs = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function Rd(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || me(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? qe().laneLimit(e, t) : n.capacity;
  return r !== void 0 && yt(e, t) >= r;
}
const Be = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, at = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function ra(e, t = Be, n = 28, r) {
  const { pitch: o, row: i, top: d } = t, u = !!e.lanes[0].station, f = e.lanes.map((w) => e.cards.filter((A) => A.laneId === w.id).length), k = d + Math.max(1, ...r ?? f) * i + 36, b = e.lanes.map((w, A) => ({
    x: u ? w.station.column * (o + n) : A * o,
    y: u ? w.station.row * k : 0
  }));
  return {
    points: b,
    width: Math.max(...b.map((w) => w.x)) + o,
    height: Math.max(...b.map((w, A) => w.y + d + (u ? Math.max(1, f[A]) : f[A] + 1) * i))
  };
}
function su() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function Kn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function ia(e) {
  const t = ce(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function _d(e, t) {
  const n = ia(e), r = Kn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), ce(n);
}
function Wd(e, t, n) {
  const r = ia(e);
  return r.cards.push({
    id: Kn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), ce(r);
}
function au() {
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
function ps(e, t, n) {
  const r = ce(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((b) => b.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Xr) throw new Error("A map can have up to five stations.");
  const i = tt(n?.label), d = tt(n?.outcome, 160), u = Kn(r, "station");
  let f, k = 1 / 0;
  for (let b = 0; b < Mo; b++)
    for (let w = 0; w < Mo; w++) {
      if (r.lanes.some((E) => E.station.column === w && E.station.row === b)) continue;
      const A = Math.abs(o.station.column - w) + Math.abs(o.station.row - b);
      A < k && (k = A, f = { column: w, row: b });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...f, next: [], outcome: d, ...n.image === void 0 ? {} : { image: qs(n.image) } } }), r.presentationOrder?.push(u), r;
}
const lu = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, Br = (e) => "caption-" + e, ln = (e) => "column-" + e, ms = "rules-board";
function Un(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function du(e, t) {
  const n = Un(t);
  return n ? n + ":" + e : e;
}
const ne = {
  lane: dn,
  card: gt,
  image: Lo,
  caption: Br,
  column: ln,
  rules: ms,
  of(e) {
    const t = Un(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(dn(r)),
      card: (r) => n(gt(r)),
      image: (r) => n(Lo(r)),
      caption: (r) => n(Br(r)),
      column: (r) => n(ln(r)),
      rules: n(ms)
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
function wt(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function ws(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function mo(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((u, f) => u + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const la = 152, Dr = la + 12, zd = 12;
function jd(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function qd(e) {
  const t = e?.laneWidth;
  if (t === void 0) return Be.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function da(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function ni(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function Bd(e, t, n, r = ni(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - Be.height) : 0;
}
function lt(e, t = {}) {
  const n = ce(e), { row: r, top: o } = Be, i = !!n.lanes[0].station, d = i ? Be.pitch : qd(t.layout), u = i ? 0 : da(t.layout), f = ni(n), k = n.lanes.map((N) => n.cards.filter((L) => L.laneId === N.id).length), b = (N) => Math.max(k[N], (Array.isArray(t.rows) ? t.rows[N] : t.rows) ?? 0), w = !!n.lanes[0].station, A = n.lanes.some((N) => N.station?.image), E = jd(t.layout, n.lanes.length), I = (N) => !!t.layout?.lesson && n.quiz?.tray === n.lanes[N].id && b(N) === 0, C = [];
  if (w) {
    const { points: N } = ra(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((L, l) => C.push({
      laneId: L.id,
      x: N[l].x,
      y: N[l].y + (A ? L.station.row * Dr : 0),
      width: d,
      height: o + (L.station.image ? Dr : 0) + Math.max(I(l) ? 0 : 1, b(l)) * r,
      column: L.station.column,
      row: L.station.row
    }));
  } else {
    let N = 0;
    for (let L = 0; L < n.lanes.length; L += E) {
      const l = n.lanes.slice(L, L + E), x = l.map((O, $) => L + $).filter((O) => !I(O)), S = x.length ? o + (Math.max(...x.map(b)) + 1) * r + Math.max(0, ...l.map((O) => Bd(n, O.id, u, f))) : o + 12;
      l.forEach((O, $) => C.push({ laneId: O.id, x: $ * d, y: N, width: d, height: I(L + $) ? o + 12 : S, column: $, row: L / E })), N += S + zd;
    }
  }
  return { places: C, width: Math.max(...C.map((N) => N.x + N.width)), height: Math.max(...C.map((N) => N.y + N.height)) };
}
function ca(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? jt.fontSize) - 1), o = na(e, t.laneId), i = (t.width ?? Be.pitch) - (Be.pitch - Be.width), d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: k, counter: b } = Ml(t.x, t.y, d, i, Fi(r), Fd(e, n, i));
    return { label: k, value: b };
  }
  const { label: u, counter: f } = Cs(t.x, t.y, d, i, Fi(r), Ll(e));
  return { label: u, value: f };
}
const Dd = Be.top - 6 - 4;
function Fd(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? jt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => Tl(d.label, r, o))));
  return i > 1 ? Math.min(Dd, Math.ceil(i * r * 1.3 + 10)) : Mt;
}
const Hd = 4;
function Gd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: d } = Be, u = t.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: k } = lt(e, t), b = t.style ?? {}, w = b.textColor ?? jt.fontColor, A = b.borderColor ?? jt.borderColor, E = b.borderWidth ?? jt.borderWidth, I = b.cornerRadius ?? 0, C = b.fontSize ?? jt.fontSize, N = b.laneFontSize ?? C + 2, L = b.captionFontSize ?? Math.max(11, C - 1), l = f ? 0 : da(t.layout), x = ni(e), S = [], O = /* @__PURE__ */ new Map(), $ = Object.fromEntries(Object.entries({
    backgroundColor: b.backgroundColor,
    textColor: b.textColor,
    fontFamily: b.fontFamily,
    borderColor: b.borderColor,
    borderWidth: b.borderWidth,
    cornerRadius: b.cornerRadius
  }).filter(([, P]) => P !== void 0));
  $.backgroundColor && !$.borderColor && ($.borderColor = As($.backgroundColor) ?? Di.borderColor);
  const D = (P) => {
    const W = { options: {
      shapeHint: "rectangle",
      vectorPath: wt(P.width, P.height, I),
      foregroundColor: w,
      borderColor: A,
      borderWidth: E,
      ...b.fontFamily ? { fontFamily: b.fontFamily } : {},
      ...P
    }, relationships: { associations: [] } };
    return S.push(W), W;
  };
  if (e.lanes.forEach((P, W) => {
    const Z = k[W], te = u.x + Z.x, Y = u.y + Z.y, q = P.station?.image, H = f ? n : Z.width, Te = f ? r : H - (n - r);
    D({
      id: ln(P.id),
      text: "",
      name: P.label,
      xPos: te + 2,
      yPos: Y,
      width: H - 4,
      height: Z.height,
      vectorPath: wt(H - 4, Z.height, I ? I + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : ws(at[W % at.length], 0.6),
      borderColor: f ? "#a8b5aa" : ws(at[W % at.length], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const $e = f ? null : ca(e, Z, b), Re = $e?.label ?? { x: te + 8 - u.x, y: Y + 6 - u.y, width: Te, height: 58 }, Ee = f && e.truth ? le().pipelineCaption(e, P.id) : "", F = !!b.lesson && !!Ee, U = lr(Ee && !F ? P.label + `
` + Ee : P.label, N, Re.width - 16, Re.height - 8);
    D({
      id: dn(P.id),
      text: U.text,
      name: P.label,
      xPos: u.x + Re.x,
      yPos: u.y + Re.y,
      width: Re.width,
      height: Re.height,
      backgroundColor: at[W % at.length],
      fontSize: U.fontSize
    });
    const Ce = f ? F ? Ee : "" : na(e, P.id), oe = Math.ceil(L * 1.3 * Hd + 12), de = F ? mo(Ee, L, n - 20, oe - 8) : L, he = F ? { x: te + 2 - u.x, y: Y + Z.height + 10 - u.y, width: n - 4, height: oe } : $e?.value ?? { x: te + 8 - u.x, y: Y + 68 - u.y, width: Te, height: 22 };
    D({
      id: Br(P.id),
      text: Ce,
      name: P.label,
      xPos: u.x + he.x,
      yPos: u.y + he.y,
      width: he.width,
      height: he.height,
      vectorPath: wt(he.width, he.height, f ? 0 : Math.round(he.height / 2)),
      backgroundColor: f ? "transparent" : Rd(e, P.id) ? at[W % at.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: de
    }), q && S.push({ options: {
      id: Lo(P.id),
      name: q.alt,
      text: "",
      xPos: te + 8,
      yPos: Y + d,
      width: r,
      height: la,
      shapeHint: "rectangle",
      image: q.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let ct = 0;
    e.cards.filter((Oe) => Oe.laneId === P.id).forEach((Oe, Ie) => {
      const Pe = Vs(e, Oe), Pt = l > i && x.has(Oe.id), Je = f ? r - 20 : Te, nt = f ? i - 6 : Pt ? l : i, we = ct;
      Pt && (ct += l - i);
      const ge = f && !Oe.free, De = !ge && !Oe.look && !b.card && !b.plainCards ? { ...Di, ...$ } : b.card, Fe = ge ? {} : { ...De, ...Oe.look }, Gt = ge ? I : De?.cornerRadius ?? I, He = ge || Oe.look ? void 0 : De?.effect;
      O.set(gt(Oe.id), Gt), D({
        id: gt(Oe.id),
        text: Pe,
        name: Oe.label,
        xPos: te + (f ? 18 : 8),
        yPos: Y + d + (q ? Dr : 0) + Ie * o + we,
        width: Je,
        height: nt,
        ...Gt !== I ? { vectorPath: wt(Je, nt, Gt) } : {},
        backgroundColor: ge ? "#ffda75" : Fe.backgroundColor ?? b.backgroundColor ?? jt.backgroundColor,
        ...Fe.textColor ? { foregroundColor: Fe.textColor } : {},
        ...Fe.fontFamily ? { fontFamily: Fe.fontFamily } : {},
        ...Fe.borderColor ? { borderColor: Fe.borderColor } : {},
        ...Fe.borderWidth !== void 0 ? { borderWidth: Fe.borderWidth } : {},
        ...He ? { filters: { vect: He } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...Pt ? { textInset: { left: 0.025, right: 0.025, top: 18 / nt, bottom: 12 / nt } } : {},
        fontSize: mo(Pe, Fe.fontSize ?? C, Je - 16, nt - 8)
      });
    });
  }), e.appearance) for (const { options: P } of S) {
    const W = Ua(e.appearance, P.id, {
      fill: P.backgroundColor,
      line: P.borderColor,
      lineWidth: P.borderWidth,
      fontSize: P.fontSize,
      height: P.height
    });
    if (W.height !== P.height && (P.vectorPath = wt(P.width, W.height, O.get(P.id) ?? b.card?.cornerRadius ?? I), W.fontSize = mo(String(P.text ?? ""), W.fontSize ?? C, P.width - 16, W.height - 8)), /^lane-/.test(P.id) && W.fontSize !== P.fontSize && W.fontSize) {
      const Z = lr(String(P.name ?? P.text ?? ""), W.fontSize, P.width - 16, P.height - 8);
      W.fontSize = Z.fontSize, P.text = Z.text;
    }
    Object.assign(
      P,
      { backgroundColor: W.fill, borderColor: W.line, borderWidth: W.lineWidth, fontSize: W.fontSize, height: W.height },
      W.weight && { fontWeight: W.weight },
      W.ink && { foregroundColor: W.ink }
    );
  }
  if (b.lesson) for (const { options: P } of S) {
    const W = P.id;
    if (/^column-/.test(W) && e.quiz?.tray === W.slice(7) && !e.cards.some((te) => te.laneId === e.quiz.tray) && Object.assign(P, { borderStyle: "dashed", backgroundColor: "transparent" }), !/^(lane|caption)-/.test(W)) continue;
    if (f && /^caption-/.test(W)) {
      const te = Ei(e.appearance, "lane-" + W.slice(8), { fill: "transparent" });
      String(P.text ?? "").trim() && Object.assign(P, { backgroundColor: "transparent", borderWidth: 0, textYAlign: "top" }, te.ink && { foregroundColor: te.ink });
      continue;
    }
    const Z = Ei(e.appearance, W, { fill: P.backgroundColor, line: P.borderColor, lineWidth: P.borderWidth, fontSize: P.fontSize }, String(P.text ?? ""));
    if (f && /^lane-/.test(W)) Z.fontSize = P.fontSize;
    else if (/^lane-/.test(W) && Z.fontSize && Z.fontSize !== P.fontSize) {
      const te = lr(String(P.name ?? P.text ?? ""), Z.fontSize, P.width - 16, P.height - 8);
      Z.fontSize = te.fontSize, P.text = te.text;
    }
    Object.assign(
      P,
      { backgroundColor: Z.fill, borderColor: Z.line, borderWidth: Z.lineWidth, fontSize: Z.fontSize },
      Z.weight && { fontWeight: Z.weight },
      Z.ink && { foregroundColor: Z.ink },
      /^lane-/.test(W) && b.headerFontFamily && { fontFamily: b.headerFontFamily }
    );
  }
  if (f && e.truth?.t === "slots") {
    const P = le().pipelineMarks(e);
    for (const { options: W } of S) {
      const Z = /^card-/.test(W.id) ? W.id.slice(5) : null;
      if (!Z || P[Z] === void 0) continue;
      const te = P[Z] ? Co.right : Co.wrong, Y = te.icon + " " + String(W.text ?? "");
      Object.assign(W, {
        borderColor: te.borderColor,
        borderWidth: te.borderWidth,
        text: Y,
        fontSize: mo(Y, W.fontSize, W.width - 16, W.height - 8)
      });
    }
  }
  for (const { options: P } of S) /^caption-/.test(P.id) && !String(P.text ?? "").trim() && (P.backgroundColor = "transparent");
  const K = new Map(S.map((P) => [P.options.id, P]));
  for (const P of e.lanes)
    P.station && (K.get(ln(P.id)).relationships.associations = P.station.next.map((W) => ({
      id: P.id + "-to-" + W,
      parentId: ln(P.id),
      childId: ln(W),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const P of e.cards)
      for (const W of P.dependsOn ?? []) {
        const Z = gt(W), te = gt(P.id);
        K.get(Z).relationships.associations.push({
          id: `dependency-${W.length}-${W}-${P.id}`,
          parentId: Z,
          childId: te,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (sa(S, Un(t.scope)), t.beside) {
    const P = new Set(t.beside), W = new Set(S.map((Y) => Y.options.id)), Z = /* @__PURE__ */ new Map();
    for (const Y of [...W]) {
      if (!P.has(Y)) continue;
      const q = aa(Y, (H) => P.has(H) || W.has(H));
      W.add(q), Z.set(Y, q);
    }
    const te = (Y) => Z.get(Y) ?? Y;
    for (const Y of S) {
      Y.options.id = te(Y.options.id);
      for (const q of Y.relationships.associations)
        q.parentId = te(q.parentId), q.childId = te(q.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: S };
}
function cu(e, t, n = {}) {
  return e.behaviour ? qe().note(e, t, n) : null;
}
function Kd(e, t) {
  const n = ce(e), r = Un(t?.scope);
  if (t?.native) return Gd(n, t);
  const { width: o, row: i, height: d, top: u } = Be, f = [];
  function k(I, C, N, L, l, x) {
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
  const { points: b } = ra(n), w = 152, A = w + 12, E = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, C) => {
    const N = b[C].x, L = b[C].y + (E ? (I.station?.row ?? 0) * A : 0), l = I.station?.image, x = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Dt(n, I.id) + " / " + I.capacity + " points" : Dt(n, I.id) + " points") : I.label;
    k(dn(I.id), x, N, L, u - 12, at[C % at.length]), l && f.push({ options: {
      id: Lo(I.id),
      name: l.alt,
      text: "",
      xPos: N,
      yPos: L + u,
      width: o,
      height: w,
      shapeHint: "rectangle",
      image: l.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((S) => S.laneId === I.id).forEach((S, O) => k(gt(S.id), Vs(n, S), N, L + u + (l ? A : 0) + O * i, d, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const C = f.find((N) => N.options.id === dn(I.id));
    C.relationships.associations = I.station.next.map((N) => ({ id: I.id + "-to-" + N, parentId: C.options.id, childId: dn(N), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), C.options.text = I.label + `
` + I.station.outcome, C.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(f.map((C) => [C.options.id, C]));
    for (const C of n.cards)
      for (const N of C.dependsOn ?? []) {
        const L = gt(N), l = gt(C.id);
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
  return sa(f, r), { options: { name: n.title }, shareId: "", nodes: f };
}
function Ud(e, t = {}, n) {
  const r = ce(e), o = t.narrow ? void 0 : t.width;
  if (me(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: f } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: f };
  }
  const { width: i, height: d } = lt(r, {});
  return { width: Math.max(Xr * Be.pitch, i), height: d };
}
function Yd(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const u = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
    if (!u) break;
    o = n > 0 ? u.x + u.width + r : u.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const uu = {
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
}, Fr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], oi = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function fu() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: Fr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Fr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function hu() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...oi.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function Ht(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...oi.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => Fr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function Qd(e, t, n) {
  const r = Ht(e), o = e.cards.find((d) => d.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const d = e.cards.find((u) => u.laneId === n);
    if (d) {
      if (!To(e, d).some((u) => u.id === "interviews")) return null;
      i = Wr(e, d.id, "interviews");
    }
  }
  return To(i, o).some((d) => d.id === n) ? Wr(i, t, n) : null;
}
function Jd(e, t) {
  if (Ht(e) !== "experiment-budget") return null;
  const n = oi.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  Xl as CHROME_CHIPS_MAX_SCALE,
  Dn as CHROME_MAX_SCALE,
  Di as DEFAULT_CARD_LOOK,
  jt as DEFAULT_NOTE_STYLE,
  Zl as DRAFT_TAG,
  Cl as H,
  Mt as L,
  Hd as LESSON_CAPTION_LINES,
  Rc as PLAIN_CARD_FILL,
  ks as WORKSHOP_BOARD_KINDS,
  wo as WorkshopReferenceError,
  Lc as a,
  ps as addWorkshopBranch,
  Wd as addWorkshopCard,
  _d as addWorkshopLane,
  sc as appearanceChips,
  ic as appearanceEditsBetween,
  Ka as appearanceKeys,
  Ua as appearanceLook,
  cn as appearancePalette,
  vo as appearanceQuadrants,
  vc as applyPlacements,
  et as applyWorkshopEdits,
  Jc as attachWorkshop,
  To as availableLanes,
  kl as axisAnswerCards,
  Zc as axisFraction,
  Oc as b,
  cu as behaviourNote,
  At as blend,
  Xi as boardBadgeShapes,
  Tr as boardChromeBox,
  Vl as boardChromeLabel,
  Es as boardChromeLayout,
  Zi as boardChromeShapes,
  Yc as boardChromeStyles,
  Yr as boardLegend,
  $o as boardPalette,
  ud as businessBoardKinds,
  me as businessKind,
  Bt as c,
  Nl as canHangPanel,
  As as cardEdge,
  oi as channels,
  fl as checkWorkshopReplacement,
  be as chromeInk,
  go as chromeScaleAt,
  yo as chromeTagScaleAt,
  jn as contrast,
  Va as countWord,
  Bl as createBoardLayer,
  hu as createBudgetWorkshop,
  fu as createInterviewWorkshop,
  su as createLaneWorkshop,
  au as createWorkshopMap,
  Lt as d,
  eu as decodeWorkshopFragment,
  Dc as describeFocusDarkroom,
  hc as describeWorkshopEdits,
  _c as e,
  Vc as encodeWorkshopFragment,
  lr as f,
  ys as freeOfPaths,
  mc as g,
  Ac as gradeQuiz,
  $c as gradeResponse,
  pe as h,
  nc as handoffSummary,
  jc as hangGalleryPanel,
  wc as i,
  uu as industrialWorkshop,
  Bc as initialFocusDarkroom,
  Fr as interviews,
  ol as isPipeline,
  rl as isRuleEdit,
  Ir as j,
  on as k,
  Ll as l,
  at as laneColors,
  pc as laterQuestionTypes,
  rn as layerInk,
  nl as learnModelLoaded,
  Rl as learnRuleLimits,
  Ei as lessonLook,
  qt as listed,
  ao as listeningRoom,
  rc as listeningRoomCaption,
  kr as luminance,
  Ic as m,
  Cc as markQuizResults,
  Bn as maxCardWeight,
  Hs as maxWorkshopCards,
  un as maxWorkshopLines,
  Me as mix,
  Wc as moonGallery,
  Wr as moveWorkshopCard,
  fc as n,
  uc as named,
  Kn as nextWorkshopId,
  lu as nightTransfer,
  qc as normalizeFocusDarkroom,
  oc as normalizeListeningRoom,
  zc as normalizeMoonGallery,
  Vd as normalizeOfflineHandoff,
  Ar as o,
  Xd as offlineHandoff,
  Wi as pipelineLimits,
  Qd as planStartupMove,
  el as pointing,
  Ls as printFields,
  gl as quizAnswerRule,
  St as quizLimits,
  Co as quizMarkLook,
  hl as quizQuestionTypes,
  gc as quizResponseTags,
  Sc as quizScoreText,
  xc as quizStageBoard,
  $l as r,
  yc as readAnswerQuestions,
  Ga as readAppearance,
  cd as readCallout,
  yl as readPlacements,
  wl as readQuiz,
  bc as readQuizKey,
  kc as readQuizKeyEntry,
  Tc as readResponse,
  Mc as readResponseKeyEntry,
  Hc as readRevealBody,
  xs as readTally,
  Pc as readTallyShow,
  Gc as readWriteBody,
  qn as readableOn,
  Qc as registerRuleControls,
  cc as registerRulebook,
  lc as registerWorkshopRules,
  Dt as releaseLoad,
  ac as releasePlan,
  sn as renderLayerShapes,
  tc as resolveHandoff,
  yd as resolveWorkshopSignals,
  pl as responseQuestionTypes,
  Fc as revealAfters,
  Hi as revealRule,
  Kc as revealRuleSentence,
  ec as reviewHandoff,
  wt as roundedBox,
  qe as rulebook,
  Za as rulebookLoaded,
  _ as said,
  Ht as startupExperienceKind,
  Is as tallyAnswered,
  Ec as tallyAses,
  Il as tallyCaption,
  xl as tallyCounts,
  vl as tallyRule,
  Nc as tallyRuleSentence,
  bl as tallyShows,
  Hr as unquoted,
  ce as validateWorkshop,
  Bi as w,
  Ya as withAppearance,
  Ao as workshopBoardKind,
  Un as workshopBoardScope,
  Jd as workshopBudgetResult,
  $t as workshopCandidate,
  us as workshopCardAsNote,
  ko as workshopCardAsNoteRefusal,
  Ro as workshopCardLabelOf,
  Ed as workshopCardLines,
  Ds as workshopCardLookOf,
  qr as workshopCardNoteText,
  cs as workshopCardNoteWords,
  Vs as workshopCardText,
  Os as workshopCardWeight,
  wr as workshopDestinations,
  xr as workshopEditKinds,
  br as workshopFinder,
  Yd as workshopFreeSpot,
  Sd as workshopFreshOverride,
  ru as workshopHardLimit,
  tu as workshopHasMarks,
  ls as workshopKeepsLink,
  _r as workshopKeepsPicture,
  na as workshopLaneCaption,
  Rd as workshopLaneFull,
  ca as workshopLaneHeader,
  yt as workshopLaneHeld,
  ou as workshopLaneOverridden,
  lt as workshopLanePlaces,
  Ct as workshopLaneSpoken,
  Cr as workshopLaneWeight,
  Be as workshopLayout,
  El as workshopLean,
  Wn as workshopLineRefusal,
  yr as workshopLinesOf,
  Pd as workshopLinesSentence,
  Ft as workshopNewCardName,
  ta as workshopNewLine,
  ne as workshopNodeIds,
  _n as workshopNoteCandidate,
  js as workshopNoteIdOf,
  zt as workshopNoteRefusal,
  Hn as workshopOverrideCandidate,
  zr as workshopOverrideLine,
  Cd as workshopOverrideMark,
  nu as workshopOverrideUndone,
  ra as workshopPositions,
  Zr as workshopPresentationLanes,
  Xc as workshopPresentationScenes,
  al as workshopReferences,
  dt as workshopRefusal,
  nn as workshopRenamedLines,
  Ud as workshopReserve,
  zi as workshopRuleSchema,
  Qe as workshopRules,
  dc as workshopRulesLoaded,
  du as workshopScopedId,
  Id as workshopShedMark,
  iu as workshopStampOverrides,
  aa as workshopStandInId,
  Ld as workshopTakesLines,
  gr as workshopTakesNotes,
  Kd as workshopToSlate,
  Pl as workshopWeightOf,
  bo as workshopWithLine,
  Nd as workshopWithoutCardLines,
  fs as workshopWithoutLine,
  Uc as writeRuleSentence,
  fo as writeRules,
  Gi as writtenText
};
