import { N as Ro, D as $t } from "./NoteDefaults-BjVBa8YH.mjs";
const kd = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function bd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: c } = e, f = (g) => typeof g == "string" && g.trim().length > 0 && g.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(g);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: c.trim() };
}
function vd(e) {
  return { ...e, stage: "review", choice: null };
}
function xd(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function Id(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const qn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function Ad(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, d = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function Sd({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === qn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === qn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === qn.leftLabel && n === qn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const Zt = {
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
}, Zn = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, ha = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function pa(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(ha))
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
        if (typeof d != "string" || !Zt[d]) throw new Error("Use a color such as " + Object.keys(Zt).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function ma(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Zn) : []];
}
const In = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function gt(e, t) {
  if (!In(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Le(e, t, n) {
  if (!In(e) || !In(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function Yo(e) {
  if (!In(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function Xn(e, t) {
  const [n, r] = [Yo(e), Yo(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function Vn(e, ...t) {
  return t.reduce((n, r) => Xn(r, e) > Xn(n, e) ? r : n, t[0]);
}
function br(e) {
  const t = Yo(e.paper) < 0.18, n = t ? Le(e.paper, e.ink, 0.06) : Le(e.paper, e.accent, 0.05), r = t ? Le(e.paper, e.ink, 0.15) : Le(e.paper, e.accent, 0.15), o = t ? Le(e.ink, "#ffffff", 0.35) : Le(e.paper, "#ffffff", 0.75), i = (d) => {
    const c = Vn(d, e.ink, e.paper);
    return Xn(c, d) >= 4.5 ? c : Vn(d, "#111111", "#ffffff");
  };
  return {
    dark: t,
    column: n,
    columnLine: t ? Le(e.paper, e.ink, 0.2) : Le(e.paper, e.accent, 0.3),
    header: r,
    headerInk: i(r),
    headerLine: t ? Le(e.paper, e.ink, 0.3) : Le(e.paper, e.accent, 0.4),
    counter: e.accent,
    counterInk: i(e.accent),
    card: o,
    cardInk: i(o),
    cardLine: Le(o, e.accent, 0.55),
    title: i(e.paper),
    chip: Le(e.paper, e.ink, t ? 0.14 : 0.08),
    chipInk: i(Le(e.paper, e.ink, t ? 0.14 : 0.08)),
    kicker: e.accent,
    kickerInk: i(e.accent),
    badge: Le(e.paper, e.ink, t ? 0.18 : 0.04),
    badgeInk: i(Le(e.paper, e.ink, t ? 0.18 : 0.04)),
    badgeLine: Le(e.paper, e.accent, 0.5)
  };
}
function wa(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, d] = r, c = { ...n };
  if (o.palette) {
    const g = br(o.palette);
    return i === "column" ? Object.assign(c, { fill: g.column, line: g.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: g.header, ink: g.headerInk, line: g.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(c, { fill: g.counter, ink: g.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: g.title }) : i === "card" && Object.assign(c, { fill: g.card, ink: g.cardInk, line: g.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const f = o.colors?.[d] && Zt[o.colors[d]];
  return i === "column" ? (f ? (c.fill = gt(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = gt(f, -0.25)) : o.fill && (c.fill = gt(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = gt(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = gt(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (c.fill = f), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = gt(c.fill, -0.12), c.lineWidth = 2, c.line = gt(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = gt(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
function ga(e, t, n, r = "") {
  const o = e?.palette, i = o && /^(lane|caption)-(.+)$/.exec(t);
  if (!i) return n;
  const d = br(o), [, c, f] = i, g = (b, ...S) => {
    const P = Vn(b, ...S);
    return Xn(P, b) >= 4.5 ? P : Vn(b, "#111111", "#ffffff");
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
const ai = {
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
  for (const S of Object.keys(ai)) {
    const P = o[S];
    P !== void 0 && (i.push(ai[S][String(P)]), P === "normal" || P === !1 ? delete r[S] : r[S] = P);
  }
  const d = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, g = JSON.stringify(f ?? {}) !== c, y = { ...e, appearance: f };
  f || delete y.appearance;
  const b = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: y, changed: g, said: g ? "The board now has " + b + "." : "The board already has " + b + "." };
}
function Cd(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) n[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function Od(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, c, f, g, y) => ({ id: "look:" + d, label: c, on: f, said: g + ". " + c + " now.", edit: { kind: "set_appearance", ...y } }), i = Object.keys(Zt);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((d) => {
      const c = e.lanes.find((y) => y.id === d)?.label ?? Zn[d], f = n.colors?.[d], g = i[i.indexOf(f) + 1];
      return c && (e.nest?.layout !== "matrix" || Zn[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? Zt[f] : "#ffffff",
        sentence: c + ": " + (f ?? "own color"),
        said: c + " in " + (g ?? "its own color") + ". Now " + (f ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: d }, color: g ?? "none" }
      }] : [];
    })
  };
}
function Rt(e, t) {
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
    if (Rt(e, d.id) > (d.capacity ?? 1 / 0)) throw new Error(`Release "${d.label}" exceeds its point budget.`);
  }
}
function Ln(e, t, n) {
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
  return y !== void 0 && Rt(g, n) > y ? null : g;
}
const Ld = {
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
}, co = /* @__PURE__ */ new Map(), ba = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function Md(e) {
  co.set(e.kind, e);
}
function Td(e) {
  return typeof e == "string" && co.has(e);
}
function _t(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? co.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function De(e) {
  const t = co.get(e);
  if (!t) throw new Error(`The ${ba[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let eo = null;
function Ed(e) {
  eo = e;
}
function va() {
  return eo !== null;
}
function _e() {
  if (!eo) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return eo;
}
const R = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Pt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], li = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), vr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), xr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), $d = (e) => vr(xr(e)), xa = [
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
function Ui(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = vr(o);
    i && n.add(i);
  };
  r(e), r(xr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const _o = "[^\\p{L}\\p{N}]", di = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + li(t) + "(?:$|" + _o + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + _o + ")" + li(t) + "(?:$|" + _o + ")", "u").test(e)
], ci = ["first", "second", "third", "fourth", "fifth"];
function Sa(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + ci.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(vr(xr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? ci.indexOf(o) : Ia(o) - 1;
  return e[i] ?? null;
}
function Wo(e, t, n, r, o) {
  const i = Ui(t, n);
  if (i.some((c) => Aa.test(c))) {
    const c = r && e.find((f) => f.id === r);
    return c ? { item: c, rank: 0 } : { pointing: !0 };
  }
  for (const c of i) {
    if (!c.startsWith("@")) continue;
    const f = e.find((g) => g.id === c.slice(1));
    if (f) return { item: f, rank: 0 };
  }
  for (const [c, f] of di.entries())
    for (const g of i) {
      const y = e.filter((b) => f(b.label.toLowerCase(), g.toLowerCase()));
      if (y.length === 1) return { item: y[0], rank: c };
      if (y.length > 1) return { several: y };
    }
  const d = o ? Sa(e, t, n) : null;
  return d ? { item: d, rank: di.length } : {};
}
class Kn extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function Jo(e, t, n, r, o = !1) {
  return { find: (f) => {
    const g = Wo(e, f, t, r, o);
    if (g.item) return g.item;
    const y = Ui(f, t), b = y[y.length - 1];
    if (g.pointing) throw new Kn("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (g.several) {
      const P = [...new Set(g.several.map((I) => I.label))];
      throw new Kn(P.length === 1 ? g.several.length + " " + n + "s are called " + R(P[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + R(b) + ": " + Pt(P.slice(0, 6).map(R)) + ". Use the whole name.", "ambiguous", g.several.map((I) => I.id));
    }
    const S = e.map((P) => P.label);
    throw new Kn("There is no " + n + " called " + R(b) + " here." + (S.length && S.length <= 6 ? " The " + n + "s are " + Pt(S.map(R)) + "." : S.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((P) => P.id));
  }, attempt: (f) => Wo(e, f, t, r, o).item ?? null, rank: (f) => Wo(e, f, t, r, o).rank ?? 1 / 0 };
}
let to = null;
function Pd(e) {
  to = e;
}
const Ca = () => to !== null;
function oe() {
  if (!to) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
  return to;
}
const ui = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function Oa(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function Ki(e, t) {
  return !!t.free || Oa(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const Yi = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Xe = [...Yi], Ht = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], Ji = Yi.slice(5);
function no(e) {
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
}, Qo = {
  "launch-plan": Y.launchLanes,
  pipeline: Y.pipelineLanes,
  budget: Y.budgetLanes,
  "hiring-plan": Y.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, ve = (e, t) => Object.fromEntries(Xe.filter((n) => !e.includes(n)).map((n) => [n, t])), Ie = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), de = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), ke = (e) => ({ type: "ref", of: "card", about: e }), zo = (e) => ({ map: e }), at = ve(["map"], Y.notMap), Ze = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), Zo = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Ie(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: de("The lane or step."), label: Ie(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: ke("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Ie(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, map: Y.mapAddLane, ...Qo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: de("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, ...Qo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: de("The lane or step it starts in."),
      label: Ie(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Ze("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Ze("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Ze("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...Ji],
    refusals: { "release-plan": Y.releaseCards, "customer-interviews": Y.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: ke("The card or token.") },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: ke("The card or token."),
      lane: de("Where it goes."),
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
    fields: { card: ke("The token.") },
    boards: ["map"],
    refusals: at
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: de("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Xe.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": Y.launchLanes, budget: Y.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: ke("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Ht,
    refusals: { ...zo(Y.mapCardLanes), ...ve([...Ht, "map"], Y.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: ke("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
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
      card: ke("The feature."),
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
      card: ke("The card."),
      lane: de("The lane."),
      whenPresent: Ie(160, "What it says when the card is there."),
      whenAbsent: Ie(160, "What it says otherwise."),
      label: Ie(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Ht,
    refusals: { ...zo(Y.mapOutcome), ...ve([...Ht, "map"], Y.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: ke("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Ht,
    refusals: { ...zo(Y.mapOutcome), ...ve([...Ht, "map"], Y.businessCards) }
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
    fields: { lane: de("The lane or step."), before: de("Present it just before this one.", !0), after: de("Present it just after this one.", !0) },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: de("The step it follows."), label: Ie(80, "The new step’s name."), outcome: Ie(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: at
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
    refusals: at
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: de("Where the path starts."), to: de("Where it leads.") },
    boards: ["map"],
    refusals: at
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: de("Where the path starts."), to: de("Where it leads.") },
    boards: ["map"],
    refusals: at
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: de("The step."), outcome: Ie(160, "What it says.") },
    boards: ["map"],
    refusals: at
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: de("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: at
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: de("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: at
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: de("The step."), alt: Ie(240, "What the picture shows.") },
    boards: ["map"],
    refusals: at
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: ke("The card the line starts at."), to: ke("The card it points to."), label: Ie(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Bn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: ke("One card."), to: ke("The other card.") },
    boards: ["lanes"],
    refusals: Bn()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: ke("The card."),
      note: Ie(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: Ie(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: Bn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: ke("The card."), note: Ie(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Bn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: ke("The task."),
      duration: Ze("Its days, 1 to 60.", 60, 1, !0),
      lag: Ze("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: ke("The task that waits."), waitsOn: ke("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: ke("The task that waits."), waitsOn: ke("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Ze("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: ke("The deal or line item."), amount: Ze("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: ve(["pipeline", "budget"], Y.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Ze("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: ve(["pipeline"], Y.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: de("The team giving."), to: de("The team receiving."), amount: Ze("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: ve(["budget"], Y.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Ze("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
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
      color: Tt([...Object.keys(Zt), "none"], "With lane: its color, or none for its own.")
    },
    boards: Xe,
    refusals: {}
  }
];
function Tt(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Bn() {
  return { ...ve(["lanes"], Y.businessLines), "release-plan": Y.lines, "customer-interviews": Y.lines, "experiment-budget": Y.lines, map: Y.lines };
}
const La = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", fi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
        kind: { enum: fi.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...fi.keys
      }, description: e.about };
  }
}
const Qi = (e) => "optional" in e && e.optional === !0;
function Nd(e) {
  const t = e ? no(se(e)) : void 0;
  return Zo.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, d]) => !Qi(d)).map(([d]) => d)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, c]) => [d, Ta(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? Y.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const Dn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function Ea(e, t) {
  const n = !!e.lanes[0]?.station, r = Jo(e.lanes, n ? Dn.step : Dn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = Jo(e.cards, n ? Dn.token : Dn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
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
function oo(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function hi(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function te(e, t, n = null, r) {
  try {
    return se(e);
  } catch (o) {
    throw new H(oo(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function $a(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (Qi(o)) continue;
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
      const F = l.find(($) => $.id === A.id);
      if (!F) throw new H("That " + O + " is no longer on the workshop.", "gone", M);
      return F;
    }
    const D = l.find((F) => F.id === A);
    if (D) return D;
    try {
      return x.find(A);
    } catch (F) {
      if (!(F instanceof Kn)) throw F;
      const $ = F.reason === "ambiguous" ? "ambiguous_reference" : F.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new H(F.message, $, M, void 0, F.candidates.length ? F.candidates : void 0);
    }
  }
  const b = (l, x = null) => y(i.lanes, f.lanes, l, "lane", x), S = (l, x = null) => y(i.cards, f.cards, l, "card", x), P = (l) => {
    try {
      return b(l);
    } catch {
      return null;
    }
  }, I = (l, x, A = {}, O = !0) => ({ board: l, said: x, changed: O, ...A }), C = (l) => ft(i, l), N = (l) => d ? "The presentation opens with " + R(l[0].label) + "." : "The presentation now runs " + l.map((x) => R(x.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return _e().edit(i, t, o, {
      lane: (l) => b(l),
      card: (l) => S(l),
      done: (l, x, A) => I(l, x, A),
      refuse: (l, x = {}) => {
        throw new H(l, x.code ?? "refused", x.laneId ?? null, x.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: l, tray: x, ...A } = t;
    if (x === void 0 && !Object.keys(A).length) throw new H("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (x === void 0 || A.questions === void 0)) throw new H("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const M = { mode: A.mode ?? O?.mode ?? "practice", tray: x === void 0 ? O.tray : b(x).id, questions: A.questions ?? O.questions }, D = te({ ...i, quiz: M }, n), F = D.quiz.questions.length, $ = JSON.stringify(D.quiz) !== JSON.stringify(O ?? null);
    return I(D, "The knowledge check has " + F + (F === 1 ? " question" : " questions") + ", " + (D.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, $);
  }
  if (t.kind === "set_appearance") {
    const { kind: l, lane: x, ...A } = t;
    if (!Object.keys(A).length) throw new H("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (x === void 0)) throw new H("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (x !== void 0) {
      const D = typeof x == "string" ? x.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", F = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Zn).find(([_, Z]) => (typeof x == "object" ? x.id : D) === _ || D === _.slice(2) || D === Z.toLowerCase()) : void 0, $ = F ? null : b(x);
      O = F ? { key: F[0], label: F[1] } : { key: $.id, label: $.label };
    }
    const M = ya(i, A, O);
    return I(M.board, M.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, M.changed);
  }
  if (Ji.includes(n)) {
    t.kind === "add_card" && pi(t, n, b(t.lane).id);
    const l = {
      card: (A) => S(A),
      lane: (A) => b(A),
      refuse: (A, O = {}) => {
        throw new H(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (A, O = null, M) => te(A, n, O, M),
      done: (A, O, M) => I(A, O, M),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, x = De(n).edit(i, t, l);
    if (x) return x;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const l = te(i, n);
      return I(l, "Renamed the " + (d ? "map" : "workshop") + " to " + R(l.title) + ".");
    }
    case "rename_lane": {
      const l = b(t.lane), x = l.label;
      l.label = t.label;
      const A = te(i, n, l.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.lanes.find((O) => O.id === l.id).label) + ".", { laneId: l.id });
    }
    case "rename_card": {
      const l = S(t.card), x = l.label;
      l.label = t.label;
      const A = te(i, n, l.laneId, l.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.cards.find((O) => O.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new H("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new H("A lane can hold from 1 to 24 cards.", "refused");
      let l;
      try {
        l = rd(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (A) {
        throw new H(oo(A.message, n), "refused");
      }
      const x = l.lanes[l.lanes.length - 1];
      return I(l, "Added the lane " + R(x.label) + ".", { laneId: x.id });
    }
    case "remove_lane": {
      const l = b(t.lane), x = i.cards.filter((A) => A.laneId === l.id);
      if (d) {
        if (x.length) throw new H(R(x[0].label) + " is at " + R(l.label) + ". Move it to another step first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new H("A map needs at least two steps.", "refused", l.id);
      } else {
        if (x.length) throw new H(R(l.label) + " holds " + x.length + (x.length === 1 ? " card" : " cards") + ". Move or remove " + (x.length === 1 ? "it" : "them") + " first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new H("A workshop needs at least two columns.", "refused", l.id);
      }
      i.lanes = i.lanes.filter((A) => A !== l);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== l.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== l.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== l.id));
      return Fn(i, (A) => A.laneId === l.id), i.behaviour && (i.behaviour = _e().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && hi(i), I(te(i, n), "Removed the " + g.lane + " " + R(l.label) + ".", { laneId: l.id });
    }
    case "add_card": {
      const l = b(t.lane);
      if (d) {
        if (t.allowedLanes !== void 0) throw new H(Y.mapCardLanes, "not_on_this_board", l.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
          const _ = Mn(i, "card");
          i.cards.push({ id: _, label: ho(t.label?.trim() || _t(i)), laneId: l.id, free: !0 });
          const Z = te(i, n, l.id);
          return I(Z, "Added " + R(Z.cards.find((re) => re.id === _).label) + " to " + R(l.label) + ".", { laneId: l.id, cardId: _ });
        }
        let M = t.label;
        if (M === void 0) {
          let _ = i.cards.length + 1;
          for (; i.cards.some((Z) => Z.label === "Token " + _); ) _++;
          M = "Token " + _;
        }
        const D = new Set([...i.lanes, ...i.cards].map((_) => _.id));
        let F = 1;
        for (; D.has("token-" + F); ) F++;
        i.cards.push({ id: "token-" + F, label: M, laneId: l.id });
        const $ = te(i, n, l.id);
        return I($, "Added " + R($.cards[$.cards.length - 1].label) + " at " + R(l.label) + ".", { laneId: l.id, cardId: "token-" + F });
      }
      if (pi(t, n, l.id), i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
      if (l.capacity !== void 0 && C(l.id) >= l.capacity)
        throw new H(R(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
      const x = t.allowedLanes && [...new Set(t.allowedLanes.map((M) => b(M).id))];
      let A;
      try {
        A = id(i, l.id, { label: t.label?.trim() || _t(i), ...x && { allowedLaneIds: x } });
      } catch (M) {
        throw new H(oo(M.message, n), "refused", l.id);
      }
      const O = A.cards[A.cards.length - 1];
      return I(A, "Added " + (O.label ? R(O.label) : "an empty card") + " to " + R(l.label) + ".", { laneId: l.id, cardId: O.id });
    }
    case "remove_card": {
      const l = S(t.card);
      if (d && !l.free && i.cards.filter((x) => !x.free).length === 1) throw new H("A map needs at least one token.", "refused", l.laneId, l.id);
      if (c && i.cards.length === 1) throw new H("A release plan needs at least one feature.", "refused", l.laneId, l.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new H("A launch plan needs at least one task.", "refused", l.laneId, l.id);
      if (i.behaviour?.rules.some((x) => x.kind === "write" && x.card === l.id))
        throw new H(R(l.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", l.laneId, l.id);
      i.cards = i.cards.filter((x) => x !== l);
      for (const x of i.cards)
        x.dependsOn?.includes(l.id) && (x.dependsOn = x.dependsOn.filter((A) => A !== l.id), x.dependsOn.length || delete x.dependsOn);
      return Fn(i, (x) => x.cardId === l.id), I(te(nd(i, l.id), n, l.laneId), "Removed the " + g.card + " " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "move_card": {
      const l = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : P(t.lane), x = S(t.card, l?.id ?? null), A = b(t.lane, x.laneId);
      return t.index !== void 0 && i.rank?.lane === A.id ? oe().rankMove(e, x, A, t.index, R, () => L(x, A, t.override === !0), I) : L(x, A, t.override === !0);
    }
    case "advance_card": {
      const l = S(t.card), x = i.lanes.find((O) => O.id === l.laneId), A = x.station.next.map((O) => i.lanes.find((M) => M.id === O)).filter((O) => !!O);
      if (!A.length) throw new H(R(l.label) + " is at " + R(x.label) + ", and no path leads on from there.", "refused", x.id, l.id);
      if (A.length > 1)
        throw new H("From " + R(x.label) + " the path goes to " + A.map((O) => R(O.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + A[0].label + "”.", "refused", x.id, l.id);
      return L(l, A[0]);
    }
    case "set_lane_capacity": {
      const l = b(t.lane), x = i.behaviour && _e().setLimit(i, l.id, t.capacity, o);
      if (typeof x == "string") throw new H(x, "refused", l.id);
      if (x) return I(x, R(l.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: l.id });
      const A = d ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete l.capacity, I(te(i, n, l.id), d ? "Removed the limit at " + R(l.label) + "." : R(l.label) + " now holds any number of " + A + "s.", { laneId: l.id });
      const O = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new H((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", l.id);
      const M = c ? i.cards.reduce((D, F) => D + (F.laneId === l.id ? F.points ?? 1 : 0), 0) : C(l.id);
      if (M > t.capacity)
        throw new H(R(l.label) + " already holds " + M + " " + A + (M === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", l.id);
      return l.capacity = t.capacity, I(te(i, n, l.id), R(l.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
    }
    case "set_card_lanes": {
      const l = S(t.card);
      if (t.lanes === null)
        return delete l.allowedLaneIds, I(te(i, n, l.laneId, l.id), R(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
      const x = [...new Set(t.lanes.map((O) => b(O)))], A = i.lanes.find((O) => O.id === l.laneId);
      if (!x.includes(A)) throw new H(R(l.label) + " is in " + R(A.label) + " now. Include " + R(A.label) + ", or move the card first.", "refused", A.id, l.id);
      return l.allowedLaneIds = x.map((O) => O.id), I(te(i, n, l.laneId, l.id), R(l.label) + " can now go only in " + Pt(x.map((O) => R(O.label))) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new H("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (hi(i), I(te(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new H("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const l = b(t.for), x = b(t.against);
      if (l === x) throw new H("Weigh two different columns against each other.", "refused", l.id);
      return i.weigh?.for === l.id && i.weigh.against === x.id ? I(i, R(l.label) + " is already weighed against " + R(x.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: x.id }, I(te(i, n, l.id), "Weighing " + R(l.label) + " against " + R(x.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
    }
    case "set_card_points": {
      const l = S(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new H(Y.notPoints, "not_on_this_board", l.laneId, l.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > An) throw new H("A card weighs from 1 to " + An + ".", "refused", l.laneId, l.id);
        const x = ns(l) === t.points && l.points !== void 0;
        return l.points = t.points, I(te(i, n, l.laneId, l.id), R(l.label) + " now weighs " + t.points + ".", { laneId: l.laneId, cardId: l.id }, !x);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new H("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
      return l.points = t.points, I(te(i, n, l.laneId, l.id), R(l.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
    }
    case "set_card_dependencies": {
      const l = S(t.card), x = [...new Set(t.dependsOn.map((O) => S(O)))], A = { laneId: l.laneId, cardId: l.id };
      if (t.mode === "remove") {
        const O = x.filter((M) => l.dependsOn?.includes(M.id));
        if (!O.length) throw new H(R(l.label) + " does not depend on " + Pt(x.map((M) => R(M.label))) + ".", "refused", l.laneId, l.id);
        return l.dependsOn = l.dependsOn.filter((M) => !O.some((D) => D.id === M)), l.dependsOn.length || delete l.dependsOn, I(te(i, n, l.laneId, l.id), R(l.label) + " no longer depends on " + Pt(O.map((M) => R(M.label))) + ".", A);
      }
      if (!x.length) {
        if (t.mode === "add") throw new H("Name the features " + R(l.label) + " depends on.", "refused", l.laneId, l.id);
        return delete l.dependsOn, I(te(i, n, l.laneId, l.id), R(l.label) + " no longer depends on anything.", A);
      }
      if (x.includes(l)) throw new H("A feature can’t depend on itself.", "refused", l.laneId, l.id);
      return l.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? l.dependsOn ?? [] : [], ...x.map((O) => O.id)])], I(te(i, n, l.laneId, l.id), R(l.label) + " now depends on " + Pt(x.map((O) => R(O.label))) + ".", A);
    }
    case "set_outcome": {
      const l = S(t.card), x = b(t.lane), A = i.signals ?? (i.signals = []), O = t.label, M = O === void 0 ? A.filter((_) => _.cardId === l.id && _.laneId === x.id) : A.filter((_) => _.cardId === l.id && _.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && M.length > 1) throw new H("Two outcomes on this card have that name.", "refused", x.id, l.id);
      if (!M.length && A.length >= 24) throw new H("A workshop can have up to 24 outcomes. Remove one first.", "refused", x.id, l.id);
      let D = 1;
      for (; A.some((_) => _.id === "signal-" + D); ) D++;
      const $ = { label: O ?? M[0]?.label ?? (l.label + " in " + x.label).slice(0, 80).trim(), cardId: l.id, laneId: x.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return M.length ? Object.assign(M[0], $) : A.push({ id: "signal-" + D, ...$ }), I(te(i, n, x.id, l.id), "When " + R(l.label) + " is in " + R(x.label) + " the workshop says " + R(t.whenPresent) + ". Otherwise it says " + R(t.whenAbsent) + ".", { laneId: x.id, cardId: l.id });
    }
    case "remove_outcome": {
      const l = S(t.card), x = (i.signals ?? []).filter((A) => A.cardId === l.id);
      if (t.outcome === void 0) {
        if (!x.length) throw new H(R(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
        Fn(i, (A) => A.cardId === l.id);
      } else {
        const A = y(x, Jo(x, "outcomes?", "outcome"), t.outcome, "outcome", l.laneId);
        Fn(i, (O) => O.id === A.id);
      }
      return I(te(i, n, l.laneId, l.id), "Removed the outcome from " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_presentation_order": {
      const l = t.lanes.map((x) => b(x));
      if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new H("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = l.map((x) => x.id), I(te(i, n), N(l));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new H("Say before or after, not both.", "invalid_edit");
      const l = b(t.lane), x = t.before ?? t.after, A = x === void 0 ? void 0 : b(x);
      if (A && A.id === l.id) throw new H("Choose two different scenes.", "refused", l.id);
      const O = Lr(i).filter((M) => M.id !== l.id);
      return O.splice(A ? O.findIndex((M) => M.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = O.map((M) => M.id), I(te(i, n, l.id), N(O), { laneId: l.id });
    }
    case "add_station": {
      const l = b(t.from);
      let x;
      try {
        x = Di(i, l.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new H(O.message, "refused", l.id);
      }
      const A = x.lanes[x.lanes.length - 1];
      return I(x, "Added a path from " + R(l.label) + " to " + R(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const l = b(t.before), x = t.from === void 0 ? void 0 : b(t.from), A = x ? [x] : i.lanes.filter((D) => D.station.next.includes(l.id));
      if (x && !x.station.next.includes(l.id))
        throw new H("There is no path from " + R(x.label) + " to " + R(l.label) + ". Try “Add " + t.label + " after " + x.label + "”.", "refused", x.id);
      if (!A.length) throw new H("Nothing leads to " + R(l.label) + " yet. Try “Add " + t.label + " after " + l.label + "”.", "refused", l.id);
      let O;
      try {
        O = Di(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (D) {
        throw new H(D.message, "refused", l.id);
      }
      const M = O.lanes[O.lanes.length - 1];
      for (const D of O.lanes)
        A.some((F) => F.id === D.id) && (D.station.next = [...new Set(D.station.next.map((F) => F === l.id ? M.id : F))]);
      return M.station.next = [l.id], I(te(O, n, M.id), "Added " + R(M.label) + " before " + R(l.label) + ".", { laneId: M.id });
    }
    case "connect_stations": {
      const l = b(t.from), x = b(t.to);
      if (l.id === x.id) throw new H("Connect two different steps.", "refused", l.id);
      return l.station.next.includes(x.id) ? I(i, R(l.label) + " already leads to " + R(x.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(x.id), I(te(i, n, l.id), "Connected " + R(l.label) + " to " + R(x.label) + ".", { laneId: l.id }));
    }
    case "disconnect_stations": {
      const l = b(t.from), x = b(t.to);
      if (!l.station.next.includes(x.id)) throw new H("There is no path between " + R(l.label) + " and " + R(x.label) + ".", "refused", l.id);
      return l.station.next = l.station.next.filter((A) => A !== x.id), I(te(i, n, l.id), "Removed the path from " + R(l.label) + " to " + R(x.label) + ".", { laneId: l.id });
    }
    case "set_station_outcome": {
      const l = b(t.station);
      return l.station.outcome = t.outcome, I(te(i, n, l.id), "Changed what happens at " + R(l.label) + ".", { laneId: l.id });
    }
    case "set_station_position": {
      const l = b(t.station);
      return Object.assign(l.station, { column: t.column, row: t.row }), I(te(i, n, l.id), "Moved " + R(l.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: l.id });
    }
    case "set_station_image": {
      const l = b(t.station);
      return t.image === null ? (delete l.station.image, I(te(i, n, l.id), "Removed the image at " + R(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: t.image.src, alt: t.image.alt }, I(te(i, n, l.id), "Updated the image at " + R(l.label) + ".", { laneId: l.id }));
    }
    case "set_station_image_alt": {
      const l = b(t.station);
      if (!l.station.image) throw new H("Add a station image before changing its description.", "refused", l.id);
      return l.station.image.alt = t.alt, I(te(i, n, l.id), "Updated the image description at " + R(l.label) + ".", { laneId: l.id });
    }
    case "connect_cards":
    case "connect_note": {
      const l = S(t.card);
      let x = l.id, A, O;
      if (t.kind === "connect_cards") {
        const _ = S(t.to, l.laneId);
        if (_.id === l.id) throw new H("A line joins two different cards.", "refused", l.laneId, l.id);
        A = _.id, O = R(_.label);
      } else {
        const _ = t.note.trim();
        if (i.cards.some((Z) => Z.id === _) || i.lanes.some((Z) => Z.id === _))
          throw new H("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
        A = _, O = "the note " + _, t.direction === "from_note" && ([x, A] = [A, x]);
      }
      const M = Ts(i, x, A, t.label ? { label: t.label } : {}), D = xn(i, M);
      if (D) throw new H(D, "refused", l.laneId, l.id);
      const F = Qn(i, M), $ = x === l.id;
      return I(
        F,
        $ ? "Drew a line from " + R(l.label) + " to " + O + "." : "Drew a line from " + O + " to " + R(l.label) + ".",
        { laneId: l.laneId, cardId: l.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const l = S(t.card), x = t.kind === "disconnect_cards" ? S(t.to, l.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? R(i.cards.find((D) => D.id === x).label) : "the note " + x, O = (D) => D.parentId === l.id && D.childId === x || D.parentId === x && D.childId === l.id, M = i.lines ?? [];
      return M.some(O) ? (i.lines = M.filter((D) => !O(D)), I(te(i, n, l.laneId, l.id), "Took away the line between " + R(l.label) + " and " + A + ".", { laneId: l.laneId, cardId: l.id })) : I(e, R(l.label) + " and " + A + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
    }
  }
  throw new H("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(l, x, A = !1) {
    const O = { laneId: x.id, cardId: l.id };
    if (l.laneId === x.id)
      return I(e, R(l.label) + " is already " + (d ? "at " : "in ") + R(x.label) + ".", O, !1);
    const M = At(e, l.id, x.id);
    if (!M) {
      const D = dt(e, l.id, x.id) ?? "That move is not available.", F = On(e, l.id, x.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && F) return I(te(F, n, x.id, l.id), "Moved " + R(l.label) + " to " + R(x.label) + " anyway. " + D, O);
      const $ = new H(D, "refused", x.id, l.id);
      throw F && ($.overridable = !0), $;
    }
    return I(te(M, n, x.id, l.id), "Moved " + R(l.label) + " to " + R(x.label) + ".", O);
  }
}
function pi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new H(r === "amount" ? Y.notAmounts : Y.notTasks, "not_on_this_board", n);
}
function Fn(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function Ke(e, t, n = {}) {
  const r = (b) => ({ refused: { index: 0, kind: null, laneId: null, ...b } });
  let o;
  try {
    o = se(e);
  } catch (b) {
    return r({ reason: "The workshop cannot be read: " + (b instanceof Error ? b.message : String(b)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], c = [], f = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [b, S] of t.entries()) {
    const P = S?.kind, I = Zo.find((M) => M.kind === P);
    if (!S || typeof S != "object" || !I)
      return r({
        index: b,
        kind: typeof P == "string" ? P : null,
        code: "invalid_edit",
        reason: "There is no edit called " + R(String(P)) + ". The edits are " + Pt(Zo.map((M) => M.kind)) + "."
      });
    const C = $a(S, I);
    if (C) return r({ index: b, kind: I.kind, code: "invalid_edit", reason: C });
    const N = no(o);
    if (!I.boards.includes(N))
      return r({ index: b, kind: I.kind, code: "not_on_this_board", reason: I.refusals[N] ?? "This workshop does not take " + I.kind + "." });
    const L = (S.kind === "move_card" || S.kind === "set_task" || S.kind === "nest_card" || S.kind === "place_tile") && S.override !== !0, l = (M, D) => {
      if (!L || M !== "refused") return { reason: D };
      const F = Ke(o, [{ ...S, override: !0 }], n);
      return "refused" in F ? { reason: D } : { reason: F.report.overrides?.[0]?.sentence ?? D, overridable: !0 };
    };
    let x;
    try {
      x = Pa(o, S, N, n.selection, f);
    } catch (M) {
      if (!(M instanceof H)) throw M;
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
    const A = o.behaviour && !La(I.kind) && I.kind !== "set_appearance" ? _e().check(o, x.board) : null;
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
      const f = t.lanes.find((g) => g.id === c.id);
      return c.floor !== f.floor || c.cap !== f.cap || c.capacity !== f.capacity;
    });
    if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? Y.launchLanes : n && De(n).fixed?.(e, t) || null;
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
  const n = se(e), r = no(n);
  let o;
  try {
    o = se(t);
  } catch (f) {
    return oo(f instanceof Error ? f.message : String(f), r);
  }
  const i = no(o), d = (f, g) => f.lanes.length === g.lanes.length && f.lanes.every((y) => g.lanes.some((b) => b.id === y.id)), c = (f, g) => f.lanes.every((y, b) => g.lanes[b]?.id === y.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(n, o) ? Y.keepsCards : Y.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return Y.keepsOrder;
  if (fe(n) && i === r && r !== "grid" && !(d(n, o) && c(n, o))) return Qo[r];
  if (fe(n) && i === r) {
    const f = Na(n, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(n, o)) return Y.releaseLanes;
    if (!c(n, o)) return Y.releaseOrder;
    if (o.cards.some((f) => !n.cards.some((g) => g.id === f.id))) return Y.releaseCards;
  }
  return r !== i ? "This board is a " + Ra[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? _e().replacement(n, o) : null;
}
const Wa = ["single", "multi", "truefalse", "order", "match", "sort"], za = ["place", "estimate", "rank", "tree", "slot"], Rd = ["connect", "quadrant", "spot", "band", "route"], _d = (e) => Wa.includes(e), Wd = (e) => za.includes(e), zd = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], yt = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), ja = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, ce = (e) => {
  throw new Error(e);
}, Xo = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : ce(t), Ut = (e, t) => typeof e == "string" && ja.test(e) ? e : ce(t);
function mi(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? ce(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? ce("Use plain text without control characters.") : e.trim();
}
const Vo = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && ce(n + " does not take " + r + ".");
};
function qa(e, t, n) {
  const r = Xo(e, "A knowledge check’s questions are an object.");
  Vo(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && ce("A knowledge check is for practice or graded.");
  const o = Ut(r.tray, "Name the column answer chips start in.");
  t.includes(o) || ce("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > yt.questions) && ce("A knowledge check has 1 to " + yt.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), c = r.questions.map((f, g) => {
    const y = Xo(f, "A question is an object.");
    Vo(y, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const b = Ut(y.qid, "Question IDs are short alphanumeric slugs.");
    d.has(b) && ce("Each question has its own ID."), d.add(b);
    const S = mi(y.prompt, yt.prompt, "Question " + (g + 1));
    (!Array.isArray(y.lanes) || y.lanes.length < 1 || y.lanes.length > yt.columns) && ce("Question " + (g + 1) + " has 2 to " + yt.columns + " columns to answer in.");
    const P = y.lanes.map((C) => Ut(C, "Name a question’s columns by their IDs."));
    new Set(P).size !== P.length && ce("Question " + (g + 1) + " names each column once."), P.some((C) => !t.includes(C)) && ce("Question " + (g + 1) + " names a column that is not on the board."), P.includes(o) && ce("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: b, prompt: S, lanes: P, cards: [] };
    return y.labels !== void 0 && ((!Array.isArray(y.labels) || y.labels.length !== P.length) && ce("Question " + (g + 1) + " says what each of its columns says, one each."), I.labels = y.labels.map((C) => mi(C, yt.label, "A choice"))), (!Array.isArray(y.cards) || y.cards.length < 1 || y.cards.length > yt.sortCards) && ce("Question " + (g + 1) + " has 1 to " + yt.sortCards + " answer chips."), I.cards = y.cards.map((C) => {
      const N = Ut(C, "Name a question’s answer chips by their IDs.");
      return n.includes(N) || ce("Question " + (g + 1) + " names an answer chip that is not on the board."), i.has(N) && ce("Each answer chip answers one question."), i.add(N), N;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: c };
}
const jd = (e, t) => oe().readAnswerQuestions(e, t), qd = (e, t, n) => oe().readQuizKeyEntry(e, t, n);
function Ba(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const Bd = (e, t) => oe().readQuizKey(e, t);
function Da(e, t) {
  const n = e.quiz ?? ce("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && ce("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = Xo(o, "A placement is an object.");
    Vo(i, ["cardId", "laneId", "index"], "A placement");
    const d = Ut(i.cardId, "A placement names a chip by its ID."), c = Ut(i.laneId, "A placement names a column by its ID."), f = n.questions.find((y) => y.cards.includes(d)) ?? ce("That chip is not an answer on this board.");
    r.has(d) && ce("Place each chip once."), r.add(d), c !== n.tray && !f.lanes.includes(c) && ce("That chip answers question " + (n.questions.indexOf(f) + 1) + ": put it in one of its columns.");
    const g = i.index === void 0 ? 0 : i.index;
    return (typeof g != "number" || !Number.isInteger(g) || g < 0 || g > 24) && ce("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: c, index: g };
  });
}
function Dd(e, t) {
  const n = Da(e, t), r = new Map(n.map((f) => [f.cardId, f])), o = e.cards.map((f) => r.has(f.id) ? { ...f, laneId: r.get(f.id).laneId } : { ...f }), i = (f, g) => r.has(f.id) ? r.get(f.id).index : 25 + g, d = o.map((f, g) => ({ card: f, i: g, r: i(f, g) })), c = e.lanes.flatMap((f) => d.filter((g) => g.card.laneId === f.id).sort((g, y) => g.r - y.r || g.i - y.i).map((g) => g.card));
  return { ...e, cards: c };
}
function Fd(e, t) {
  const n = e.quiz ?? ce("This board is not a knowledge check."), r = n.questions.find((g) => g.qid === t) ?? ce("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((g) => o.has(g.id)).map((g) => {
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
const Hd = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Gd(e, t, n) {
  return oe().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Ud(e) {
  return e.score + " of " + e.max;
}
const wi = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Kd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? wi.right : wi.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
const Yd = (e) => oe().answerRuleSentence(e), Jd = (e, t, n) => oe().answerRuleCheck(e, t, n);
function Fa(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function Qd(e, t, n) {
  return oe().readResponseKeyEntry(e, t, n);
}
function Zd(e, t) {
  return oe().readResponse(e, t);
}
function Xd(e, t, n) {
  return oe().gradeResponse(e, t, n);
}
const Ha = ["after-answer", "always", "host"], Vd = ["counts", "distribution", "rank", "heat", "edges"];
function ec(e) {
  if (!Ha.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function Zi(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return oe().readDistribution(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: d, ...c } = n;
    return Zi(c, t);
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
const tc = (e) => oe().tallyRuleSentence(e);
function Ga(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function Xi(e) {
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
  if (i.show === "after-answer" && !d && !Xi(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: f } = Ua(e), g = c[t] ?? 0, y = f ? Math.round(100 * g / f) : 0;
  return n ? y + " percent, " + g + " of " + f : y + "% · " + g;
}
const Ya = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), er = (e) => {
  const [t, n, r] = e.map(Ya);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Ja = (e, t) => {
  const [n, r] = [er(e), er(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function Vi(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; er(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Ja(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const gi = Object.freeze({
  backgroundColor: Ro.sticky.style.backgroundColor,
  textColor: Ro.sticky.style.foregroundColor,
  borderColor: Vi(Ro.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), nc = "#fffdf6", Qa = 48, Nt = 44, vt = 4, xt = 40, Ir = 22, es = 84, yi = (e) => Math.min(Nt, Math.max(Ir, Math.ceil(e * 1.45) + 14)), Ar = 98, Za = 88, Xa = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function ts(e, t, n, r = 228, o = Ir, i = !0) {
  if (!i) {
    const y = Math.min(r, n), b = t + Ar - vt - o, S = { x: e + 8, y: t + 6, width: r, height: Math.max(xt, b - vt - (t + 6)) }, P = { x: e + 8 + Math.round((r - y) / 2), y: b, width: y, height: o };
    return { label: S, counter: P, strip: { x: e + 8, y: S.y + xt + vt, width: r, height: Nt } };
  }
  const d = { x: e + 8, y: t + 6, width: r - Qa, height: xt }, c = d.y + d.height + vt, f = Math.min(es, n), g = { x: e + 8 + r - Nt - vt - f, y: c + (Nt - o) / 2, width: f, height: o };
  return { label: d, counter: g, strip: { x: e + 8, y: c, width: r, height: Nt } };
}
function Va(e, t, n, r = 228, o = Ir, i = xt) {
  const d = Math.min(es, n), c = Math.max(xt, Math.min(i, Ar - 6 - vt)), f = { x: e + 8, y: t + 6, width: r - d - vt, height: c }, g = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((xt - o) / 2)), width: d, height: o };
  return { label: f, counter: g, strip: { x: e + 8, y: f.y + xt + vt, width: r, height: Nt } };
}
function el(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function jo(e, t, n, r) {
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
function oc(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function tl(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), c = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...c && { caption: r(c) } };
  }) };
}
const An = 5, ns = (e) => e.points ?? 1;
function tr(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? ns(r) : 0), 0);
}
function nl(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (f) => ({ laneId: f, label: e.lanes.find((g) => g.id === f)?.label ?? f, weight: tr(e, f) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: c };
}
function ol(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= An ? { label: n[1].trim(), weight: r } : { label: t };
}
const rc = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function ic(e) {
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
function sc(e, t) {
  return rl(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const os = ["firstPrint", "secondPrint", "thirdPrint"], rs = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function ac(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...rs, route: t.route };
  for (const r of os) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function lc(e = new URLSearchParams()) {
  const t = { ...rs };
  for (const r of os) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function dc(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const cc = ["answer", "arrive", "all-placed", "host"], il = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), uc = (e) => oe().readRevealBody(e), fc = (e, t) => oe().readWriteBody(e, t), hc = (e) => oe().revealRuleSentence(e), pc = (e, t) => oe().writeRuleSentence(e, t);
function ki(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Hn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function bi(e, t) {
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
function qo(e) {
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
function yn() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const Kt = {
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
}, cl = "var(--slatebox-board-font, system-ui, sans-serif)", nr = "http://www.w3.org/2000/svg", vi = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function lt(e, t, n) {
  const r = document.createElementNS(nr, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", vi(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", vi(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function Bo(e, t, n) {
  n && (t.setAttribute("data-board-anim", n.kind), Ca() && oe().animateOnce(e, t, n));
}
function Yt(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const c = [];
  for (const f of t)
    if (f.t === "line") {
      const g = lt("line", {
        x1: f.x1,
        y1: f.y1,
        x2: f.x2,
        y2: f.y2,
        "stroke-width": f.width ?? 1,
        ...f.dash ? { "stroke-dasharray": f.dash } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { stroke: f.color });
      e.appendChild(g), Bo(e, g, f.anim);
    } else if (f.t === "rect") {
      const g = lt("rect", {
        x: f.x,
        y: f.y,
        width: Math.max(0, f.w),
        height: Math.max(0, f.h),
        rx: f.rx ?? 0,
        ...f.opacity !== void 0 ? { opacity: f.opacity } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { fill: f.color });
      e.appendChild(g), Bo(e, g, f.anim);
    } else if (f.t === "text") {
      const g = lt("text", {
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
        const S = lt("tspan", { x: f.x, dy: b ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        S.textContent = b < f.lines.length - 1 ? y + " " : y, g.appendChild(S);
      }) : g.textContent = f.text, e.appendChild(g);
    } else {
      if (f.unlink && n) {
        const { cardId: y, waitsOn: b, label: S } = f.unlink, P = b + ">" + y, I = r?.armed === P, C = lt("path", {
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
        }, { stroke: I ? Kt.refuse : "transparent" });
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
          C.style.setProperty("stroke", Kt.accept), C.setAttribute("opacity", "0.35");
        }), C.addEventListener("blur", () => {
          I || (C.style.setProperty("stroke", "transparent"), C.removeAttribute("opacity"));
        }), e.appendChild(C), c.push(C);
      } else if (f.pick && o) {
        const { key: y, label: b } = f.pick, S = lt("path", {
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
          S.style.setProperty("stroke", Kt.accept), S.setAttribute("opacity", "0.35");
        }), S.addEventListener("blur", () => {
          S.style.setProperty("stroke", "transparent"), S.removeAttribute("opacity");
        }), e.appendChild(S), c.push(S);
      }
      const g = lt(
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
      if (e.appendChild(g), Bo(e, g, f.anim), f.arrow) {
        const { x: y, y: b, angle: S } = f.arrow;
        e.appendChild(lt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${y} ${b}) rotate(${S})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const y = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, b = lt("text", {
          x: y.x,
          y: y.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Kt.refuse });
        b.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(b);
      }
    }
  d && c.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function xi(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function ul(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(nr, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(nr, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && xi(i) && r.appendChild(i);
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
      Yt(o, N.filter((A) => !L(A)), I.onUnlink, y, I.onPick), Yt(i, N.filter(L));
      const l = I.above && I.above.parentNode === r ? I.above : null, x = l ? l.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, x === o ? o.nextSibling : x), i.firstChild && (i.parentNode !== r || xi(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, c?.disconnect(), clearTimeout(g), o.remove(), i.remove();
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
}, Gn = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, fl = (e) => e.replace(/\.$/, ""), hl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Sr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return pl(e);
  const t = [], n = nl(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, c = (f) => t.push(d ? { ...f, warn: d } : f);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: Gn(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: Gn(e, i.into) + " needs " + (i.needs ?? []).map((f) => hl[f] ?? f).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, g) => [r[g], f]) });
      else {
        const f = i.from, g = i.to.filter((y) => Math.abs(r.indexOf(y) - r.indexOf(f)) === 1).map((y) => [f, y]);
        c({ icon: "oneway", text: Gn(e, f) + " → " + i.to.map((y) => Gn(e, y)).join(" or ") + " only", seams: g });
      }
  }
  return t;
}
function pl(e) {
  if (!va()) return [];
  let t;
  try {
    t = _e().lines(e);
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
const It = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function is(e, t, n, r, o = 12) {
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
const Cr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function ro(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + It(e.text, 13 * t, n) + 10 * t);
}
function kn(e, t, n, r, o = {}) {
  const i = 24 * r, d = 10 * r, c = n.icon ? 17 * r : 0, f = o.width ?? ro(n, r, o.bold), g = o.ink ?? me.chipInk, y = [{
    t: "path",
    d: Cr(e, t, f, i, i / 2),
    color: n.warn ? me.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? me.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && y.push(...is(n.icon, e + d, t + 6 * r, g, 12 * r));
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
const wl = (e, t) => Math.round(24 * t + It(e.toUpperCase(), 13 * t, !0) * 1.22);
function Ii(e, t, n, r, o = ss) {
  return [
    { t: "path", d: Cr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...is(e, t - 6, n - 6, o.badgeInk)
  ];
}
const ss = {
  title: me.title,
  chip: me.chip,
  chipInk: me.chipInk,
  kicker: me.focus,
  kickerInk: me.focusInk,
  badge: me.badge,
  badgeInk: me.badgeInk,
  badgeLine: me.badgeLine
};
function or(e) {
  const t = e.appearance?.palette;
  if (!t) return ss;
  const n = br(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Ai = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function gl(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), d = [];
  let c = "";
  for (const y of i) {
    const b = c ? c + " " + y : y;
    c && It(b, t, o) > n ? (d.push(c), c = y) : c = b;
  }
  if (c && d.push(c), d.length <= r) return d;
  const f = d.slice(0, r);
  let g = f[r - 1];
  for (; g.length > 1 && It(g + "…", t, o) > n; ) g = g.replace(/\s*\S+$/, "") || g.slice(0, -1);
  return f[r - 1] = g.replace(/[\s,.;:–-]+$/, "") + "…", f;
}
const yl = "Preview · not added yet", rr = 24, Sn = 6, kl = 2.5, ir = (e) => Math.round(Math.min(Sn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Yn = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function as(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Sn, Math.max(1, n.scale ?? 1)), d = i > kl || n.lesson ? [] : Sr(e), c = n.lesson ? rr : 18, f = c * i, g = (n.lesson ? rr + 12 : 30) * i, y = (U, V) => {
    const $e = (n.narrow && V <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (It(U, c * V, !0) <= $e) return U;
    const le = Math.max(3, Math.floor($e / (c * V * 0.58)) - 1);
    return U.slice(0, le).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, b = e.callout, S = !b || !!b.text, P = Math.min(i, 1.6), I = 26 * P, C = Math.round(I * 1.24), N = 1.15 * P, L = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, l = b ? gl(b.text ?? e.title, I, L, 4) : [], x = y(e.title, i), A = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), O = [], M = [S ? 2 + It(y(e.title, 1), c, !0) + 14 : 2];
  n.narrow && d.length && (M[0] = 1 / 0, M.push(2));
  for (const U of d) {
    const V = ro(U, 1);
    let $e = M.findIndex((le) => le + V <= A);
    $e < 0 && (M.push(2), $e = M.length - 1), O.push({ x: M[$e], row: $e, item: U, width: V }), M[$e] += V + 6;
  }
  const D = O.map((U) => ({ x: r + Math.round(U.x * i), row: U.row, item: U.item, width: ro(U.item, i) })), F = !S && !D.length ? 0 : Math.max(1, ...D.map((U) => U.row + 1)), $ = o - 14 * i - F * g, _ = 24 * N, Z = b ? $ - (F ? 6 * i : 0) - l.length * C - 10 * P - _ : $, re = b ? wl(b.kicker, N) : 0, J = b ? r + 2 + Math.max(re, ...l.map((U) => It(U, I, !0))) : r, q = !!(n.focused || n.draft), G = n.narrow ? 8 : 16, Te = q ? { x: r - G, y: Z - 18 * i, width: t.width + 2 * G, height: o + t.height + G - (Z - 18 * i) } : null, Ee = Math.max(i, n.tagScale ?? i), ze = Te ? Te.y - 12 * Ee : Z, Fe = Math.max(S ? r + 2 + It(x, f, !0) : r, J);
  return {
    k: i,
    tagK: Ee,
    legend: d,
    placed: D,
    rows: F,
    title: x,
    titleShown: S,
    titleY: $,
    titleSize: f,
    titleRight: Fe,
    rowH: g,
    frame: Te,
    top: ze,
    callout: b ? { kicker: b.kicker, y: Z, kickerK: N, kickerH: _, kickerWidth: re, prompt: l, promptSize: I, promptLead: C, promptScale: P } : null
  };
}
function sr(e, t, n = {}) {
  const r = as(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((y) => y.x + y.width)), d = o ? o.x : 0, c = r.top, f = Math.max(o ? o.x + o.width : t.width, i), g = o ? o.y + o.height : t.height;
  return { x: d, y: c, width: f - d, height: g - c };
}
function Si(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleShown: c, titleY: f, titleSize: g, rowH: y, frame: b, callout: S } = as(e, t, n), P = !!n.lesson, I = t.x ?? 0, C = or(e), N = [];
  if (b) {
    const L = Cr(b.x, b.y, b.width, b.height, 18);
    n.focused && N.push({ t: "path", d: L, color: me.focus, width: 12, strokeOpacity: 0.1, fill: me.focusTint, role: "focus-glow" }), N.push({
      t: "path",
      d: L,
      color: n.focused ? me.focus : me.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (S) {
    N.push(...kn(I + 2, S.y, { text: S.kicker.toUpperCase() }, S.kickerK, { fill: C.kicker, ink: C.kickerInk, bold: !0, role: "board-callout-kicker", width: S.kickerWidth }));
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
      font: Ai
    });
  }
  c && N.push({
    t: "text",
    x: I + 2,
    y: f + (P ? rr + 3 : 19) * r,
    text: d,
    color: C.title,
    size: g,
    bold: !0,
    role: "board-title",
    ...P && { font: Ai }
  });
  for (const L of i) N.push(...kn(L.x, f + L.row * y + 2 * r, L.item, r, { fill: C.chip, ink: C.chipInk }));
  if (b) {
    const L = b.y - 12 * o;
    if (n.focused) {
      const l = { text: "Editing" };
      N.push(...kn(b.x + 18, L, l, o, { fill: me.focus, ink: me.focusInk, bold: !0, role: "focus-tag" })), N.push(...kn(
        b.x + 18 + ro(l, o, !0) + 6 * o,
        L,
        { text: "Done" },
        o,
        { fill: me.halo, ink: me.focus, line: me.focus, bold: !0, role: "focus-done" }
      ));
    } else
      N.push(...kn(b.x + 18, L, { text: yl }, o, { fill: me.previewFill, ink: me.previewInk, bold: !0, role: "draft-tag" }));
  }
  return N;
}
function Ci(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((d) => d.laneId === i);
  for (const i of Sr(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: c, strip: f } = ts(d.x, d.y, 0);
      r.push(...Ii(i.icon, c.x + Nt / 2, f.y + f.height / 2, "badge-" + i.lane, or(e)));
    }
    for (const [c, f] of i.seams ?? []) {
      const g = o(c), y = o(f);
      !g || !y || g.row !== y.row || r.push(...Ii(i.icon, (g.x + g.width + y.x) / 2, g.y + Ar + Za / 2, "seam-" + c + ">" + f, or(e)));
    }
  }
  return r;
}
function bl(e) {
  const t = Sr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const mc = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Oi = "http://www.w3.org/2000/svg";
function Li(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function vl(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Oi, "g") : null, r = typeof document < "u" ? document.createElementNS(Oi, "g") : null;
  for (const y of [n, r])
    y?.setAttribute("data-board-chrome", ""), y?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (y) => ({ layout: y.layout, focused: y.focused, draft: y.draft, scale: y.scale, tagScale: y.tagScale, narrow: y.narrow, places: y.places, room: y.room, ...y.lesson && { lesson: !0 } }), c = (y, b) => {
    const S = sr(y.board, y.size, b);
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
      const b = Math.min(i.maxScale ?? Sn, ir(y));
      return c(i, { ...d(i), scale: b, tagScale: i.maxScale === 1 ? 1 : Yn(y, !!(i.narrow && !i.draft), b) });
    },
    plainBox() {
      return i ? c(i, f(i)) : null;
    },
    paintPlain(y, b) {
      if (!i) return;
      const S = f(i);
      y.removeAttribute("data-workshop-focused"), Yt(y, Si(i.board, { width: i.size.width, height: i.size.height }, S)), b && (b.removeAttribute("data-workshop-focused"), Yt(b, Ci(i.board, S)));
    }
  };
  return Li(e).add(g), {
    draw(y) {
      if (o || !t || !n || !r) return;
      i = y;
      const b = d(y);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${y.origin.x} ${y.origin.y})`), I.toggleAttribute("data-workshop-focused", !!y.focused), I.toggleAttribute("data-workshop-draft", !!y.draft), I.setAttribute("data-board-scope", y.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", bl(y.board)), Yt(n, Si(y.board, { width: y.size.width, height: y.size.height }, b)), Yt(r, Ci(y.board, b));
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
      o = !0, Li(e).delete(g), n?.remove(), r?.remove();
    }
  };
}
const ar = "handle-_link-", lr = "handle-_route-", Cn = 40, ls = 44;
function Do(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(Cn, Math.ceil(ls / t)));
}
function ds(e) {
  if (e.startsWith(ar)) return { kind: "link", from: e.slice(ar.length) };
  if (e.startsWith(lr)) {
    const [t, n] = e.slice(lr.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const cs = (e) => !!e.lanes[0]?.station, St = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Or(e) {
  const { places: t } = et(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function Mi(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, g = Math.min(c, f), y = Math.hypot(i, d) || 1;
  return { x: r + i * g + i / y * n, y: o + d * g + d / y * n };
}
function us(e) {
  if (!cs(e)) return [];
  const t = Or(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = t.get(i);
        if (!d) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, g = Mi(o, f, -8), y = Mi(d, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: g.x, y1: g.y, x2: y.x, y2: y.y });
      }
  }
  return n;
}
function xl(e, t) {
  for (const [n, r] of Or(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function fs(e, t, n = Cn) {
  if (!cs(e)) return [];
  const r = Or(e), o = n / Cn, i = (c, f, g, y, b) => ({ options: {
    id: c,
    name: y,
    text: b ? "+" : "",
    xPos: t.x + f - n / 2,
    yPos: t.y + g - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: ct(n, n, n / 2),
    backgroundColor: b ? "#2f5fd0" : "#fffef8",
    foregroundColor: b ? "#ffffff" : "#2f5fd0",
    borderColor: b ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const c of e.lanes) {
    const f = r.get(c.id);
    f && d.push(i(ar + c.id, f.x + f.width, f.y + f.height, "Draw a path from " + c.label, !0));
  }
  for (const c of us(e))
    d.push(i(lr + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + St(e, c.from) + " to " + St(e, c.to), !1));
  return d;
}
function Il(e, t) {
  const n = ds(t);
  return n ? n.kind === "link" ? `Draw a path from ${St(e, n.from)}: drag it onto another step.` : `End of the path from ${St(e, n.from)} to ${St(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function Al(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((d) => d.id === t.from);
  if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${St(e, n)}.` };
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
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? Cn, i = Math.max(24, o * ls / Cn);
  for (const d of us(e)) {
    const c = St(e, d.from) + " to " + St(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, g = !r && t.picked === d.key;
    n.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: g ? Kt.accept : "transparent", width: g ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + c + (g ? ", selected" : "") } });
  }
  if (t.clamp) {
    const d = fs(e, { x: 0, y: 0 }, o).find((g) => g.options.id === t.clamp.name)?.options, c = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: f, text: t.clamp.text, color: Kt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let hs = null;
const dr = /* @__PURE__ */ new Set();
function wc(e) {
  hs = e;
  for (const t of dr) t();
}
const Ti = "#1f7a5c", Ei = "#5b9a85", Fo = "#c2410c", Ol = "#a8761b", Ll = {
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
}, $i = { canMove: !1, canSelect: !1 }, Ho = "A card's line joins notes and cards on its own board.", bn = /* @__PURE__ */ new WeakMap();
function Ml(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function gc(e, t, n = {}) {
  const r = Tn(n.scope);
  let o = se(t);
  const i = n.kit, d = (s) => !!fe(s) && !i;
  if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? ul(e, Cl) : void 0), f = n.chrome === !1 ? null : vl(e);
  let g = 1, y = 1, b = null, S = null, P = /* @__PURE__ */ new Set(), I = null, C = null;
  const N = !!n.draft, L = !!n.still, l = Number(n.chromeMaxScale), x = L ? 1 : Math.min(Sn, Math.max(1, Number.isFinite(l) ? l : Sn));
  let A = !!n.readOnly || N || L;
  const O = !!n.answering, M = !!n.lesson, D = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)) || o.kind === "axis" && Fa(o).includes(s);
  let F = n.release ?? null, $ = n.earlier ?? null;
  const _ = (s) => O && !!i?.cardOfPart && D(i.cardOfPart(o, s) ?? ""), Z = (s) => O && Hn(o).has(s), re = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let J = A || d(o), q = !1;
  const G = /* @__PURE__ */ new Map(), Te = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map(), ze = /* @__PURE__ */ new Map(), Fe = /* @__PURE__ */ new Map();
  let U = null, V = null, $e = null, le = null, we = null;
  const Ae = /* @__PURE__ */ new Map(), tn = /* @__PURE__ */ new Map(), zt = /* @__PURE__ */ new Map();
  let he = null, Se = null;
  function tt(s, a) {
    Se && clearTimeout(Se.timer), Se = { name: s, reason: a, timer: setTimeout(() => {
      Se = null, q || K(C ?? o);
    }, 3e3) };
  }
  let He = Promise.resolve(), Je = null, ge = Ni(n.layout, M), Ce = ge;
  const Pe = { ...n.style, ...M && { lesson: !0 } };
  let je = /* @__PURE__ */ new Map(), jt = /* @__PURE__ */ new Set(), Rr = null, Ge = !1, En = n.controls ?? "off", Ct = null, wo = null;
  const _r = () => Ft();
  dr.add(_r);
  let nn = Do(1), $n = null, on = null, Ot = null, Pn = !1;
  const Ne = /* @__PURE__ */ new Map();
  st(o);
  const ee = n.origin ? { x: n.origin.x, y: n.origin.y } : El(e), Nn = r ? r + ":" : "", qe = (s) => Fe.get(s) ?? (Nn ? s.startsWith(Nn) ? s.slice(Nn.length) : null : s), Wr = (s) => Oe(s)?.kind === "column" && !/^column-q-/.test(qe(s) ?? ""), Oe = (s) => {
    const a = qe(s);
    return a === null ? null : Ml(a);
  };
  function xe(s) {
    const a = ze.get(s);
    if (a) return a;
    const u = Nn + s;
    if (G.has(u) && !Fe.has(u) || !e.nodes.one?.(u)) return u;
    const p = _s(u, (w) => !!e.nodes.one?.(w) || Fe.has(w));
    return ze.set(s, p), Fe.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${u}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function rn(s, a = 1) {
    let u = [];
    try {
      u = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return u.length ? md(s, u, a) : { x: s.x, y: s.y };
  }
  function qs(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: u, height: p } = i ? i.places(o, ge) : st(o);
    let w = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= ee.x + u && h.y < ee.y + p && h.y + h.height > ee.y && (w = Math.min(w, h.x - 32 - ee.x));
    return Number.isFinite(w) ? { ...s, maxWidth: w } : s;
  }
  function Bs(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (u) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", u);
    }
    return a.some((u) => [u.x, u.y, u.width, u.height].every(Number.isFinite) && s.x < u.x + u.width && s.x + s.width > u.x && s.y < u.y + u.height && s.y + s.height > u.y);
  }
  function Ds(s, a) {
    const u = [...bn.get(e) ?? []].filter((k) => k !== yo);
    if (!u.length) return null;
    const { id: p, note: w } = Xr(s, a), h = { id: p, options: w }, m = Ko(o, s).some((k) => o.cards.some((v) => v.id !== s && (v.id === k.parentId || v.id === k.childId)));
    for (const k of u) {
      let v = null;
      try {
        v = k.verdict(h, a);
      } catch (T) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", T);
      }
      if (v) return { board: k, ...v, reason: m ? Ho : v.reason };
    }
    return null;
  }
  function Fs(s, a, u, p) {
    const { added: w, answer: h } = Wn(a, u, "", !0), m = rn(u), k = () => {
      if (!w || e.nodes.one(w.id) !== w) return;
      let v;
      try {
        v = s.take(w, p, m);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const T = Math.round(m.x), E = Math.round(m.y);
      w.position?.(T, E, () => e.updateSelectionResizeRotate?.(), void 0, yn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [qo({ ...w.options, x: T, y: E })] });
    };
    !h || typeof h.then != "function" ? k() : h.then((v) => {
      v === !0 && !q && k();
    }, () => {
    });
  }
  const Qe = {
    governs(s) {
      if (G.get(s.id) !== s) return null;
      const a = Oe(s.id)?.kind;
      return a === "card" && O && Z(Oe(s.id).key) ? { canMove: !1, canEditText: !J && !C, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !J && D(Oe(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !J, canEditText: !J && !C && o.kind !== "release-plan", canConnect: cn() } : a === "lane" ? { canMove: !1, canEditText: !J && !C && !O } : a === "handle" && O ? _(qe(s.id)) ? { canMove: !J && !C, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : $i : a === "handle" ? { canMove: !J && !C && !O, canEditText: !1, ...!ge.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ge.narrow && { edgePan: !1 } } : $i;
    },
    onStart(s, a) {
      const u = Oe(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (u.kind === "handle") {
        const m = J || C ? null : i ? i.handleDrag(o, qe(s.id), p, ge) : ua(qe(s.id));
        return m ? (ye(), pt(), Se && (clearTimeout(Se.timer), Se = null), I = { name: qe(s.id), follow: m, last: null }, !0) : !1;
      }
      const w = u.key;
      if (J || C || !o.cards.some((m) => m.id === w) || O && !D(w)) return !1;
      ye(), pt();
      let h = null;
      try {
        h = (i?.chooser ?? n.chooseCandidate)?.(o, w, p, ge) ?? null;
      } catch (m) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", m);
      }
      return U = { cardId: w, evaluate: h, grab: p, outcome: { kind: "home" } }, K(o, { skip: w }), !0;
    },
    onMove(s, a) {
      if (I) {
        I.last = I.follow(it(a)), K(I.last.next, { grip: I.name, layout: qs(I.last.layout) }), Q(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!U) return;
      const u = Dr(U.cardId, a, U.evaluate);
      if (Tl(u, U.outcome)) return;
      U.outcome = u;
      const p = u.kind === "candidate" ? u.next : null;
      K(p ?? o, { skip: U.cardId }), Q(n.onPreview, p);
    },
    onEnd(s, a) {
      if (I) {
        const { follow: m, name: k } = I, v = m(it(a));
        if (I = null, Q(n.onPreview, null), v.refusal) {
          tt(k, v.refusal), K(o), e.announce?.(v.refusal), Q(n.onRefuse, { laneId: null, reason: v.refusal });
          const E = v.override && Pi(v.override.edit);
          E && hn(E, o.cards.find((W) => W.id === E)?.laneId ?? "", v.refusal, v.override);
        } else jn(v.next, {}) || K(o);
        const T = Po(o, qe(s.id));
        return T ? { accept: !0, settle: T } : { accept: !1 };
      }
      if (!U) return { accept: !1 };
      const { cardId: u, evaluate: p } = U, w = Dr(u, a, p), h = o.cards.find((m) => m.id === u);
      if (U = null, Q(n.onPreview, null), w.kind === "candidate" && i) {
        if (!jn(w.next, { cardId: u, laneId: w.laneId }, u))
          return K(o, { skip: u }), { accept: !1 };
        w.said && (tt("card-" + u, w.said), e.announce?.(w.said));
        const m = Po(o, qe(s.id));
        return m ? { accept: !0, settle: m } : { accept: !0 };
      }
      if (w.kind === "candidate") {
        o = w.next, K(o, { skip: u });
        const m = o.lanes.find((T) => T.id === w.laneId);
        e.announce?.(`${ne(h)} moved to ${m.label}. ${kt(o, m.id)}.`);
        const k = o.rank?.lane === w.laneId ? { index: oe().rankOrder(o).indexOf(u) } : {};
        Q(n.onChange, Be(o), { cardId: u, laneId: w.laneId, ...k });
        const v = Po(o, qe(s.id));
        return v ? { accept: !0, settle: v } : { accept: !0 };
      }
      if (w.kind === "refused") {
        const m = w.override ? w.override.to ?? i?.overrideWords?.(o, w.override.edit) : void 0;
        ia(ne(h), { cardId: u, laneId: w.laneId, reason: w.reason }, m ?? (i && w.laneId === h.laneId ? "there" : void 0));
        const k = s?.id;
        k && setTimeout(() => {
          q || e.effect?.(k, "shake");
        }, 200), w.near && tt("card-" + u, w.reason), i ? w.override && hn(u, w.laneId, w.reason, w.override) : w.near || hn(u, w.laneId, w.reason);
      } else if (w.kind === "outside" && Uo() && !nt() && !O) {
        const m = Jn(o, u);
        if (!m) {
          const k = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = Ds(u, a);
          if (v?.reason)
            return K(o, { skip: u }), v.board.flash(v.laneId, v.reason), e.announce?.(`${ne(h)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), Q(n.onRefuse, { cardId: u, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return Fs(v.board, u, k, a), { accept: !0 };
          const T = Bs(k);
          return Wn(u, T ? rn(k) : k, T ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        K(o, { skip: u }), e.announce?.(m), Q(n.onRefuse, { cardId: u, laneId: null, reason: m });
      } else
        K(o, { skip: u }), w.kind === "outside" && (e.announce?.(`${ne(h)} was not dropped on a lane. It stays where it was.`), Q(n.onRefuse, { cardId: u, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, Q(n.onPreview, null), K(o);
        return;
      }
      const a = U && o.cards.find((u) => u.id === U.cardId);
      U = null, Q(n.onPreview, null), K(o, { skip: Oe(s.id)?.key }), a && e.announce?.(`Move cancelled. ${ne(a)} stays where it was.`);
    },
    onTextCommit(s, a, u) {
      const p = Oe(s.id);
      if (p?.kind === "card" && Z(p.key)) {
        if (J || C) return !1;
        const B = Hn(o).get(p.key), j = bi(B, a === Ao(p.key, !0) ? "" : a), ie = re.get(p.key) ?? "";
        return j === ie ? (K(o), !1) : (j ? re.set(p.key, j) : re.delete(p.key), e.announce?.(j ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), Q(n.onChange, Be(o), { cardId: p.key, write: { cardId: p.key, text: j } }), K(o), Ao(p.key));
      }
      if (!p || J || C || O) return !1;
      const w = p.kind === "card" ? pr(o.cards.find((B) => B.id === p.key) ?? {}) : null;
      w && (a = a.split(`
`).filter((B) => B.trim() !== w).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const m = p.kind === "card" ? Hn(o).get(p.key) : void 0;
      m && (h = bi({ ...m, private: !1 }, h));
      const k = p.kind === "lane" ? o.lanes.find((B) => B.id === p.key)?.label : void 0;
      k && h.endsWith("…") && k !== h && k.startsWith(h.slice(0, -1).trimEnd()) && (h = k);
      const v = [], T = fe(o), E = T && p.kind === "card" ? De(T).renamed(o, p.key, h) : null;
      E && (h = E.label, v.push(...E.edits));
      const W = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      v.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const X = Ke(o, v);
      if ("refused" in X) {
        const { reason: B } = X.refused;
        return e.announce?.(`${u} keeps its name. ${B}`), Q(n.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: W, reason: B }), !1;
      }
      if (JSON.stringify(X.workshop) === JSON.stringify(o))
        return K(o), !1;
      const z = p.kind === "card";
      return z && e.beginHostStep?.(), o = X.workshop, p.kind === "card" && tn.set(p.key, h), z && e.endHostStep?.(), K(o), e.announce?.(E ? X.report.edits.map((B) => B.said).join(" ") : `${u} renamed to ${h}.`), Q(n.onChange, Be(o), { rename: W, ...i ? { edits: v } : {} }), E ? !1 : h;
    },
    onKeyDown(s, a) {
      const u = Oe(s.id);
      if (J || C || U || I || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (le && (le.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== le.key) && Gr(), le && a.key === "Escape")
        return a.preventDefault(), Gr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (le && a.key === "Enter") {
        a.preventDefault();
        const m = le.choices[le.at];
        return le = null, Q(n.onPreview, null), o = m.next, K(o), e.announce?.(m.done), Q(n.onChange, Be(o), { ...u?.kind === "card" ? { cardId: u.key } : {}, edits: m.edits }), !0;
      }
      const p = i?.keyChoices?.(o, qe(s.id), a.key);
      if (p) {
        a.preventDefault();
        const m = [], k = [];
        for (const E of typeof p == "string" ? [] : p) {
          const W = Ke(o, E.edits);
          "refused" in W ? k.push(`${E.said}: ${W.refused.reason}`) : m.push({ ...E, next: W.workshop, done: W.report.edits.map((X) => X.said).join(" ") });
        }
        if (!m.length)
          return e.announce?.(typeof p == "string" ? p : k.join(" ")), !0;
        const v = le && le.node === s.id ? (le.at + 1) % m.length : 0;
        le = { node: s.id, key: a.key.toLowerCase(), choices: m, at: v }, K(m[v].next), Q(n.onPreview, m[v].next);
        const T = m.length > 1 ? ` (${v + 1} of ${m.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${m[v].said}${T} Enter to make it, Escape to cancel.`), !0;
      }
      const w = i?.keyEdit?.(o, qe(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (w) {
        a.preventDefault();
        const m = Ke(o, w);
        if ("refused" in m) {
          e.announce?.(m.refused.reason), Q(n.onRefuse, { laneId: m.refused.laneId, ...u?.kind === "card" ? { cardId: u.key } : {}, reason: m.refused.reason });
          const k = w.length === 1 && m.refused.overridable ? Pi(w[0]) : null;
          k && hn(k, o.cards.find((v) => v.id === k)?.laneId ?? "", m.refused.reason, { edit: w[0] });
        } else jn(m.workshop, u?.kind === "card" ? { cardId: u.key } : {});
        return !0;
      }
      if (u?.kind !== "card") return !1;
      const h = o.cards.find((m) => m.id === u.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), Hr(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && o.rank?.lane === h.laneId && !Fr()) {
        a.preventDefault();
        const m = oe().rankStep(o, h.id, a.key === "ArrowUp" ? -1 : 1);
        return m.board && (o = m.board, K(o), Q(n.onChange, Be(o), { cardId: h.id, laneId: h.laneId, index: m.at })), e.announce?.(ne(h) + m.said), !0;
      }
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && Fr())
        return a.preventDefault(), Hr(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (V?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: m, next: k, spot: v } = V;
        if (V = null, m === null)
          return Q(n.onPreview, null), Wn(h.id, v), !0;
        const T = o;
        o = k, K(o), ht(m), Q(n.onPreview, null);
        const E = o.lanes.find((W) => W.id === m);
        return e.announce?.(`${ne(h)} moved to ${E.label}. ${kt(o, m)}.`), Q(n.onChange, Be(o), { cardId: h.id, laneId: m, ...i ? { edits: i.editsBetween(T, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), pt(), e.announce?.(`Move cancelled. ${ne(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => G.get(a.id) === a).map((a) => a.id);
      Pn = s.length === 1, G.clear(), Te.clear(), Ee.clear(), Ne.clear(), ze.clear(), Fe.clear(), U = null, V = null, K(C ?? o, { animate: !1 }), s.length === 1 && (He = He.then(() => {
        Pn = !1;
        const a = G.get(s[0]);
        if (!q && a && !(e.getSelectedNodes?.() ?? []).length) {
          const u = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
        }
        qt();
      }));
    }
  };
  Qe.onFreeMove = (s, a) => {
    if (!sn() || s.options?.isComment) return ko();
    const u = an(a), p = ln(s), w = dn(s), h = o.lanes.filter((v) => !w && Et(o, v.id, p) === null).map((v) => v.id), m = u && i?.noteUnder?.(o, it(a), ge);
    m && (p.under = m), Eo(p, a);
    const k = u ? w ?? Et(o, u, p) : null;
    we && we.noteId === s.id && we.laneId === u && we.refusal === k || (we = { noteId: s.id, laneId: u, refusal: k, open: h }, ot());
  }, Qe.onFreeDrop = (s, a, u) => {
    if (ko(), !sn() || s.options?.isComment) return;
    const p = an(a);
    if (!p) return;
    const w = ln(s), h = i?.noteUnder?.(o, it(a), ge);
    h && (w.under = h), To(w, a), Eo(w, a);
    const m = o.lanes.find((v) => v.id === p), k = dn(s) ?? Et(o, p, w);
    return k ? (ye(!1), he = { laneId: p, reason: k, timer: setTimeout(() => ye(), 1500) }, ot(), e.announce?.(`${bo(w.label)} can't go in ${m.label}. ${k}`), Q(n.onRefuse, { noteId: s.id, laneId: p, reason: k }), "refused") : (Io([{ node: s, offer: w, from: u }], p), "taken");
  }, Qe.onFreeGroupDrop = (s, a, u) => {
    if (ko(), !sn() || s.some((k) => k.options?.isComment)) return;
    const p = an(a);
    if (!p) return;
    const w = o.lanes.find((k) => k.id === p), h = s.map((k) => ({ node: k, offer: To(ln(k), a) })), m = Js(h, p);
    if (m) {
      ye(!1), he = { laneId: p, reason: m, timer: setTimeout(() => ye(), 1500) }, ot(), e.announce?.(`${Ur(h.map((k) => bo(k.offer.label)))} can't go in ${w.label}. ${m}`);
      for (const { node: k } of h) Q(n.onRefuse, { noteId: k.id, laneId: p, reason: m });
      return "refused";
    }
    return Io(h.map((k, v) => ({ ...k, from: u?.[v] })), p), "taken";
  }, Qe.onFreeTextCommit = (s) => {
    if (!sn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, u = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = an(u);
    if (!p) return;
    const w = To(ln(s), u), h = o.lanes.find((W) => W.id === p), m = dn(s) ?? Et(o, p, w);
    if (!m) {
      Io([{ node: s, offer: w }], p);
      return;
    }
    ye(!1), he = { laneId: p, reason: m, timer: setTimeout(() => ye(), 1500) }, ot(), e.announce?.(`${bo(w.label)} can't go in ${h.label}. ${m} It is beside the board.`), Q(n.onRefuse, { noteId: s.id, laneId: p, reason: m });
    const { width: k } = st(o), v = rn({ x: ee.x + k + 32, y: a.y ?? ee.y, width: a.width ?? 0, height: a.height ?? 0 }), T = Math.round(v.x), E = Math.round(v.y);
    s.position(T, E, () => e.updateSelectionResizeRotate?.(), void 0, yn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [qo({ ...s.options, x: T, y: E })] });
  }, Qe.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...Ae], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Qe.onUndoRestore = (s, a) => {
    if (q) return;
    const u = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), w = (h) => Ae.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const m = w(h), k = o.cards.find((T) => T.id === m);
      if (!k || u.has(m)) continue;
      o = se({ ...o, cards: o.cards.filter((T) => T !== k), lines: Gt(o.lines, m, h) }), K(o);
      const v = Q(n.onChange, Be(o), { cardId: m, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, v), Go(v);
    }
    for (const h of a.removed) {
      const m = w(h), k = u.get(m);
      if (!k || o.cards.some((j) => j.id === m)) continue;
      const v = (s?.lines ?? []).filter((j) => j.parentId === m || j.childId === m), T = wr(o, k), E = {
        id: m,
        label: T,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [k.laneId, ...o.lanes.map((j) => j.id)].find((j) => vn(o, j, E));
      if (!W) {
        e.announce?.(`${ne(k)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = na(vn(o, W, E), m, s?.cards ?? []), m !== h && Ae.set(h, m), K(o);
      const X = o.cards.findIndex((j) => j.id === m), z = o.cards.slice(X + 1).find((j) => j.laneId === W)?.id, B = Q(n.onChange, Be(o), { cardId: m, laneId: W, noteToCard: {
        noteId: h,
        label: T,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...z ? { before: z } : {},
        ...v.length ? { lines: Gt(v, m, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, B), Go(B);
    }
    for (const h of u.values()) {
      const m = o.cards.find((T) => T.id === h.id);
      if (!m || m.label === h.label || tn.get(h.id) !== m.label) continue;
      const k = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], v = Ke(o, k);
      "refused" in v || (o = v.workshop, tn.set(h.id, h.label), K(o), e.announce?.(`${ne(m)} is called ${ne(h)} again.`), Q(n.onChange, Be(o), { rename: { cardId: h.id, label: h.label }, ...i ? { edits: k } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && ta(s.lines);
  };
  let go = !1;
  Qe.onNodeAdded = (s) => {
    q || G.get(s.id) === s || (ki(o)?.notes?.includes(s.id) && (rt.delete(s.id), queueMicrotask(() => {
      q || Promise.resolve(s.ready).then(() => {
        q || So(pn ?? o);
      }, () => {
      });
    })), !go && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (go = !0, queueMicrotask(() => {
      go = !1, q || ot();
    })));
  }, Qe.onLine = (s, a) => {
    q || queueMicrotask(() => {
      q || Vs(s, a);
    });
  };
  const Hs = e.setDragPolicy(Qe), yo = {
    verdict(s, a) {
      if (!sn()) return null;
      const u = an(a);
      if (!u) return null;
      const p = ln(s), w = i?.noteUnder?.(o, it(a), ge);
      return w && (p.under = w), Eo(p, a), { laneId: u, laneLabel: o.lanes.find((h) => h.id === u).label, reason: dn(s) ?? Et(o, u, p) };
    },
    take: (s, a, u) => Qe.onFreeDrop?.(s, a, u),
    flash(s, a) {
      q || !o.lanes.some((u) => u.id === s) || (ye(!1), he = { laneId: s, reason: a, timer: setTimeout(() => ye(), 1500) }, ot());
    }
  };
  bn.has(e) || bn.set(e, /* @__PURE__ */ new Set()), bn.get(e).add(yo);
  const Gs = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    qt(), ri(), En === "selected" && Ft();
  }) : void 0;
  let Rn = null;
  const zr = (s) => {
    const u = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = u && G.has(u) ? ni(u) : null;
    p !== Rn && (Rn = p, ri());
  };
  c && e.element?.addEventListener?.("pointerover", zr);
  const jr = (s) => {
    if (V && pt(), S && !s?.target?.closest?.("[data-board-pick]") && (S = null, Re && mt(Re), queueMicrotask(qt)), on = null, Ot && (clearTimeout(Ot), Ot = null), !s || q || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => xe(ae.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const u = o.lanes.flatMap((h) => [ae.caption(h.id), ae.column(h.id)]).map((h) => G.get(xe(h))).filter(Boolean), p = u.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), u, { padding: 0 }) : null, w = p ? Oe(p.id) : null;
    w && (on = { pointerId: s.pointerId, laneId: w.key, x: s.clientX, y: s.clientY });
  }, qr = (s) => {
    const a = on;
    on = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (Ot = setTimeout(() => {
      if (Ot = null, q || U || I || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const u = G.get(xe(ae.lane(a.laneId)));
      u && e.selectNodes?.([u]);
    }, 350));
  }, Br = () => {
    on = null;
  };
  e.element?.addEventListener?.("pointerdown", jr, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", qr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Br, !0), la(), K(o, { animate: !1 });
  function Dr(s, a, u) {
    const p = o.cards.find((E) => E.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const E = it(a), W = i.refusalAt(o, s, U?.grab ?? { x: 0, y: 0 }, E, ge);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: X, height: z } = st(o), B = E.y >= 0 && E.y <= z;
      if (W?.override && B && (E.x < -40 || E.x > X + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (E.x < -40 || E.y < -40 || E.x > X + 40 || E.y > z + 40) return { kind: "outside" };
      let j = o;
      try {
        j = u?.(E) ?? o;
      } catch (ie) {
        console.warn("WORKSHOP: the board kit's chooser threw", ie);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((ie) => ie.id === s)?.laneId ?? p.laneId, next: j, ...W && { said: W.reason } };
    }
    const w = o.lanes.map((E) => G.get(xe(ae.column(E.id)))).filter(Boolean), h = e.hitTestNodes(a, w, { padding: 6 }), m = h ? Oe(h.id).key : null;
    if (!m) return { kind: "outside" };
    if (o.rank?.lane === m) {
      const E = Us(s, m, a);
      if (m === p.laneId) return E === o ? { kind: "home" } : { kind: "candidate", laneId: m, next: E };
      if (E) return { kind: "candidate", laneId: m, next: E };
    }
    if (m === p.laneId) return { kind: "home" };
    const k = At(o, s, m);
    if (!k) return { kind: "refused", laneId: m, reason: dt(o, s, m) ?? "That move is not available." };
    if (!u) return { kind: "candidate", laneId: m, next: k };
    let v = null;
    try {
      v = u({ x: a.x - ee.x, y: a.y - ee.y });
    } catch (E) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", E), { kind: "candidate", laneId: m, next: k };
    }
    const T = v?.cards.find((E) => E.id === s)?.laneId;
    return !v || !T || T === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: T, next: v };
  }
  function Us(s, a, u) {
    const p = o.cards.find((h) => h.id === s).laneId === a ? o : At(o, s, a), w = p && et(o, { layout: ge, rows: Co() }).places.find((h) => h.laneId === a);
    return w ? oe().rankDropped(o, p, s, it(u).y - w.y - We.top - We.height / 2, We.row) : p;
  }
  function Fr() {
    return i ? !1 : new Set(et(o, { layout: ge }).places.map((s) => s.row)).size > 1;
  }
  function Hr(s, a, u = !1) {
    const p = o.cards.find((z) => z.id === s), w = _i(o, s), h = V?.cardId === s && V.laneId === null ? V.side : void 0;
    if (h !== void 0) {
      if (u || a === h) return;
      const z = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (pt(), z.id === p.laneId) {
        ht(z.id, C ?? o), e.announce?.(`${ne(p)} is back in ${z.label}.`);
        return;
      }
      if (w.includes(z)) {
        const j = At(o, s, z.id);
        V = { cardId: s, laneId: z.id, next: j }, K(j), ht(z.id, j), Q(n.onPreview, j), e.announce?.(`${ne(p)} to ${z.label}: ${kt(j, z.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = dt(o, s, z.id) ?? "That move is not available.";
      ye(), he = { laneId: z.id, reason: B, timer: setTimeout(() => ye(), 1500) }, K(C ?? o), ht(z.id, C ?? o), e.announce?.(`${ne(p)} can't move to ${z.label}. ${B}`), Q(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    const m = V?.cardId === s ? V.laneId : p.laneId;
    let k;
    if (u) {
      const { places: z } = et(o, { layout: ge }), B = z.find((j) => j.laneId === m);
      k = z.filter((j) => j.column === B.column && (j.row - B.row) * a > 0).sort((j, ie) => (j.row - ie.row) * a).map((j) => o.lanes.find((ie) => ie.id === j.laneId));
    } else {
      const z = o.lanes.findIndex((B) => B.id === m);
      k = a > 0 ? o.lanes.slice(z + 1) : o.lanes.slice(0, z).reverse();
    }
    const v = k[0] && !w.includes(k[0]) ? k[0] : null, T = v !== null && $e?.cardId === s && $e.laneId === v.id;
    if ($e = null, v && !T) {
      const z = dt(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !J && !C && !nt() && !O && (i ? !("refused" in Ke(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : On(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ye(), pt(), he = { laneId: v.id, reason: z, timer: setTimeout(() => ye(), 1500) }, K(C ?? o), ht(v.id, C ?? o), e.announce?.(`${ne(p)} can't move to ${v.label} by this board's rules. ${z} Move it anyway? Cancel, then press the arrow again to pass over it.`), $e = { cardId: s, laneId: v.id }, hn(s, v.id, z, B);
        return;
      }
    }
    const E = k.find((z) => w.includes(z)), W = v && E ? `${ne(p)} can't go in ${v.label}: ${dt(o, s, v.id) ?? "that move is not available."} ` : "";
    if (ye(), !E) {
      const z = k[0];
      if (!z) {
        if (!u && Uo()) {
          const j = Jn(o, s);
          if (j) {
            e.announce?.(j), Q(n.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          Ks(p, a);
          return;
        }
        e.announce?.(`${ne(p)} has no lane to move to on that side.`);
        return;
      }
      const B = dt(o, s, z.id) ?? "That move is not available.";
      he = { laneId: z.id, reason: B, timer: setTimeout(() => ye(), 1500) }, K(V?.next ?? C ?? o), ht(z.id, V?.next ?? C ?? o), e.announce?.(`${ne(p)} can't move to ${z.label}. ${B}`), Q(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    if (E.id === p.laneId) {
      pt(), ht(E.id, C ?? o), e.announce?.(`${ne(p)} is back in ${E.label}.`);
      return;
    }
    const X = At(o, s, E.id);
    V = { cardId: s, laneId: E.id, next: X }, K(X), ht(E.id, X), Q(n.onPreview, X), e.announce?.(`${W}${ne(p)} to ${E.label}: ${kt(X, E.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function ht(s, a = o) {
    const u = i ? da(a, ae.column(s)) : et(a, { layout: ge, rows: Co() }).places.find((v) => v.laneId === s), p = e.canvas?.viewbox?.();
    if (!u || !p || !(p.width > 0) || !(p.height > 0)) return;
    const w = 16, h = (v, T, E, W) => T + w * 2 >= W || v - w < E ? v - w - E : v + T + w > E + W ? v + T + w - (E + W) : 0, m = h(ee.x + u.x, u.width, p.x, p.width), k = h(ee.y + u.y, u.height, p.y, p.height);
    (m || k) && e.panBy?.({ x: m, y: k });
  }
  function qt() {
    if (!n.onSelect || Pn) return;
    const s = q ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && G.get(s[0].id) === s[0] ? Oe(s[0].id) : null;
    S && s.some((m) => !P.has(m.id)) && (S = null, Re && mt(Re));
    const [u, p] = S ? S.split(">") : [], w = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : u && p && !a ? { path: { from: u, to: p } } : null, h = w ? JSON.stringify(w) : null;
    h !== Rr && (Rr = h, Q(n.onSelect, w));
  }
  function Gr() {
    le && (le = null, K(o), Q(n.onPreview, null));
  }
  function pt() {
    V && (V = null, Q(n.onPreview, null), K(C ?? o));
  }
  function Ks(s, a) {
    const { width: u } = st(o), p = G.get(xe(ae.card(s.id)))?.options, w = p?.width ?? 228, h = rn({
      x: a > 0 ? ee.x + u + 32 : ee.x - w - 32,
      y: p?.y ?? ee.y,
      width: w,
      height: p?.height ?? 76
    }, a), m = ji(o, s.id);
    V = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, K(o), Q(n.onPreview, m), e.announce?.(`${ne(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function nt() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function sn() {
    return !q && !J && !C && !U && !nt() && !O && Uo();
  }
  function ko() {
    we && (we = null, q || ot());
  }
  function an(s) {
    const a = o.lanes.map((p) => G.get(xe(ae.column(p.id)))).filter(Boolean), u = e.hitTestNodes(s, a, { padding: 6 });
    return u ? Oe(u.id)?.key ?? null : null;
  }
  function ln(s) {
    const a = s.options ?? {}, u = gs({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), w = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== w && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const k of ["width", "height"]) Number.isFinite(a[k]) && a[k] >= 10 && a[k] <= 4e3 && (h[k] = Math.round(a[k]));
    if (fr(a.image)) {
      h.image = { src: a.image };
      for (const [k, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (h.image[k] = a[v]);
    }
    a.link?.data && Ri({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const m = Ys(s);
    return { id: s.id, label: w, ...u ? { look: u } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...m.length ? { lines: m } : {} };
  }
  function Ys(s) {
    const a = /* @__PURE__ */ new Map(), u = (p) => typeof p == "string" && !!G.get(p) && G.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !u(p.childId)) && a.set(p.id, un(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || u(p.id)))
        for (const w of p.relationships?.getAssociations?.() ?? [])
          w.childId === s.id && !w.targetPoint && a.set(w.id, un(w));
    for (const p of Ko(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function Ur(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Js(s, a) {
    for (const { node: h } of s) {
      const m = dn(h);
      if (m) return m;
    }
    const u = o.lanes.find((h) => h.id === a), p = ft(o, a);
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
    if (s.options?.image && !fr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !Ri({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Qs(s) ? Ho : null;
  }
  function Bt(s) {
    return !!s && G.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Qs(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && Bt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !Bt(a))) {
        for (const u of a.relationships?.getAssociations?.() ?? []) if (u.childId === s.id && !u.targetPoint) return !0;
      }
    return !1;
  }
  const bo = (s) => s || "This note", ne = (s) => s.label || "The empty card", Kr = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : Ll[a] ?? "shape";
  }, vo = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, Yr = (s) => {
    const a = s.flatMap((u) => {
      const p = Kr(u.asNote?.shape);
      return p ? [{ card: u, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: u } = a[0];
      return u === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${vo(u)}: drag it off the board to get its ${u} back.`;
    }
    return " " + a.map(({ card: u, word: p }) => p === "shape" ? `${ne(u)} had its own shape` : `${ne(u)} was ${vo(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Zs = (s) => {
    const a = Kr(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${vo(a)} again.` : "";
  };
  function cn() {
    return !q && !J && !C && !nt() && !O && Ql(o);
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
  function Jr(s, a) {
    const u = { ...s };
    return u.showParentArrow = a.showChildArrow ?? !0, u.showChildArrow = a.showParentArrow ?? !1, delete u.sourceAnchor, delete u.targetAnchor, a.targetAnchor && (u.sourceAnchor = a.targetAnchor), a.sourceAnchor && (u.targetAnchor = a.sourceAnchor), u;
  }
  function Qr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (G.get(s.id) === s) {
      const a = Oe(s.id);
      return a?.kind === "card" && o.cards.some((u) => u.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || Bt(s) ? null : s.id;
  }
  function xo(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = G.get(xe(ae.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const u = e.nodes.one(a);
    return u && G.get(a) !== u && !Bt(u) && u.svgGroup ? u : null;
  }
  function Zr(s) {
    const a = [];
    for (const u of s) {
      const p = e.nodes.one(u.parentId);
      if (!p?.relationships || G.get(p.id) === p || p.relationships.hasAssociationId?.(u.id)) continue;
      if (u.targetPoint) {
        const m = p.relationships.addFloatingAssociation(u.targetPoint, gn(u));
        a.push({ type: "addRelationship", data: { ...m } });
        continue;
      }
      const w = e.nodes.one(u.childId);
      if (!w || G.get(w.id) === w) continue;
      const h = p.relationships.addAssociation(w, gn(u));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function Xs(s) {
    const a = /* @__PURE__ */ new Set();
    for (const u of s.lines ?? []) {
      if (u.targetPoint) {
        const W = xo(s, u.parentId);
        if (!W || G.get(W.id) !== W) continue;
        const X = { ...u, parentId: W.id }, z = JSON.stringify(X);
        a.add(u.id);
        const B = Ne.get(u.id);
        if (B && B.key === z && B.holder === W && !B.other && W.relationships.hasAssociationId?.(u.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(u.id), W.relationships.addFloatingAssociation(u.targetPoint, gn(X)), Ne.set(u.id, { holder: W, other: null, swapped: !1, key: z });
        continue;
      }
      const p = xo(s, u.parentId), w = xo(s, u.childId);
      if (!p || !w || p === w) continue;
      const h = G.get(p.id) !== p, m = h ? w : p, k = h ? p : w, v = h ? Jr({ ...u, parentId: m.id, childId: k.id }, u) : { ...u, parentId: m.id, childId: k.id }, T = JSON.stringify(v);
      a.add(u.id);
      const E = Ne.get(u.id);
      E && E.key === T && E.holder === m && E.other === k && m.relationships.hasAssociationId?.(u.id) || (E && e.nodes.one(E.holder.id) === E.holder && E.holder.relationships?.removeAssociation?.(u.id), m.relationships.addAssociation(k, gn(v)), Ne.set(u.id, { holder: m, other: k, swapped: h, key: T }));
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
  function Vs(s, a) {
    if (s === "addRelationship") {
      if (Ne.get(a?.id)?.holder.id === a?.parentId) return;
      const u = !!a?.targetPoint, p = e.nodes.one(a?.parentId), w = u ? null : e.nodes.one(a?.childId), h = Qr(p), m = u ? null : Qr(w);
      if (Bt(p)) return;
      const k = fn?.lineId === a?.id ? o.lines?.find((X) => X.id === a?.id) : void 0;
      k && (fn = null);
      const v = (X) => {
        _n(a), k && K(C ?? o), e.announce?.(X), Q(n.onRefuse, { reason: X, laneId: null });
      };
      if (!cn()) {
        _n(a), k && K(C ?? o);
        return;
      }
      if (Bt(w)) return v(Ho);
      if (!h || !m && !u) return v(k ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const T = u ? String(a.childId) : m;
      if (k) {
        const X = o.cards.some((ie) => ie.id === h), z = !u && o.cards.some((ie) => ie.id === m);
        if (!X && !z) return Lt({ remove: k.id });
        const B = { ...un(a), id: k.id, parentId: h, childId: T }, j = xn(o, B);
        if (j) return v(j);
        _n(a), Lt({ set: B });
        return;
      }
      const E = Ts(o, h, T, un(a)), W = xn(o, E);
      if (W) return v(W);
      _n(a), Lt({ set: E });
      return;
    }
    if (s === "removeRelationship") {
      const u = [...Ne].find(([w, h]) => (w === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!u) return;
      const p = Ne.get(u);
      if (Ne.delete(u), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !cn())
        return cn() || q ? void 0 : K(C ?? o);
      fn = { lineId: u }, queueMicrotask(() => {
        q || fn?.lineId !== u || (fn = null, Lt({ remove: u }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const u of Array.isArray(a) ? a : [a]) {
        const p = [...Ne].find(([E, W]) => E === u?.associationId && W.holder.id === u?.id);
        if (!p) continue;
        const [w, h] = p, m = o.lines?.find((E) => E.id === w), k = h.holder.relationships?.getAssociations?.().find((E) => E.id === w);
        if (!m || !k) continue;
        if (!cn()) {
          K(C ?? o);
          continue;
        }
        const v = un(k), T = h.swapped ? Jr({ ...v, id: m.id, parentId: m.parentId, childId: m.childId }, v) : { ...v, id: m.id, parentId: m.parentId, childId: m.childId };
        JSON.stringify(ea(T)) !== JSON.stringify(m) && (Ne.set(w, { ...h, key: "" }), Lt({ set: T }));
      }
  }
  function ea(s) {
    return Qn({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Lt(s) {
    const a = o.lines?.find((k) => k.id === ("set" in s ? s.set.id : s.remove)), u = "set" in s ? Qn(o, s.set) : qi(o, s.remove);
    if (!u || u === o) return;
    e.beginHostStep?.(), o = u, e.endHostStep?.(), K(C ?? o);
    const p = "set" in s ? s.set : a, w = [p.parentId, p.childId].map((k) => o.cards.find((v) => v.id === k)?.label ?? e.nodes.one(k)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (k) => w[k] || (k === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const m = Q(n.onChange, Be(o), { line: s });
    Go(m, () => {
      if (q || o !== u) return;
      const k = a ? Qn(o, a) : "set" in s ? qi(o, s.set.id) : null;
      k && (o = k, K(C ?? o));
    });
  }
  function ta(s) {
    const a = new Map(s.map((p) => [p.id, p])), u = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of u.keys()) a.has(p) || Lt({ remove: p });
    for (const [p, w] of a)
      JSON.stringify(u.get(p)) !== JSON.stringify(w) && xn(o, w) === null && Lt({ set: w });
  }
  function Io(s, a) {
    let u = o;
    const p = /* @__PURE__ */ new Map(), w = s.map(({ node: v, offer: T, from: E }) => {
      let W = T.lines;
      for (const [B, j] of p) W = Gt(W, B, j);
      u = vn(u, a, { ...T, ...W ? { lines: W } : {} });
      const X = u.cards[u.cards.length - 1];
      X.id !== v.id && p.set(v.id, X.id);
      const z = { ...v.options ?? {}, ...E ? { x: E.x, y: E.y } : {} };
      return { node: v, card: X, kept: z, lines: Gt(W ?? [], v.id, X.id), under: T.under, day: T.day };
    });
    e.beginHostStep?.(), o = u;
    let h = o;
    for (const { node: v, card: T } of w)
      T.id !== v.id && Ae.set(v.id, T.id), zt.set(xe(ae.card(T.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Dt(() => e.removeNode(v.id));
    e.endHostStep?.(), K(o), oa(xe(ae.card(w[0].card.id)));
    const m = w.length === 1 && zi(o, w[0].card) === "" && w[0].card.label ? w[0].card : null;
    m && ra(xe(ae.card(m.id)), m.label);
    const k = o.lanes.find((v) => v.id === a);
    e.announce?.(w.length === 1 ? `${ne(w[0].card)} is now a card in ${k.label}. ${kt(o, a)}.${Yr([w[0].card])}` : `${Ur(w.map(({ card: v }) => ne(v)))} are now cards in ${k.label}. ${kt(o, a)}.${Yr(w.map(({ card: v }) => v))}`);
    for (const { node: v, card: T, kept: E, lines: W, under: X, day: z } of w) {
      const B = { cardId: T.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: wr(o, T),
        ...X && { under: X },
        ...z !== void 0 && { day: z },
        ...T.look ? { look: T.look } : {},
        ...T.asNote ? { asNote: T.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, j = () => {
        o !== h || !o.cards.some((ue) => ue.id === T.id) || (o = se({ ...o, cards: o.cards.filter((ue) => ue.id !== T.id), lines: Gt(o.lines, T.id, v.id) }), h = o, K(o));
      }, ie = Q(n.onChange, Be(o), B);
      e.holdTrade?.(v.id, ie), Vr(ie, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!q) {
          if (j(), !e.nodes.one(E.id)) {
            e.beginHostStep?.();
            const ue = Dt(() => e.addNode({ ...E }));
            ue && (ue.announcedByCreator = !0), e.endHostStep?.();
            const wt = Gt(W, T.id, v.id).filter((pe) => !o.cards.some((be) => be.id === pe.parentId || be.id === pe.childId));
            ue?.ready?.then?.(() => {
              q || Dt(() => Zr(wt));
            });
          }
          e.announce?.(`${ne(T)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        q || (j(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${ne(T)} on the board first.`));
      });
    }
  }
  function Xr(s, a) {
    const u = o.cards.find((E) => E.id === s), p = Te.get(xe(ae.card(s))) ?? {}, w = ps(u), h = e.nodes.one(w) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : w, m = (Pe.cornerRadius ?? 0) > 0, k = u.asNote, v = zi(o, u), T = {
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
  function Wn(s, a, u = "", p = !1) {
    const w = o.cards.find((pe) => pe.id === s), h = o.lanes.find((pe) => pe.id === w.laneId), m = o.cards.findIndex((pe) => pe.id === s), k = o.cards.slice(m + 1).find((pe) => pe.laneId === w.laneId)?.id, { id: v, note: T } = Xr(s, a), E = w.asNote, W = Ko(o, s), { leave: X } = ed(o, s, v), z = ji(o, s, v);
    e.beginHostStep?.(), o = z;
    const B = o;
    v !== s ? Ae.set(v, s) : Ae.delete(v);
    const j = Dt(() => e.addNode(T));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), K(o);
    const ie = Promise.resolve(j?.ready).then(() => q || !j || e.nodes.one(v) !== j ? [] : Dt(() => Zr(X))).catch(() => []);
    j?.ready?.then?.(() => {
      if (q || e.nodes.one(v) !== j) return;
      const pe = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(pe) : pe();
    }), p || e.announce?.(`${ne(w)} is now a note on the canvas.${u} ${h.label}: ${kt(o, h.id)}.${Zs(E?.shape)}`);
    const ue = () => {
      e.nodes.one(v) === j && (e.beginHostStep?.(), Dt(() => e.removeNode(v)), e.endHostStep?.());
    }, wt = Q(n.onChange, Be(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, wt), Vr(wt, () => {
      ie.then((pe) => {
        j && e.nodes.one(v) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: qo(j.options) } }, ...pe]);
      });
    }, () => {
      if (!q) {
        if (ue(), o === B && !o.cards.some((pe) => pe.id === s)) {
          const pe = {
            id: s,
            label: w.label,
            ...w.look ? { look: w.look } : {},
            ...w.asNote ? { asNote: w.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, be = vn(o, w.laneId, pe, k);
          be && (o = be, K(o));
        }
        e.announce?.(`${ne(w)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      q || (ue(), e.keepTrade?.(v), e.announce?.(`Someone else took ${ne(w)} off the lanes first.`));
    }), { added: j, answer: wt };
  }
  function na(s, a, u) {
    const p = u.map((v) => v.id), w = p.indexOf(a), h = s.cards.find((v) => v.id === a);
    if (w < 0 || !h) return s;
    const m = s.cards.filter((v) => v !== h), k = m.findIndex((v) => p.indexOf(v.id) > w);
    return m.splice(k < 0 ? m.length : k, 0, h), se({ ...s, cards: m });
  }
  function oa(s) {
    He = He.then(() => {
      const a = G.get(s);
      if (q || !a) return;
      const u = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
    });
  }
  function ra(s, a) {
    He = He.then(() => {
      const u = G.get(s);
      q || J || O || !u?.editor?.startInline || u.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Dt(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function Vr(s, a, u, p) {
    if (!s || typeof s.then != "function") return a();
    const w = s.then((h) => {
      h === !0 ? a() : h === !1 ? u() : h === "taken" && p();
    }, () => u());
    e.holdUntil?.(w);
  }
  function hn(s, a, u, p) {
    if (!n.confirmOverride || J || C || nt() || O) return;
    const w = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (z, B) => {
      if (!p) {
        const ie = On(z, s, a, B);
        return ie && { next: ie };
      }
      const j = Ke(z, [{ ...p.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((ie) => ie.said).join(" ") };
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
      if (z !== !0 || q || J || C || nt()) return;
      const B = o.cards.find((ue) => ue.id === s), j = B && h(o, { by: Q(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !j) {
        e.announce?.(`${B ? ne(B) : "That card"} can't be moved ${E ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = j.next, K(o), e.announce?.(j.said ?? `${ne(B)} moved to ${v?.label ?? ""} anyway. ${T}`);
      const ie = o.cards.find((ue) => ue.id === s)?.laneId ?? a;
      Q(n.onChange, Be(o), { cardId: s, laneId: ie, override: !0, reason: T, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function ia(s, a, u) {
    ye(!1), he = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => ye(), 1500) }, K(o, { skip: a.cardId });
    const p = o.lanes.find((w) => w.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${u ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), Q(n.onRefuse, a);
  }
  function ye(s = !0) {
    he && (clearTimeout(he.timer), he = null, s && !q && ot());
  }
  function ot() {
    K(U && U.outcome.kind === "candidate" ? U.outcome.next : V?.next ?? C ?? o, { skip: U?.cardId });
  }
  function Ao(s, a = !1) {
    const u = o.cards.find((p) => p.id === s)?.label ?? "";
    return a ? u : re.get(s) || u;
  }
  const rt = /* @__PURE__ */ new Map();
  function So(s) {
    const a = ki(s), u = new Set(q ? [] : a?.notes ?? []), p = O || J, w = a && a.after !== "answer" || s.kind === "axis" ? oe().revealDue(s, a?.after, !!F) : Xi(s), h = [];
    for (const k of /* @__PURE__ */ new Set([...rt.keys(), ...u])) {
      const v = e.nodes?.one?.(k);
      if (!v) {
        u.has(k) || rt.delete(k);
        continue;
      }
      const T = u.has(k) ? p ? w ? 1 : 0 : 0.55 : 1, E = rt.get(k) ?? 1;
      T !== E && (v.setNoteOpacity?.(T, { duration: E === 0 && T === 1 && !yn() ? 420 : 0 }), E === 0 && T === 1 && h.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", u.has(k)), u.has(k) ? rt.set(k, T) : rt.delete(k);
    }
    const m = h.filter(Boolean).join(" ");
    m && e.announce?.("Revealed: " + m);
  }
  function ei(s) {
    const a = ii(s, Co()), u = new Map(a.map((h) => [h.options.id, h.options]));
    if (O) for (const h of Hn(s).keys()) {
      const m = u.get(ae.card(h));
      if (!m) continue;
      const k = re.get(h);
      if (m.text = Ao(h), m.textYAlign = k ? "top" : "middle", m.textXAlign = k ? "left" : "center", !k) {
        m.textOpacity = 0.62;
        continue;
      }
      delete m.textOpacity;
      const v = s.cards.find((be) => be.id === h), T = s.cards.filter((be) => be.laneId === v?.laneId), E = Math.max(13, Math.min(Number(m.fontSize) || 15, Ce.writeCardHeight ? 20 : 15)), W = Number(m.width) || 0, X = Number(m.height) || 0, z = Math.max(1, Math.floor((W - 24) / (E * 0.47))), B = k.split(/\s+/).reduce((be, wn) => {
        const No = be[be.length - 1];
        return No && (No + " " + wn).length <= z ? be[be.length - 1] = No + " " + wn : be.push(wn), be;
      }, []).reduce((be, wn) => be + Math.max(1, Math.ceil(wn.length / z)), 0), j = Math.ceil(B * E * 1.3 + 24);
      if (m.fontSize = E, j <= X || T[T.length - 1]?.id !== h) continue;
      const ie = (be) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(be ?? ""))?.[1] ?? 0);
      m.height = j, m.vectorPath && (m.vectorPath = ct(W, j, ie(m.vectorPath)));
      const ue = v && u.get(ae.column(v.laneId));
      if (!ue) continue;
      const wt = Number(m.yPos) + j + 10, pe = Number(ue.yPos);
      wt > pe + Number(ue.height) && (ue.height = wt - pe, ue.vectorPath && (ue.vectorPath = ct(Number(ue.width), ue.height, ie(ue.vectorPath))));
    }
    const p = (h, m, k, v = !1) => {
      const T = u.get(ae.column(h));
      T && (T.borderColor = m, T.borderWidth = k, delete T.borderStyle);
      const E = v && u.get(ae.lane(h));
      E && (E.borderColor = m, E.borderWidth = k);
    }, w = U?.cardId ?? V?.cardId;
    if (je = /* @__PURE__ */ new Map(), w) {
      const h = o.cards.find((v) => v.id === w)?.laneId, m = _i(o, w);
      if (!i || i.laneCues)
        for (const v of m) v.id !== h && (p(v.id, Ei, 2), je.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!m.includes(v)) {
          const T = u.get(ae.column(v.id));
          T && (T.backgroundColor = "#e9e8e2"), je.set(v.id, "closed");
        }
      }
      const k = U ? U.outcome : V?.laneId ? { kind: "candidate", laneId: V.laneId } : null;
      k?.kind === "candidate" && (p(k.laneId, Ti, 3, !0), je.set(k.laneId, "over")), k?.kind === "refused" && (p(k.laneId, Fo, 3), je.set(k.laneId, "refused"));
    }
    if (we && !w) {
      for (const h of we.open) h !== we.laneId && (p(h, Ei, 2), je.set(h, "open"));
      we.laneId && !we.refusal && (p(we.laneId, Ti, 3, !0), je.set(we.laneId, "over")), we.laneId && we.refusal && (p(we.laneId, Fo, 3), je.set(we.laneId, "refused"));
    }
    if (V?.laneId === null && V.spot) {
      const h = u.get(ae.card(V.cardId));
      h && (h.xPos = V.spot.x, h.yPos = V.spot.y);
    }
    if (he) {
      je.set(he.laneId, "refused"), p(he.laneId, Fo, 3, !0);
      const h = u.get(ae.caption(he.laneId));
      if (h && (h.text = he.reason, h.foregroundColor = "#b42318", !i)) {
        const m = u.get(ae.column(he.laneId));
        m && (h.xPos = m.xPos + 6, h.width = m.width - 12, h.height = 30, h.vectorPath = ct(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (jt = /* @__PURE__ */ new Set(), C && s === C) {
      const h = (k, v) => JSON.stringify(k) === JSON.stringify(v), m = (k) => {
        const v = u.get(k);
        v && (v.borderStyle = "dashed", v.borderColor = Ol, v.borderWidth = 2, jt.add(xe(k)));
      };
      for (const k of s.cards) h(k, o.cards.find((v) => v.id === k.id)) || m(ae.card(k.id));
      for (const k of s.lanes) h(k, o.lanes.find((v) => v.id === k.id)) || m(ae.lane(k.id));
    }
    for (const h of a) {
      h.options.id = xe(h.options.id);
      for (const m of h.relationships.associations)
        m.parentId = xe(m.parentId), m.childId = xe(m.childId);
    }
    return a;
  }
  function Co() {
    return U || V ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function K(s, a = {}) {
    if (q) return;
    Ce = a.layout ?? ge, Je = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const u = ei(s), p = [];
    for (const { options: h } of u) {
      const m = h.id;
      if (G.has(m)) continue;
      const k = zt.get(m);
      zt.delete(m);
      const v = k && a.animate !== !1 && !yn() ? { ...h, xPos: k.x, yPos: k.y } : h, T = e.nodes.add(sl(v));
      G.set(m, T), Te.set(m, { ...v }), T.ready && p.push(T.ready.then(() => {
        if (G.get(m) !== T) return;
        T.applyGovernance?.(), Wr(m) && T.toBack?.(!1), Oe(m)?.kind === "handle" && T.svgGroup?.front?.();
        const E = si(Je?.model ?? s, m);
        E && T.svgGroup?.node?.setAttribute("aria-label", E);
      }).catch(() => {
      }));
    }
    const w = Je;
    He = Promise.all([He, ...p]).then(() => {
      q || Je !== w || sa(ei(w.model), w);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function sa(s, a) {
    const u = new Set(s.map((w) => w.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, m] of [...G]) {
        if (u.has(h)) continue;
        for (const [v, T] of [...Ee])
          T.parentId !== h && T.childId !== h || (T.parent.relationships?.removeAssociation(v), Ee.delete(v));
        e.deselectNode?.(m), m.editor?.cancelInline?.(), G.delete(h), Te.delete(h);
        const k = Fe.get(h);
        k && (Fe.delete(h), ze.delete(k)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const m = h.id, k = G.get(m);
        if (!k?.svgGroup) continue;
        const v = Te.get(m) ?? {}, T = k.editor?.isInlineEditing?.();
        (h.fontSize !== v.fontSize || h.foregroundColor !== v.foregroundColor || h.fontWeight !== v.fontWeight || h.textOpacity !== v.textOpacity || h.textYAlign !== v.textYAlign || h.textXAlign !== v.textXAlign) && (k.options.fontSize = h.fontSize, k.options.fontColor = h.foregroundColor, k.options.fontWeight = h.fontWeight, h.textOpacity !== v.textOpacity && (k.options.textOpacity = h.textOpacity ?? 1), h.textYAlign !== v.textYAlign && (k.options.textYAlign = h.textYAlign), h.textXAlign !== v.textXAlign && (k.options.textXAlign = h.textXAlign ?? "center"), k.applyTextStyle?.()), (h.width !== v.width || h.height !== v.height) && (h.vectorPath ? (k.options.width = h.width, k.options.height = h.height, k.setShape?.(k.options.shape, h.vectorPath), Wr(m) && k.toBack?.(!1)) : k.setSize?.(h.width, h.height)), h.text !== v.text && !T && k.setText?.(h.text), h.backgroundColor !== v.backgroundColor && k.setColors?.(h.backgroundColor), (h.borderColor !== v.borderColor || h.borderWidth !== v.borderWidth || h.borderStyle !== v.borderStyle) && (k.options.borderColor = h.borderColor, k.options.borderWidth = h.borderWidth, k.options.borderStyle = h.borderStyle, k.applyBorder?.());
        const E = h.xPos !== v.xPos || h.yPos !== v.yPos || Math.abs((k.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((k.options.y ?? 0) - h.yPos) > 0.5;
        if (m !== (a.skip && xe(ae.card(a.skip))) && m !== (a.grip && xe(a.grip)) && E) {
          const z = a.animate && !yn() ? 180 : 0, B = p.includes(k) ? () => {
            !q && G.get(m) === k && (e.getSelectedNodes?.() ?? []).includes(k) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && z && p.length === 1 && k.resizeRotate?.disable?.(), k.position(h.xPos, h.yPos, B, void 0, z);
        }
        const W = si(a.model, m);
        W && k.svgGroup.node.getAttribute("aria-label") !== W && k.svgGroup.node.setAttribute("aria-label", W), jt.has(m) ? k.svgGroup.node.setAttribute("data-workshop-proposed", "") : k.svgGroup.node.removeAttribute("data-workshop-proposed"), k.svgGroup.node.toggleAttribute?.("data-workshop-focused", Ge), k.svgGroup.node.toggleAttribute?.("data-workshop-draft", N);
        const X = Oe(m);
        if (X?.kind === "column") {
          const z = je.get(X.key);
          z ? k.svgGroup.node.setAttribute("data-workshop-drop", z) : k.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        X?.kind === "handle" && k.svgGroup.front?.(), Te.set(m, { ...h });
      }
      const w = /* @__PURE__ */ new Map();
      for (const h of s) for (const m of h.relationships.associations) w.set(m.id, m);
      for (const [h, m] of [...Ee])
        w.has(h) && G.get(m.parentId) === m.parent && G.get(m.childId) === m.child || (m.parent.relationships?.removeAssociation(h), Ee.delete(h));
      for (const [h, m] of w) {
        if (Ee.has(h)) continue;
        const k = G.get(m.parentId), v = G.get(m.childId);
        !k?.relationships || !v?.svgGroup || (k.relationships.addAssociation(v, gn(m)), Ee.set(h, { parentId: m.parentId, childId: m.childId, parent: k, child: v }));
      }
      Xs(a.model);
    }), mt(a.model), pn = a.model, Lo(), So(a.model), e.notifyNodeChanged?.();
  }
  let pn = null;
  function mn() {
    return !!Ce.narrow || Ce.lanesPerRow === 1;
  }
  function Oo() {
    let s;
    try {
      s = pd(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: Ce, focused: Ge, draft: N, scale: g, tagScale: y, narrow: mn(), room: s, ...M && { lesson: M } };
  }
  function ti() {
    if (x === 1) return [1, 1];
    const s = $o(), a = Math.min(x, ir(s));
    return [a, Math.round(Yn(s, mn() && !N, a) * 20) / 20];
  }
  function Lo() {
    if (!f || q) return;
    [g, y] = ti();
    const s = pn ?? o, a = i ? i.places(s, Ce) : et(s, { layout: Ce }), u = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const m of G.values()) {
      const k = m.svgGroup?.node;
      k?.parentNode && (!p || k.compareDocumentPosition(p) & 4) && (p = k);
    }
    f.draw({
      board: s,
      scope: r,
      origin: ee,
      size: { width: a.width, height: a.height },
      ...Oo(),
      places: u,
      under: p,
      maxScale: x,
      ...n.onFocusDone && { onDone: () => Q(n.onFocusDone) }
    });
    const w = i ? tl(a.parts, a.width, a.height).places : void 0;
    wo = { places: u?.map((m) => ({ ...m, ...js(s, m, Pe) })) ?? w, width: a.width, height: a.height }, Ft();
  }
  function aa() {
    return (q ? [] : e.getSelectedNodes?.() ?? []).some((a) => G.get(a.id) === a);
  }
  function Ft() {
    const s = hs, a = pn ?? o;
    if (!!!(s && wo && !q && !J && !N && !L && !C && !O && En !== "off" && (En === "always" || Ge || aa()))) {
      Ct?.remove(), Ct = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, wo, { scale: Math.min(2, g), finger: mn() });
    } catch {
      p = [];
    }
    Ct ? Ct.update(p, ee) : Ct = s.draw(e, r ?? "main", p, {
      origin: ee,
      announce: (w) => e.announce?.(w),
      onRuleEdit: (w, h) => {
        if (q || J || !n.onRuleEdit) return !1;
        const m = Q(n.onRuleEdit, w, h);
        return m instanceof Promise ? m.then(Boolean, () => !1) : !!m;
      }
    });
  }
  function la() {
    const s = e.canvas?.node, a = ti;
    if ([g, y] = a(), x === 1 || !f || !s || typeof MutationObserver > "u") return;
    let u = null;
    const p = new MutationObserver(() => {
      u && clearTimeout(u), u = setTimeout(() => {
        u = null;
        const [w, h] = a();
        q || w === g && h === y || (g = w, y = h, Lo());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), b = () => {
      p.disconnect(), u && clearTimeout(u);
    };
  }
  let Re = null;
  function ni(s) {
    const a = Oe(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, qe(s)) ?? null : null;
  }
  function oi() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (U) return U.cardId;
    if (Rn) return Rn;
    const s = q ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && G.get(s[0].id) === s[0] ? ni(s[0].id) : null;
  }
  let Mo = null;
  function ri() {
    q || !c || !Re || oi() !== Mo && mt(Re);
  }
  function mt(s) {
    if (c) {
      Re = s, Mo = oi();
      const a = o.lanes.map((w) => G.get(xe(ae.column(w.id)))?.svgGroup?.node).reduce((w, h) => h && (!w || w.compareDocumentPosition(h) & 4) ? h : w, null), u = e.canvas?.viewbox?.(), p = u && [u.x, u.y, u.width, u.height].every(Number.isFinite) ? { x: u.x - ee.x, y: u.y - ee.y, width: u.width, height: u.height } : null;
      c.draw(o, s === o ? null : s, {
        origin: ee,
        layout: Ce,
        above: a,
        view: p,
        announce: (w) => e.announce?.(w),
        focus: Mo,
        boardFocused: Ge,
        picked: S,
        onPick: fa,
        gripSize: nn,
        release: F,
        earlier: $,
        answering: O,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : U?.outcome.kind === "candidate" && U.outcome.said ? { name: "card-" + U.cardId, text: U.outcome.said } : !I && Se ? { name: Se.name, text: Se.reason } : null,
        refused: !!I?.last?.refusal || !I && !!Se,
        onUnlink: (w, h) => {
          if (J || C || U || I || nt()) return;
          const m = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: w } } : { kind: "unlink_tasks", card: { id: w }, waitsOn: { id: h } }, k = Ke(o, [m]);
          "refused" in k ? e.announce?.(k.refused.reason) : jn(k.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: w });
        }
      });
    }
  }
  function it(s) {
    return { x: s.x - ee.x, y: s.y - ee.y };
  }
  function To(s, a) {
    const u = i?.noteDay?.(o, it(a), Ce);
    return typeof u == "number" && Number.isFinite(u) && (s.day = u), s;
  }
  function Eo(s, a) {
    const u = i?.noteCell?.(o, it(a), Ce);
    return u ? s.cell = u : delete s.cell, s;
  }
  function st(s) {
    return i ? i.places(s, Ce) : { ...et(s, { layout: ge }), parts: [] };
  }
  function da(s, a) {
    const u = i.places(s, Ce).parts.find((p) => p.name === a);
    return u ? { x: u.x, y: u.y, width: u.width, height: u.height } : void 0;
  }
  function $o() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function ca() {
    $n?.(), $n = null, nn = Do($o());
    const s = e.canvas?.node;
    if (!zn() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const u = () => {
      if (a = null, q || !zn()) return;
      if (I || U) {
        a = setTimeout(u, 250);
        return;
      }
      const w = Do($o());
      Math.abs(w - nn) < 2 || (nn = w, K(C ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(u, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), $n = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function zn() {
    return !i && !!o.lanes[0]?.station && Ge && !J && !C && !nt();
  }
  function ua(s) {
    const a = ds(s);
    if (!a || !zn()) return null;
    const u = o;
    return (p) => {
      const w = xl(u, p), h = Al(u, a, a.kind === "link" && w === a.from ? null : w);
      return h.next ? { next: h.next } : { next: u, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function fa(s) {
    if (q || Ge) return;
    const a = e.getSelectedNodes?.() ?? [];
    P = new Set(a.map((h) => h.id)), S = s, a.length && e.clearSelection?.(), Re && mt(Re), qt();
    const [u, p] = s.split(">"), w = (h) => o.lanes.find((m) => m.id === h)?.label ?? h;
    e.announce?.(`Path from ${w(u)} to ${w(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function ii(s, a) {
    if (!i) {
      const u = hd(s, { native: !0, origin: ee, rows: a, layout: ge, style: Pe }).nodes;
      return zn() ? [...u, ...fs(o, ee, nn)] : u;
    }
    return i.notes(s, Ce, ee, Pe);
  }
  function jn(s, a, u) {
    const p = i ? i.editsBetween(o, s) : Sl(o, s);
    if (!p.length) return !1;
    const w = Ke(o, p);
    return "refused" in w ? (e.announce?.(w.refused.reason), Q(n.onRefuse, { ...a, laneId: w.refused.laneId, reason: w.refused.reason }), !1) : (o = w.workshop, K(o, { skip: u }), e.announce?.(w.report.edits.map((h) => h.said).join(" ")), Q(n.onChange, Be(o), { ...a, edits: p }), !0);
  }
  function si(s, a) {
    const u = Oe(a);
    if (u?.kind === "lane" || u?.kind === "caption") {
      if (u.kind === "caption" && s.lanes.some((w) => w.station)) return null;
      const p = s.lanes.find((w) => w.id === u.key);
      return p ? `${p.label}, ${kt(s, p.id)}` : null;
    }
    if (u?.kind === "card") {
      const p = s.cards.find((m) => m.id === u.key), w = p && i?.cardName?.(s, p.id);
      if (w) return w;
      const h = p && s.lanes.find((m) => m.id === p.laneId);
      return p && h ? `${p.label || "Empty card"}, in ${h.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return u?.kind === "handle" ? i ? i.label?.(s, qe(a)) ?? null : Il(s, qe(a)) : null;
  }
  function Po(s, a) {
    const u = ii(s).find((p) => p.options.id === a)?.options;
    return u ? { x: u.xPos, y: u.yPos } : null;
  }
  function Mt() {
    (U || I) && e.cancelGovernedDrag?.("host"), U = null, I = null, V && (V = null, Q(n.onPreview, null)), ye(!1);
  }
  return {
    toCanvas(s) {
      if (q || J || nt() || O) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Jn(o, s);
      if (a) return a;
      V && pt(), C && (Mt(), C = null, K(o), e.refreshGovernance?.());
      const { width: u } = st(o), p = G.get(xe(ae.card(s)))?.options, w = o.cards.find((h) => h.id === s);
      return Wn(s, rn({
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
      return { ...ge };
    },
    get bounds() {
      const { width: s, height: a } = st(o);
      return { x: ee.x, y: ee.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = st(o);
      if (!f) return { x: ee.x, y: ee.y, width: s, height: a };
      const u = sr(o, { width: s, height: a }, { ...Oo(), scale: 1, tagScale: Yn(1, mn() && !N) });
      return { x: ee.x + u.x, y: ee.y + u.y, width: u.width, height: u.height };
    },
    frameAt(s) {
      const { width: a, height: u } = st(o);
      if (!f) return { x: ee.x, y: ee.y, width: a, height: u };
      const p = Math.min(x, ir(s)), w = sr(o, { width: a, height: u }, { ...Oo(), scale: p, tagScale: x === 1 ? 1 : Math.round(Yn(s, mn() && !N, p) * 20) / 20 });
      return { x: ee.x + w.x, y: ee.y + w.y, width: w.width, height: w.height };
    },
    get focused() {
      return Ge;
    },
    setRelease(s) {
      q || (F = s ?? null, So(pn ?? o), Re && mt(Re));
    },
    setEarlier(s) {
      q || ($ = s ?? null, Re && mt(Re));
    },
    setFocused(s) {
      if (q) return;
      const a = Ge;
      Ge = !!s;
      for (const u of G.values()) u.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Ge);
      a !== Ge && (S && (S = null, queueMicrotask(qt)), !i && o.lanes[0]?.station ? (Mt(), ca(), K(C ?? o)) : Re && mt(Re), Lo());
    },
    pulse() {
      return !q && !!f?.pulse();
    },
    get written() {
      return Object.fromEntries(re);
    },
    setControls(s) {
      q || (En = s === "always" || s === "selected" ? s : "off", Ft());
    },
    setLayout(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = Ni(s, M);
      i ? i.places(o, a) : et(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(ge) && (Mt(), ge = a, K(C ?? o));
    },
    whenDrawn: () => He,
    update(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = se(s);
      Mt(), o = a;
      const u = J;
      J = A || d(o), K(C ?? o), J !== u && e.refreshGovernance?.();
    },
    preview(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = s ? se(s) : null;
      Mt(), C = a, Ft(), K(C ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const u = o.lanes.find((p) => p.id === s);
      q || !u || (ye(!1), he = { laneId: s, reason: a, timer: setTimeout(() => ye(), 1500) }, ot(), e.announce?.(`${u.label}: ${a}`));
    },
    setReadOnly(s) {
      A = !!s;
      const a = A || d(o);
      q || J === a || (Mt(), J = a, Ft(), K(C ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!q) {
        Mt(), q = !0, bn.get(e)?.delete(yo), $n?.(), b?.(), f?.destroy(), dr.delete(_r), Ct?.remove(), Ct = null, Se && clearTimeout(Se.timer), e.element?.removeEventListener?.("pointerdown", jr, !0), Ot && clearTimeout(Ot), e.element?.ownerDocument?.removeEventListener?.("pointerup", qr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Br, !0), Gs?.();
        for (const [s, a] of rt) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of rt.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        rt.clear(), c && e.element?.removeEventListener?.("pointerover", zr), e.withPolicyAuthority(() => {
          for (const [s, a] of Ne) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of Ee) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of G)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), Ee.clear(), Ne.clear(), G.clear(), Te.clear(), ze.clear(), Fe.clear(), Hs(), c?.destroy(), Pn = !1, qt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function Be(e) {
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
function Go(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function Pi(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function Tl(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function Ni(e, t = !1) {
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
const Pl = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], yc = (e, t) => oe().axisFraction(e, t);
function fe(e) {
  return Pl.includes(e.kind) ? e.kind : void 0;
}
function Me(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ye(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function Nl(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = uo(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function uo(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Un(e) {
  const t = fe(e);
  return t ? De(t).cards[0] : ks;
}
const fo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function cr(e) {
  if (typeof e != "string" || !fo.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function ps(e) {
  return e.noteId ?? e.id;
}
function ho(e) {
  const t = uo(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function ms(e) {
  const t = Me(e);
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
function Ue(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const ws = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, Rl = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function ur(e) {
  const t = Me(e), n = {}, r = (i) => {
    if (typeof i != "string" || !ws.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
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
function gs(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        ur({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return ur(t);
}
function fr(e) {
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
function Ri(e) {
  try {
    return !!io({ link: e });
  } catch {
    return !1;
  }
}
function io(e) {
  const t = Me(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Me(t.image);
    if (!fr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = Me(t.link), o = r.data;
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
const Xt = 96, _l = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Wl = ["solid", "dashed", "dotted"], zl = 1e7;
function Vt(e) {
  const t = Me(e);
  if (typeof t.id != "string" || !_l.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: cr(t.parentId), childId: cr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const c = t[o];
    if (c != null) {
      if (typeof c != "number" || !Number.isFinite(c) || c < i || c > d) throw new Error("A line's look is out of range.");
      n[o] = c;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !ws.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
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
    const o = Me(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= zl;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const d = Me(i), c = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!c(d.x) || !c(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: d.x, y: d.y };
  }
  return n;
}
function jl(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(Vt).map((r) => ys(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (bt(n.map((r) => r.id), "line ID"), n.length > Xt) throw new Error(`A workshop holds up to ${Xt} lines.`);
  return n;
}
function ys(e, t) {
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
function ql(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Qt = (e) => "lane-" + e, ut = (e) => "card-" + e, so = (e) => "image-" + e;
function kc(e, t = {}) {
  const n = ql(e), r = ae.of(t.scope);
  return Lr(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = n.filter((f) => f.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...c, ...i.map((f) => r.card(f.id))] };
  });
}
const Mr = 5, ks = 24, ao = 3;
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
function se(e) {
  const t = Me(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !fe(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = fe(t), o = r ? De(r) : void 0, i = { id: Ue }, d = Ye(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, f = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), g = c && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (f ? 1 : 2) || t.lanes.length > (g ? ui.slots + 1 : Mr + (c ? 1 : 0)))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const y = o?.cards ?? [ks, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > y[0]) throw new Error(y[1]);
  const b = t.lanes.map((L) => {
    const l = Me(L), x = { id: Ue(l.id), label: Ye(l.label) };
    if (l.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (l.capacity !== void 0) {
      const A = n ? 576 : 24;
      if (typeof l.capacity != "number" || !Number.isInteger(l.capacity) || l.capacity < 1 || l.capacity > A)
        throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
      x.capacity = l.capacity;
    }
    if (o?.readLane?.(l, x, i), l.station !== void 0) {
      const A = Me(l.station), O = g ? ui.columns : ao, M = (F, $ = ao) => {
        if (typeof F != "number" || !Number.isInteger(F) || F < 0 || F >= $)
          throw new Error("Use map coordinates from 0 to " + ($ - 1) + ".");
        return F;
      };
      if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const D = A.next.map(Ue);
      bt(D, "onward stop"), x.station = { column: M(A.column, O), row: M(A.row), next: D, outcome: Ye(A.outcome, 160) }, A.image !== void 0 && (x.station.image = ms(A.image));
    }
    return x;
  }), S = b.map((L) => L.id);
  bt(S, "lane ID");
  const P = t.weigh === void 0 ? void 0 : Fl(t.weigh, S, !!(n || r || t.experience !== void 0 || b.some((L) => L.station)));
  if (r && b.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || b.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (b.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (b.some((L) => L.station)) {
    if (!b.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    bt(b.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of b)
      if (L.station.next.some((l) => l === L.id || !S.includes(l))) throw new Error("Connect each stop to another station on this map.");
  }
  const I = t.cards.map((L) => {
    const l = Me(L), x = { id: Ue(l.id), label: r ? Ye(l.label) : Nl(l.label), laneId: Ue(l.laneId) };
    if (!S.includes(x.laneId)) throw new Error("Card refers to an unknown lane.");
    if (l.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      x.override = Bl(l.override, S, x.laneId);
    }
    if (l.allowedLaneIds !== void 0) {
      if (!Array.isArray(l.allowedLaneIds) || l.allowedLaneIds.length > b.length) throw new Error("Invalid allowed lanes.");
      if (x.allowedLaneIds = l.allowedLaneIds.map(Ue), bt(x.allowedLaneIds, "allowed lane"), !x.allowedLaneIds.includes(x.laneId) && !x.override || !x.allowedLaneIds.every((A) => S.includes(A)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (l.look !== void 0) {
      const A = ur(l.look);
      A && (x.look = A);
    }
    if (l.asNote !== void 0) {
      const A = io(l.asNote);
      A && (x.asNote = A);
    }
    if (l.noteId !== void 0 && l.noteId !== x.id && (x.noteId = cr(l.noteId)), l.free !== void 0) {
      if (l.free !== !0 || !b.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
      x.free = !0;
    }
    if (o?.readCard(l, x, i), !r && t.rank !== void 0 && t.rank !== null && l.order !== void 0 && (x.order = oe().readRankKey(l.order)), P && l.points !== void 0 && (x.points = Hl(l.points)), n) {
      if (typeof l.points != "number" || !Number.isInteger(l.points) || l.points < 1 || l.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (x.points = l.points, l.dependsOn !== void 0) {
        if (!Array.isArray(l.dependsOn) || l.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        x.dependsOn = l.dependsOn.map(Ue), bt(x.dependsOn, "dependency");
      }
    }
    return x;
  });
  bt(I.map((L) => L.id), "card ID");
  const C = { version: 1, title: d, lanes: b, cards: I };
  if (P && (C.weigh = P), t.experience !== void 0) {
    const L = Me(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    C.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    C.signals = t.signals.map((L) => {
      const l = Me(L), x = Ue(l.cardId), A = Ue(l.laneId);
      if (!I.some((O) => O.id === x) || !S.includes(A))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ue(l.id),
        label: Ye(l.label),
        cardId: x,
        laneId: A,
        whenPresent: Ye(l.whenPresent, 160),
        whenAbsent: Ye(l.whenAbsent, 160)
      };
    }), bt(C.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = jl(t.lines, new Set(I.map((l) => l.id)));
    L.length && (C.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    C.presentationOrder = Lr({ lanes: b, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    C.quiz = qa(t.quiz, S, I.map((l) => l.id));
  }
  if (t.rank !== void 0 && t.rank !== null && (C.rank = oe().readRank(t.rank, S, C.quiz?.tray, !!(n || r || t.experience !== void 0 || b.some((L) => L.station)))), C.quiz?.questions.some((L) => L.lanes.length < 2) && !C.rank && r !== "nest")
    throw new Error("Question " + (C.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (C.truth = oe().readTruth(t.truth, C)), t.tally !== void 0 && t.tally !== null) {
    const L = C.rank && t.tally.as === "rank";
    C.tally = L ? oe().readRankTally(t.tally, I.map((l) => l.id)) : Zi(t.tally, S);
  }
  const N = $l(t.callout);
  if (N && (C.callout = N), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    C.behaviour = _e().validate(t.behaviour, { ...C, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = pa(t.appearance, ma({ lanes: b, kind: t.kind, nest: t.nest }));
    L && (C.appearance = L);
  }
  if (C.rank?.top !== void 0 && oe().checkRankTop(C), n)
    return C.kind = "release-plan", ka(C), C;
  if (r && o) {
    C.kind = r, o.readBoard(t, C, i);
    const L = o.validate(C);
    if (L) throw new Error(L);
    return C;
  }
  for (const L of b)
    if (ft({ cards: I.filter((l) => !l.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return C;
}
function ft(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function Fl(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Me(e), o = (d) => {
    const c = Ue(d);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Hl(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > An) throw new Error("A card weighs from 1 to " + An + ".");
  return e;
}
const bs = 65536;
function bc(e) {
  const t = JSON.stringify(se(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > bs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function vc(e) {
  if (e.length > bs) throw new Error("This workshop is too large to open from a link.");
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
function Tr(e, t, n) {
  const r = fe(e);
  return r ? De(r).planMove(e, t, n) : void 0;
}
function lo(e, t) {
  if (fe(e)) return e.lanes.filter((r) => Tr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Ln(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && Ki(e, t) ? e.lanes.filter((r) => r.id === t.laneId || ft(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && ft(e, r.id) < (r.capacity ?? 1 / 0));
}
function hr(e, t, n) {
  const r = e.cards.find((d) => d.id === t), o = Tr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const d = Ln(e, r, n);
    if (!d) throw new Error("Move is unavailable.");
    return d;
  }
  if (!r || !lo(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((d) => d === r ? po({ ...r, laneId: n }) : d) };
  return e.rank?.lane === n ? oe().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? oe().rankRemove(i, t, n) : i;
}
function Gl(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? po(c) : c) };
  let i = !1;
  try {
    se(o);
  } catch {
    i = !0;
  }
  const d = fe(e);
  return !i && d && (i = De(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in _e().check(e, o)), i ? t : o;
}
function po(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function At(e, t, n) {
  const r = Er(e, t, n);
  if (!r || r === e) return r;
  const o = Gl(e, r, t);
  return e.behaviour && "refused" in _e().check(e, o) ? null : o;
}
function Ul(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function xc(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Kl(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function Ic(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function Ac(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function Sc(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || At(e, t, n) || On(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : dt(e, t, n) ?? "That move is not available.";
}
function vs(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Yl(e, t, n, r) {
  return { ...vs(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function On(e, t, n, r) {
  const o = e.cards.find((g) => g.id === t);
  if (!o || o.laneId === n || !e.lanes.some((g) => g.id === n) || !Ul(e) || At(e, t, n)) return null;
  const i = dt(e, t, n) ?? "That move is not available.", d = Er(e, t, n), c = d && d !== e ? d : fe(e) ? { ...e, cards: [...e.cards.filter((g) => g.id !== t), o] } : e, f = Yl(o, i, r);
  try {
    return se({ ...c, cards: c.cards.map((g) => g.id === t ? { ...po(g), laneId: n, override: f } : g) });
  } catch {
    return null;
  }
}
function Cc(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const d = r.get(i.id), c = po(i);
    if (!d) return c;
    const f = d.laneId !== i.laneId, g = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !g) return d.override ? { ...c, override: d.override } : c;
    if (!i.override) return c;
    if (f && !g) {
      const I = On(e, i.id, i.laneId, n)?.cards.find((C) => C.id === i.id)?.override;
      return I ? { ...c, override: I } : c;
    }
    const y = e.kind === "launch-plan" || e.kind === "hiring-plan", b = fe(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : y ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!b.length) return c;
    const S = Ke(e, b, { actor: { by: vs(n).by, via: "chat" }, now: n.at }), P = "refused" in S ? void 0 : S.workshop.cards.find((I) => I.id === i.id);
    return P?.override && P.laneId === i.laneId && (P.lag ?? 0) === (i.lag ?? 0) && P.duration === i.duration && (P.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: P.override } : c;
  });
  return { ...t, cards: o };
}
const Jl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function pr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Jl[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Er(e, t, n) {
  const r = e.cards.find((d) => d.id === t);
  if (!r || !e.lanes.some((d) => d.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Ln(e, r, n);
  const o = Tr(e, t, n);
  if (o !== void 0) return o;
  const i = wd(e, t, n);
  return i || (n === "prototype" && Wt(e) === "customer-interviews" ? null : lo(e, r).some((d) => d.id === n) ? hr(e, t, n) : null);
}
function _i(e, t) {
  return e.lanes.filter((n) => At(e, t, n.id) !== null);
}
function dt(e, t, n) {
  const r = Er(e, t, n);
  if (r !== null) {
    const b = r === e || !e.behaviour ? null : _e().check(e, r);
    return b && "refused" in b ? b.refused.sentence : null;
  }
  const o = e.cards.find((b) => b.id === t), i = e.lanes.find((b) => b.id === n);
  if (!o || !i) return "That move is not available.";
  const d = fe(e), c = d && De(d).refusal;
  if (c) return c(e, t, n);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const b = Rt(e, n), S = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, P = Ln(S, o, n);
    return P ? `Needs ${Rt(P, n) - b} points. It already holds ${b} of ${i.capacity} points.` : f;
  }
  const g = e.lanes.find((b) => b.id === o.laneId);
  if (g?.station && !Ki(e, o) && !g.station.next.includes(n)) return `${i.label} can't be reached from ${g.label}.`;
  const y = ft(e, n);
  if (i.capacity !== void 0 && y >= i.capacity && !(g?.station && o.free)) {
    const b = g?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${y} of ${i.capacity} ${b}.`;
  }
  return f;
}
function Uo(e) {
  return !0;
}
function Ql(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !Wt(e);
}
function Zl(e) {
  const t = Wt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Xl(e) {
  const t = uo(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Vl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function en(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Vl.test(t) && !n.has(t) ? t : Mn(e, "card");
}
function Et(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Zl(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Un(e) ? `This board is at its size limit of ${Un(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Cs(e, t, n) ? null : dt(Ss(e, t, n), en(e, n.id), t);
  if (fe(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = Os(e, t, n);
    return typeof c == "string" ? c : Wi(e, c);
  }
  if (e.cards.length >= Un(e)) return `This board is at its size limit of ${Un(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = ft(e, t);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = Is(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((g) => g.id));
    if ((e.lines?.length ?? 0) + c.filter((g) => !f.has(g.id)).length > Xt)
      return `A workshop holds up to ${Xt} lines.`;
  }
  return Wi(e, { ...e, cards: [...e.cards, { id: en(e, n.id), label: ho($r(n) || _t(e)), laneId: t }] });
}
function Wi(e, t) {
  if (!e.behaviour) return null;
  const n = _e().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function xs(e) {
  try {
    return e && typeof e == "object" ? gs(e) : void 0;
  } catch {
    return;
  }
}
function mr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      io({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? io(t) : void 0;
}
function Is(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = Vt(r);
    } catch {
      const i = (c) => {
        const { id: f, parentId: g, childId: y, targetPoint: b } = Me(r);
        return Vt({ id: f, parentId: g, childId: y, ...c ? { targetPoint: b } : {} });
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
function mo(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Gt(e, t, n) {
  return e && e.map((r) => mo(r, t, n));
}
function As(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function vn(e, t, n, r) {
  if (Et(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Cs(e, t, n, r);
  if (fe(e)) {
    const N = Os(e, t, n), L = N.cards[N.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((x) => x.id === r && x.laneId === t);
    return l < 0 ? N : { ...N, cards: [...e.cards.slice(0, l), L, ...e.cards.slice(l)] };
  }
  const o = xs(n.look), i = $r(n), d = i || _t(e);
  let c = mr(n.asNote);
  i || (c = { ...c, text: "" }), d.length > 80 && c?.text === void 0 && d.length <= 4e3 && (c = { ...c, text: d });
  const f = en(e, n.id), g = f !== n.id && typeof n.id == "string" && fo.test(n.id) ? n.id : void 0, y = e.lanes.some((N) => N.station), b = e.weigh && !c?.text ? ol(d) : void 0, S = {
    id: f,
    label: ho(b?.weight ? b.label : d),
    laneId: t,
    ...b?.weight ? { points: b.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...g ? { noteId: g } : {},
    ...y ? { free: !0 } : {}
  }, P = r === void 0 ? -1 : e.cards.findIndex((N) => N.id === r && N.laneId === t), I = P < 0 ? [...e.cards, S] : [...e.cards.slice(0, P), S, ...e.cards.slice(P)], C = n.lines === void 0 ? void 0 : As(e, Is(n.lines).map((N) => mo(N, n.id, S.id)));
  return se({ ...e, cards: I, ...C ? { lines: C } : {} });
}
function Ss(e, t, n, r) {
  const { label: o, points: i } = Xl(typeof n.label == "string" ? n.label : ""), d = en(e, n.id), c = d !== n.id && typeof n.id == "string" && fo.test(n.id) ? n.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, g = r === void 0 ? -1 : e.cards.findIndex((y) => y.id === r && y.laneId === t);
  return { ...e, cards: g < 0 ? [...e.cards, f] : [...e.cards.slice(0, g), f, ...e.cards.slice(g)] };
}
function Cs(e, t, n, r) {
  const o = Ss(e, t, n, r), i = en(e, n.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === t) return se(o);
  const c = Ln(o, d, t);
  return c ? se(c) : null;
}
function Os(e, t, n) {
  const r = $r(n), o = De(fe(e)).fromNote(e, r, _t(e, n.under), n);
  if (typeof o == "string") return o;
  const i = Ke(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, c = en(e, n.id), f = c !== n.id && typeof n.id == "string" && fo.test(n.id) ? n.id : void 0, g = xs(n.look), y = r ? mr(n.asNote) : { ...mr(n.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: c,
    ...f ? { noteId: f } : {},
    ...g ? { look: g } : {},
    ...y ? { asNote: y } : {}
  };
  const b = De(fe(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && b.landNote ? b.landNote(i.workshop, c, n.day) : i.workshop;
}
function $r(e) {
  return typeof e?.label == "string" ? uo(e.label) : "";
}
function zi(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === _t(e, t.parentId) || t.label === _t(e)) ? "" : n !== void 0 && n !== "" && ho(n) === t.label ? n : wr(e, t);
}
function Ls(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = pr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = fe(e), r = pr(t), o = n ? De(n).cardText(e, t) : e.rank ? oe().rankCardText(e, t, t.label) : t.label;
  return r ? o + `
` + r : o;
}
function wr(e, t) {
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
function ji(e, t, n = Ms(e, t)) {
  if (Jn(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => mo(i, t, n));
  return se({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function ed(e, t, n = Ms(e, t)) {
  const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => mo(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function Ms(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? ps(n) : t;
}
function Ko(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function xn(e, t) {
  if (e.kind) return td;
  let n;
  try {
    n = Vt(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = ys(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= Xt ? `A workshop holds up to ${Xt} lines.` : null;
}
const td = "Lines join the cards of a lane workshop to notes and to each other.";
function Qn(e, t) {
  return xn(e, t) !== null ? null : se({ ...e, lines: As(e, [Vt(t)]) });
}
function qi(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? se({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function Ts(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${t}->${n}`;
  for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
  return Vt({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function nd(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function Es(e, t) {
  return $s(e, t, !1);
}
function kt(e, t) {
  return $s(e, t, !0);
}
function $s(e, t, n) {
  const r = e.lanes.find((I) => I.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = Rt(e, t);
    return r.capacity ? I + (n ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = fe(e);
  if (o) return De(o).caption(e, t);
  const i = gd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.rank && oe().rankLaneCaption(e, t, e.behaviour ? _e().laneLimit(e, t) : r.capacity, n);
  if (typeof d == "string") return d;
  const c = Ka(e, t, n);
  if (c !== null) return c;
  const f = e.cards.filter((I) => I.laneId === t).length, g = e.behaviour ? _e().laneLimit(e, t) : r.capacity, y = ft(e, t), b = (I) => I + (I === 1 ? " card" : " cards");
  if (n) {
    const I = Bi(e, t) ? ", weighing " + tr(e, t) : "";
    return g !== void 0 && y !== f ? y + " of " + g + " · " + b(f - y) + I : (g !== void 0 ? f + " of " + g : b(f)) + I;
  }
  const S = g !== void 0 && y !== f ? y + " / " + g + " · +" + (f - y) : g !== void 0 ? f + " / " + g : String(f);
  if (!Bi(e, t)) return S;
  const P = (e.weigh.for === t ? "+" : "−") + tr(e, t);
  return g !== void 0 ? S + " · " + P : P;
}
const Bi = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function od(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || fe(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? _e().laneLimit(e, t) : n.capacity;
  return r !== void 0 && ft(e, t) >= r;
}
const We = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, Ve = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Ps(e, t = We, n = 28, r) {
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
function Oc() {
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
function Ns(e) {
  const t = se(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function rd(e, t) {
  const n = Ns(e), r = Mn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), se(n);
}
function id(e, t, n) {
  const r = Ns(e);
  return r.cards.push({
    id: Mn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), se(r);
}
function Lc() {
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
function Di(e, t, n) {
  const r = se(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((y) => y.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Mr) throw new Error("A map can have up to five stations.");
  const i = Ye(n?.label), d = Ye(n?.outcome, 160), c = Mn(r, "station");
  let f, g = 1 / 0;
  for (let y = 0; y < ao; y++)
    for (let b = 0; b < ao; b++) {
      if (r.lanes.some((P) => P.station.column === b && P.station.row === y)) continue;
      const S = Math.abs(o.station.column - b) + Math.abs(o.station.row - y);
      S < g && (g = S, f = { column: b, row: y });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...f, next: [], outcome: d, ...n.image === void 0 ? {} : { image: ms(n.image) } } }), r.presentationOrder?.push(c), r;
}
const Mc = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, gr = (e) => "caption-" + e, Jt = (e) => "column-" + e, Fi = "rules-board";
function Tn(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Tc(e, t) {
  const n = Tn(t);
  return n ? n + ":" + e : e;
}
const ae = {
  lane: Qt,
  card: ut,
  image: so,
  caption: gr,
  column: Jt,
  rules: Fi,
  of(e) {
    const t = Tn(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Qt(r)),
      card: (r) => n(ut(r)),
      image: (r) => n(so(r)),
      caption: (r) => n(gr(r)),
      column: (r) => n(Jt(r)),
      rules: n(Fi)
    };
  }
};
function Rs(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function _s(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function ct(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Hi(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Gi(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, f) => c + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const Ws = 152, yr = Ws + 12, sd = 12;
function ad(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function ld(e) {
  const t = e?.laneWidth;
  if (t === void 0) return We.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function zs(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function Pr(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function dd(e, t, n, r = Pr(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - We.height) : 0;
}
function et(e, t = {}) {
  const n = se(e), { row: r, top: o } = We, i = !!n.lanes[0].station, d = i ? We.pitch : ld(t.layout), c = i ? 0 : zs(t.layout), f = Pr(n), g = n.lanes.map((N) => n.cards.filter((L) => L.laneId === N.id).length), y = (N) => Math.max(g[N], (Array.isArray(t.rows) ? t.rows[N] : t.rows) ?? 0), b = !!n.lanes[0].station, S = n.lanes.some((N) => N.station?.image), P = ad(t.layout, n.lanes.length), I = (N) => !!t.layout?.lesson && n.quiz?.tray === n.lanes[N].id && y(N) === 0, C = [];
  if (b) {
    const { points: N } = Ps(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((L, l) => C.push({
      laneId: L.id,
      x: N[l].x,
      y: N[l].y + (S ? L.station.row * yr : 0),
      width: d,
      height: o + (L.station.image ? yr : 0) + Math.max(I(l) ? 0 : 1, y(l)) * r,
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
function js(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? $t.fontSize) - 1), o = Es(e, t.laneId), i = (t.width ?? We.pitch) - (We.pitch - We.width), d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: g, counter: y } = Va(t.x, t.y, d, i, yi(r), ud(e, n, i));
    return { label: g, value: y };
  }
  const { label: c, counter: f } = ts(t.x, t.y, d, i, yi(r), Xa(e));
  return { label: c, value: f };
}
const cd = We.top - 6 - 4;
function ud(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? $t.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => el(d.label, r, o))));
  return i > 1 ? Math.min(cd, Math.ceil(i * r * 1.3 + 10)) : xt;
}
function fd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: d } = We, c = t.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: g } = et(e, t), y = t.style ?? {}, b = y.textColor ?? $t.fontColor, S = y.borderColor ?? $t.borderColor, P = y.borderWidth ?? $t.borderWidth, I = y.cornerRadius ?? 0, C = y.fontSize ?? $t.fontSize, N = y.laneFontSize ?? C + 2, L = y.captionFontSize ?? Math.max(11, C - 1), l = f ? 0 : zs(t.layout), x = Pr(e), A = [], O = /* @__PURE__ */ new Map(), M = Object.fromEntries(Object.entries({
    backgroundColor: y.backgroundColor,
    textColor: y.textColor,
    fontFamily: y.fontFamily,
    borderColor: y.borderColor,
    borderWidth: y.borderWidth,
    cornerRadius: y.cornerRadius
  }).filter(([, $]) => $ !== void 0));
  M.backgroundColor && !M.borderColor && (M.borderColor = Vi(M.backgroundColor) ?? gi.borderColor);
  const D = ($) => {
    const _ = { options: {
      shapeHint: "rectangle",
      vectorPath: ct($.width, $.height, I),
      foregroundColor: b,
      borderColor: S,
      borderWidth: P,
      ...y.fontFamily ? { fontFamily: y.fontFamily } : {},
      ...$
    }, relationships: { associations: [] } };
    return A.push(_), _;
  };
  if (e.lanes.forEach(($, _) => {
    const Z = g[_], re = c.x + Z.x, J = c.y + Z.y, q = $.station?.image, G = f ? n : Z.width, Te = f ? r : G - (n - r);
    D({
      id: Jt($.id),
      text: "",
      name: $.label,
      xPos: re + 2,
      yPos: J,
      width: G - 4,
      height: Z.height,
      vectorPath: ct(G - 4, Z.height, I ? I + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : Hi(Ve[_ % Ve.length], 0.6),
      borderColor: f ? "#a8b5aa" : Hi(Ve[_ % Ve.length], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const Ee = f ? null : js(e, Z, y), ze = Ee?.label ?? { x: re + 8 - c.x, y: J + 6 - c.y, width: Te, height: 58 }, Fe = f && e.truth ? oe().pipelineCaption(e, $.id) : "", U = jo(Fe ? $.label + `
` + Fe : $.label, N, ze.width - 16, ze.height - 8);
    D({
      id: Qt($.id),
      text: U.text,
      name: $.label,
      xPos: c.x + ze.x,
      yPos: c.y + ze.y,
      width: ze.width,
      height: ze.height,
      backgroundColor: Ve[_ % Ve.length],
      fontSize: U.fontSize
    });
    const V = f ? "" : Es(e, $.id), $e = L, le = Ee?.value ?? { x: re + 8 - c.x, y: J + 68 - c.y, width: Te, height: 22 };
    D({
      id: gr($.id),
      text: V,
      name: $.label,
      xPos: c.x + le.x,
      yPos: c.y + le.y,
      width: le.width,
      height: le.height,
      vectorPath: ct(le.width, le.height, f ? 0 : Math.round(le.height / 2)),
      backgroundColor: f ? "transparent" : od(e, $.id) ? Ve[_ % Ve.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: $e
    }), q && A.push({ options: {
      id: so($.id),
      name: q.alt,
      text: "",
      xPos: re + 8,
      yPos: J + d,
      width: r,
      height: Ws,
      shapeHint: "rectangle",
      image: q.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let we = 0;
    e.cards.filter((Ae) => Ae.laneId === $.id).forEach((Ae, tn) => {
      const zt = Ls(e, Ae), he = l > i && x.has(Ae.id), Se = f ? r - 20 : Te, tt = f ? i - 6 : he ? l : i, He = we;
      he && (we += l - i);
      const Je = f && !Ae.free, Ce = !Je && !Ae.look && !y.card && !y.plainCards ? { ...gi, ...M } : y.card, Pe = Je ? {} : { ...Ce, ...Ae.look }, je = Je ? I : Ce?.cornerRadius ?? I, jt = Je || Ae.look ? void 0 : Ce?.effect;
      O.set(ut(Ae.id), je), D({
        id: ut(Ae.id),
        text: zt,
        name: Ae.label,
        xPos: re + (f ? 18 : 8),
        yPos: J + d + (q ? yr : 0) + tn * o + He,
        width: Se,
        height: tt,
        ...je !== I ? { vectorPath: ct(Se, tt, je) } : {},
        backgroundColor: Je ? "#ffda75" : Pe.backgroundColor ?? y.backgroundColor ?? $t.backgroundColor,
        ...Pe.textColor ? { foregroundColor: Pe.textColor } : {},
        ...Pe.fontFamily ? { fontFamily: Pe.fontFamily } : {},
        ...Pe.borderColor ? { borderColor: Pe.borderColor } : {},
        ...Pe.borderWidth !== void 0 ? { borderWidth: Pe.borderWidth } : {},
        ...jt ? { filters: { vect: jt } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...he ? { textInset: { left: 0.025, right: 0.025, top: 18 / tt, bottom: 12 / tt } } : {},
        fontSize: Gi(zt, Pe.fontSize ?? C, Se - 16, tt - 8)
      });
    });
  }), e.appearance) for (const { options: $ } of A) {
    const _ = wa(e.appearance, $.id, {
      fill: $.backgroundColor,
      line: $.borderColor,
      lineWidth: $.borderWidth,
      fontSize: $.fontSize,
      height: $.height
    });
    if (_.height !== $.height && ($.vectorPath = ct($.width, _.height, O.get($.id) ?? y.card?.cornerRadius ?? I), _.fontSize = Gi(String($.text ?? ""), _.fontSize ?? C, $.width - 16, _.height - 8)), /^lane-/.test($.id) && _.fontSize !== $.fontSize && _.fontSize) {
      const Z = jo(String($.name ?? $.text ?? ""), _.fontSize, $.width - 16, $.height - 8);
      _.fontSize = Z.fontSize, $.text = Z.text;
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
    if (/^column-/.test(_) && e.quiz?.tray === _.slice(7) && !e.cards.some((re) => re.laneId === e.quiz.tray) && Object.assign($, { borderStyle: "dashed", backgroundColor: "transparent" }), !/^(lane|caption)-/.test(_)) continue;
    const Z = ga(e.appearance, _, { fill: $.backgroundColor, line: $.borderColor, lineWidth: $.borderWidth, fontSize: $.fontSize }, String($.text ?? ""));
    if (f && /^lane-/.test(_)) Z.fontSize = $.fontSize;
    else if (/^lane-/.test(_) && Z.fontSize && Z.fontSize !== $.fontSize) {
      const re = jo(String($.name ?? $.text ?? ""), Z.fontSize, $.width - 16, $.height - 8);
      Z.fontSize = re.fontSize, $.text = re.text;
    }
    Object.assign(
      $,
      { backgroundColor: Z.fill, borderColor: Z.line, borderWidth: Z.lineWidth, fontSize: Z.fontSize },
      Z.weight && { fontWeight: Z.weight },
      Z.ink && { foregroundColor: Z.ink },
      /^lane-/.test(_) && y.headerFontFamily && { fontFamily: y.headerFontFamily }
    );
  }
  for (const { options: $ } of A) /^caption-/.test($.id) && !String($.text ?? "").trim() && ($.backgroundColor = "transparent");
  const F = new Map(A.map(($) => [$.options.id, $]));
  for (const $ of e.lanes)
    $.station && (F.get(Jt($.id)).relationships.associations = $.station.next.map((_) => ({
      id: $.id + "-to-" + _,
      parentId: Jt($.id),
      childId: Jt(_),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const $ of e.cards)
      for (const _ of $.dependsOn ?? []) {
        const Z = ut(_), re = ut($.id);
        F.get(Z).relationships.associations.push({
          id: `dependency-${_.length}-${_}-${$.id}`,
          parentId: Z,
          childId: re,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Rs(A, Tn(t.scope)), t.beside) {
    const $ = new Set(t.beside), _ = new Set(A.map((J) => J.options.id)), Z = /* @__PURE__ */ new Map();
    for (const J of [..._]) {
      if (!$.has(J)) continue;
      const q = _s(J, (G) => $.has(G) || _.has(G));
      _.add(q), Z.set(J, q);
    }
    const re = (J) => Z.get(J) ?? J;
    for (const J of A) {
      J.options.id = re(J.options.id);
      for (const q of J.relationships.associations)
        q.parentId = re(q.parentId), q.childId = re(q.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: A };
}
function Ec(e, t, n = {}) {
  return e.behaviour ? _e().note(e, t, n) : null;
}
function hd(e, t) {
  const n = se(e), r = Tn(t?.scope);
  if (t?.native) return fd(n, t);
  const { width: o, row: i, height: d, top: c } = We, f = [];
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
  const { points: y } = Ps(n), b = 152, S = b + 12, P = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, C) => {
    const N = y[C].x, L = y[C].y + (P ? (I.station?.row ?? 0) * S : 0), l = I.station?.image, x = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Rt(n, I.id) + " / " + I.capacity + " points" : Rt(n, I.id) + " points") : I.label;
    g(Qt(I.id), x, N, L, c - 12, Ve[C % Ve.length]), l && f.push({ options: {
      id: so(I.id),
      name: l.alt,
      text: "",
      xPos: N,
      yPos: L + c,
      width: o,
      height: b,
      shapeHint: "rectangle",
      image: l.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === I.id).forEach((A, O) => g(ut(A.id), Ls(n, A), N, L + c + (l ? S : 0) + O * i, d, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const C = f.find((N) => N.options.id === Qt(I.id));
    C.relationships.associations = I.station.next.map((N) => ({ id: I.id + "-to-" + N, parentId: C.options.id, childId: Qt(N), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), C.options.text = I.label + `
` + I.station.outcome, C.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(f.map((C) => [C.options.id, C]));
    for (const C of n.cards)
      for (const N of C.dependsOn ?? []) {
        const L = ut(N), l = ut(C.id);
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
  return Rs(f, r), { options: { name: n.title }, shareId: "", nodes: f };
}
function pd(e, t = {}, n) {
  const r = se(e), o = t.narrow ? void 0 : t.width;
  if (fe(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: f } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: f };
  }
  const { width: i, height: d } = et(r, {});
  return { width: Math.max(Mr * We.pitch, i), height: d };
}
function md(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const c = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const $c = {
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
}, kr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], Nr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function Pc() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: kr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: kr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function Nc() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...Nr.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function Wt(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...Nr.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => kr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function wd(e, t, n) {
  const r = Wt(e), o = e.cards.find((d) => d.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const d = e.cards.find((c) => c.laneId === n);
    if (d) {
      if (!lo(e, d).some((c) => c.id === "interviews")) return null;
      i = hr(e, d.id, "interviews");
    }
  }
  return lo(i, o).some((d) => d.id === n) ? hr(i, t, n) : null;
}
function gd(e, t) {
  if (Wt(e) !== "experiment-budget") return null;
  const n = Nr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  kl as CHROME_CHIPS_MAX_SCALE,
  Sn as CHROME_MAX_SCALE,
  gi as DEFAULT_CARD_LOOK,
  $t as DEFAULT_NOTE_STYLE,
  yl as DRAFT_TAG,
  Qa as H,
  xt as L,
  nc as PLAIN_CARD_FILL,
  Yi as WORKSHOP_BOARD_KINDS,
  Kn as WorkshopReferenceError,
  Jd as a,
  Di as addWorkshopBranch,
  id as addWorkshopCard,
  rd as addWorkshopLane,
  Od as appearanceChips,
  Cd as appearanceEditsBetween,
  ma as appearanceKeys,
  wa as appearanceLook,
  Zt as appearancePalette,
  Zn as appearanceQuadrants,
  Dd as applyPlacements,
  Ke as applyWorkshopEdits,
  gc as attachWorkshop,
  lo as availableLanes,
  Fa as axisAnswerCards,
  yc as axisFraction,
  Yd as b,
  Ec as behaviourNote,
  gt as blend,
  Ci as boardBadgeShapes,
  sr as boardChromeBox,
  bl as boardChromeLabel,
  as as boardChromeLayout,
  Si as boardChromeShapes,
  mc as boardChromeStyles,
  Sr as boardLegend,
  br as boardPalette,
  Pl as businessBoardKinds,
  fe as businessKind,
  Nt as c,
  rl as canHangPanel,
  Vi as cardEdge,
  Nr as channels,
  _a as checkWorkshopReplacement,
  me as chromeInk,
  ir as chromeScaleAt,
  Yn as chromeTagScaleAt,
  Xn as contrast,
  Ia as countWord,
  ul as createBoardLayer,
  Nc as createBudgetWorkshop,
  Pc as createInterviewWorkshop,
  Oc as createLaneWorkshop,
  Lc as createWorkshopMap,
  vt as d,
  vc as decodeWorkshopFragment,
  dc as describeFocusDarkroom,
  Nd as describeWorkshopEdits,
  oc as e,
  bc as encodeWorkshopFragment,
  jo as f,
  Ki as freeOfPaths,
  _d as g,
  Gd as gradeQuiz,
  Xd as gradeResponse,
  ce as h,
  Id as handoffSummary,
  sc as hangGalleryPanel,
  Wd as i,
  $c as industrialWorkshop,
  lc as initialFocusDarkroom,
  kr as interviews,
  Oa as isPipeline,
  La as isRuleEdit,
  Xo as j,
  Ut as k,
  Xa as l,
  Ve as laneColors,
  Rd as laterQuestionTypes,
  Kt as layerInk,
  Ca as learnModelLoaded,
  il as learnRuleLimits,
  ga as lessonLook,
  Pt as listed,
  qn as listeningRoom,
  Sd as listeningRoomCaption,
  Yo as luminance,
  Hd as m,
  Kd as markQuizResults,
  An as maxCardWeight,
  ks as maxWorkshopCards,
  Xt as maxWorkshopLines,
  Le as mix,
  rc as moonGallery,
  hr as moveWorkshopCard,
  Pd as n,
  $d as named,
  Mn as nextWorkshopId,
  Mc as nightTransfer,
  ac as normalizeFocusDarkroom,
  Ad as normalizeListeningRoom,
  ic as normalizeMoonGallery,
  bd as normalizeOfflineHandoff,
  Vo as o,
  kd as offlineHandoff,
  ui as pipelineLimits,
  wd as planStartupMove,
  Aa as pointing,
  os as printFields,
  Ba as quizAnswerRule,
  yt as quizLimits,
  wi as quizMarkLook,
  Wa as quizQuestionTypes,
  zd as quizResponseTags,
  Ud as quizScoreText,
  Fd as quizStageBoard,
  tl as r,
  jd as readAnswerQuestions,
  pa as readAppearance,
  $l as readCallout,
  Da as readPlacements,
  qa as readQuiz,
  Bd as readQuizKey,
  qd as readQuizKeyEntry,
  Zd as readResponse,
  Qd as readResponseKeyEntry,
  uc as readRevealBody,
  Zi as readTally,
  ec as readTallyShow,
  fc as readWriteBody,
  Vn as readableOn,
  wc as registerRuleControls,
  Ed as registerRulebook,
  Md as registerWorkshopRules,
  Rt as releaseLoad,
  Ld as releasePlan,
  Yt as renderLayerShapes,
  xd as resolveHandoff,
  ql as resolveWorkshopSignals,
  za as responseQuestionTypes,
  cc as revealAfters,
  ki as revealRule,
  hc as revealRuleSentence,
  vd as reviewHandoff,
  ct as roundedBox,
  _e as rulebook,
  va as rulebookLoaded,
  R as said,
  Wt as startupExperienceKind,
  Xi as tallyAnswered,
  Vd as tallyAses,
  Ka as tallyCaption,
  Ua as tallyCounts,
  Ga as tallyRule,
  tc as tallyRuleSentence,
  Ha as tallyShows,
  vr as unquoted,
  se as validateWorkshop,
  mi as w,
  ya as withAppearance,
  no as workshopBoardKind,
  Tn as workshopBoardScope,
  gd as workshopBudgetResult,
  At as workshopCandidate,
  ji as workshopCardAsNote,
  Jn as workshopCardAsNoteRefusal,
  ho as workshopCardLabelOf,
  ed as workshopCardLines,
  gs as workshopCardLookOf,
  wr as workshopCardNoteText,
  zi as workshopCardNoteWords,
  Ls as workshopCardText,
  ns as workshopCardWeight,
  _i as workshopDestinations,
  Zo as workshopEditKinds,
  Jo as workshopFinder,
  md as workshopFreeSpot,
  Kl as workshopFreshOverride,
  Sc as workshopHardLimit,
  xc as workshopHasMarks,
  Ri as workshopKeepsLink,
  fr as workshopKeepsPicture,
  Es as workshopLaneCaption,
  od as workshopLaneFull,
  js as workshopLaneHeader,
  ft as workshopLaneHeld,
  Ac as workshopLaneOverridden,
  et as workshopLanePlaces,
  kt as workshopLaneSpoken,
  tr as workshopLaneWeight,
  We as workshopLayout,
  nl as workshopLean,
  xn as workshopLineRefusal,
  Ko as workshopLinesOf,
  td as workshopLinesSentence,
  _t as workshopNewCardName,
  Ts as workshopNewLine,
  ae as workshopNodeIds,
  vn as workshopNoteCandidate,
  ps as workshopNoteIdOf,
  Et as workshopNoteRefusal,
  On as workshopOverrideCandidate,
  pr as workshopOverrideLine,
  Yl as workshopOverrideMark,
  Ic as workshopOverrideUndone,
  Ps as workshopPositions,
  Lr as workshopPresentationLanes,
  kc as workshopPresentationScenes,
  Ea as workshopReferences,
  dt as workshopRefusal,
  Gt as workshopRenamedLines,
  pd as workshopReserve,
  fi as workshopRuleSchema,
  De as workshopRules,
  Td as workshopRulesLoaded,
  Tc as workshopScopedId,
  Gl as workshopShedMark,
  Cc as workshopStampOverrides,
  _s as workshopStandInId,
  Ql as workshopTakesLines,
  Uo as workshopTakesNotes,
  hd as workshopToSlate,
  ol as workshopWeightOf,
  Qn as workshopWithLine,
  nd as workshopWithoutCardLines,
  qi as workshopWithoutLine,
  pc as writeRuleSentence,
  Hn as writeRules,
  bi as writtenText
};
