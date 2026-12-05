import { N as tr, D as zt } from "./NoteDefaults-BjVBa8YH.mjs";
const Zd = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function Xd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: u } = e, h = (k) => typeof k == "string" && k.trim().length > 0 && k.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(k);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !h(i) || !h(d) || !h(u) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: u.trim() };
}
function Vd(e) {
  return { ...e, stage: "review", choice: null };
}
function ec(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function tc(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const io = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function nc(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, d = (u) => typeof u == "string" && u.trim().length > 0 && u.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(u);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function oc({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === io.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === io.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === io.leftLabel && n === io.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const dn = {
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
}, yo = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, Da = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function Fa(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(Da))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((d) => !["ink", "paper", "accent"].includes(d));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const d of ["ink", "paper", "accent"]) if (!Wn(o[d])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, d] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof d != "string" || !dn[d]) throw new Error("Use a color such as " + Object.keys(dn).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function Ha(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(yo) : []];
}
const Wn = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function xt(e, t) {
  if (!Wn(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Te(e, t, n) {
  if (!Wn(e) || !Wn(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function mr(e) {
  if (!Wn(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function zn(e, t) {
  const [n, r] = [mr(e), mr(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function jn(e, ...t) {
  return t.reduce((n, r) => zn(r, e) > zn(n, e) ? r : n, t[0]);
}
function Lo(e) {
  const t = mr(e.paper) < 0.18, n = t ? Te(e.paper, e.ink, 0.06) : Te(e.paper, e.accent, 0.05), r = t ? Te(e.paper, e.ink, 0.15) : Te(e.paper, e.accent, 0.15), o = t ? Te(e.ink, "#ffffff", 0.35) : Te(e.paper, "#ffffff", 0.75), i = (d) => {
    const u = jn(d, e.ink, e.paper);
    return zn(u, d) >= 4.5 ? u : jn(d, "#111111", "#ffffff");
  };
  return {
    dark: t,
    column: n,
    columnLine: t ? Te(e.paper, e.ink, 0.2) : Te(e.paper, e.accent, 0.3),
    header: r,
    headerInk: i(r),
    headerLine: t ? Te(e.paper, e.ink, 0.3) : Te(e.paper, e.accent, 0.4),
    counter: e.accent,
    counterInk: i(e.accent),
    card: o,
    cardInk: i(o),
    cardLine: Te(o, e.accent, 0.55),
    title: i(e.paper),
    chip: Te(e.paper, e.ink, t ? 0.14 : 0.08),
    chipInk: i(Te(e.paper, e.ink, t ? 0.14 : 0.08)),
    kicker: e.accent,
    kickerInk: i(e.accent),
    badge: Te(e.paper, e.ink, t ? 0.18 : 0.04),
    badgeInk: i(Te(e.paper, e.ink, t ? 0.18 : 0.04)),
    badgeLine: Te(e.paper, e.accent, 0.5)
  };
}
function Ga(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, d] = r, u = { ...n };
  if (o.palette) {
    const k = Lo(o.palette);
    return i === "column" ? Object.assign(u, { fill: k.column, line: k.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(u, { fill: k.header, ink: k.headerInk, line: k.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(u, { fill: k.counter, ink: k.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(u, { ink: k.title }) : i === "card" && Object.assign(u, { fill: k.card, ink: k.cardInk, line: k.cardLine }), i === "lane" && o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3))), i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
  }
  const h = o.colors?.[d] && dn[o.colors[d]];
  return i === "column" ? (h ? (u.fill = xt(h, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = xt(h, -0.25)) : o.fill && (u.fill = xt(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = xt(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = xt(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (h && i === "lane" && (u.fill = h), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = xt(u.fill, -0.12), u.lineWidth = 2, u.line = xt(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = xt(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
function Ti(e, t, n, r = "") {
  const o = e?.palette, i = o && /^(lane|caption)-(.+)$/.exec(t);
  if (!i) return n;
  const d = Lo(o), [, u, h] = i, k = (b, ...S) => {
    const $ = jn(b, ...S);
    return zn($, b) >= 4.5 ? $ : jn(b, "#111111", "#ffffff");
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
  if (/^q-|^axis-|^owner-/.test(h) || !r.trim()) return n;
  const w = k(d.column, o.accent, o.ink);
  return { ...n, fill: "transparent", line: w, lineWidth: 1.5, ink: w, weight: "bold" };
}
const $i = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function Ka(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const S of Object.keys($i)) {
    const $ = o[S];
    $ !== void 0 && (i.push($i[S][String($)]), $ === "normal" || $ === !1 ? delete r[S] : r[S] = $);
  }
  const d = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), h = Object.keys(r).length ? r : void 0, k = JSON.stringify(h ?? {}) !== u, w = { ...e, appearance: h };
  h || delete w.appearance;
  const b = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: w, changed: k, said: k ? "The board now has " + b + "." : "The board already has " + b + "." };
}
function rc(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) n[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function ic(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, u, h, k, w) => ({ id: "look:" + d, label: u, on: h, said: k + ". " + u + " now.", edit: { kind: "set_appearance", ...w } }), i = Object.keys(dn);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((d) => {
      const u = e.lanes.find((w) => w.id === d)?.label ?? yo[d], h = n.colors?.[d], k = i[i.indexOf(h) + 1];
      return u && (e.nest?.layout !== "matrix" || yo[d]) ? [{
        key: d,
        now: h ?? null,
        swatch: h ? dn[h] : "#ffffff",
        sentence: u + ": " + (h ?? "own color"),
        said: u + " in " + (k ?? "its own color") + ". Now " + (h ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: d }, color: k ?? "none" }
      }] : [];
    })
  };
}
function Bt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function Ua(e) {
  const t = new Map(e.cards.map((d) => [d.id, d])), n = new Map(e.lanes.map((d, u) => [d.id, u])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(d) {
    if (!r.has(d.id)) {
      if (o.has(d.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(d.id);
      for (const u of d.dependsOn ?? []) {
        const h = t.get(u);
        if (!h) throw new Error("A release dependency refers to an unknown feature.");
        if (n.get(h.laneId) > n.get(d.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(h);
      }
      o.delete(d.id), r.add(d.id);
    }
  }
  for (const d of e.cards) i(d);
  for (const d of e.lanes) {
    if (d.station) throw new Error("Release windows cannot also be map stations.");
    if (Bt(e, d.id) > (d.capacity ?? 1 / 0)) throw new Error(`Release "${d.label}" exceeds its point budget.`);
  }
}
function Hn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((b, S) => [b.id, S])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), d = /* @__PURE__ */ new Set([t.id]), u = [t];
  for (; u.length; ) {
    const b = u.pop();
    for (const S of e.cards) {
      if (d.has(S.id)) continue;
      const $ = r.get(S.laneId);
      (i ? $ > o && b.dependsOn?.includes(S.id) : $ < o && S.dependsOn?.includes(b.id)) && (d.add(S.id), u.push(S));
    }
  }
  if (e.cards.filter((b) => d.has(b.id)).some((b) => b.allowedLaneIds && !b.allowedLaneIds.includes(n))) return null;
  const k = { ...e, cards: e.cards.map((b) => d.has(b.id) ? { ...b, laneId: n } : b) }, w = e.lanes[o].capacity;
  return w !== void 0 && Bt(k, n) > w ? null : k;
}
const sc = {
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
}, Mo = /* @__PURE__ */ new Map(), Ya = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function ac(e) {
  Mo.set(e.kind, e);
}
function lc(e) {
  return typeof e == "string" && Mo.has(e);
}
function Dt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? Mo.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Ye(e) {
  const t = Mo.get(e);
  if (!t) throw new Error(`The ${Ya[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let ko = null;
function dc(e) {
  ko = e;
}
function Qa() {
  return ko !== null;
}
function qe() {
  if (!ko) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return ko;
}
const R = (e) => "“" + e.replace(/[“”]/g, '"') + "”", jt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], Ei = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Br = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Dr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), cc = (e) => Br(Dr(e)), Ja = [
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
], Za = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Ja.indexOf(e.toLowerCase()), Xa = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function ms(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Br(o);
    i && n.add(i);
  };
  r(e), r(Dr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const nr = "[^\\p{L}\\p{N}]", Pi = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + Ei(t) + "(?:$|" + nr + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + nr + ")" + Ei(t) + "(?:$|" + nr + ")", "u").test(e)
], Ni = ["first", "second", "third", "fourth", "fifth"];
function Va(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + Ni.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Br(Dr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? Ni.indexOf(o) : Za(o) - 1;
  return e[i] ?? null;
}
function or(e, t, n, r, o) {
  const i = ms(t, n);
  if (i.some((u) => Xa.test(u))) {
    const u = r && e.find((h) => h.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const h = e.find((k) => k.id === u.slice(1));
    if (h) return { item: h, rank: 0 };
  }
  for (const [u, h] of Pi.entries())
    for (const k of i) {
      const w = e.filter((b) => h(b.label.toLowerCase(), k.toLowerCase()));
      if (w.length === 1) return { item: w[0], rank: u };
      if (w.length > 1) return { several: w };
    }
  const d = o ? Va(e, t, n) : null;
  return d ? { item: d, rank: Pi.length } : {};
}
class po extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function wr(e, t, n, r, o = !1) {
  return { find: (h) => {
    const k = or(e, h, t, r, o);
    if (k.item) return k.item;
    const w = ms(h, t), b = w[w.length - 1];
    if (k.pointing) throw new po("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (k.several) {
      const $ = [...new Set(k.several.map((I) => I.label))];
      throw new po($.length === 1 ? k.several.length + " " + n + "s are called " + R($[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + R(b) + ": " + jt($.slice(0, 6).map(R)) + ". Use the whole name.", "ambiguous", k.several.map((I) => I.id));
    }
    const S = e.map(($) => $.label);
    throw new po("There is no " + n + " called " + R(b) + " here." + (S.length && S.length <= 6 ? " The " + n + "s are " + jt(S.map(R)) + "." : S.length ? "" : " There are no " + n + "s yet."), "unknown", e.map(($) => $.id));
  }, attempt: (h) => or(e, h, t, r, o).item ?? null, rank: (h) => or(e, h, t, r, o).rank ?? 1 / 0 };
}
let bo = null;
function uc(e) {
  bo = e;
}
const el = () => bo !== null;
function se() {
  if (!bo) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
  return bo;
}
const Ri = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function tl(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function ws(e, t) {
  return !!t.free || tl(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const gs = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], it = [...gs], en = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], ys = gs.slice(5);
function vo(e) {
  if (e.lanes[0]?.station) return "map";
  const t = we(e);
  return t || (e.kind === "release-plan" ? "release-plan" : Ft(e) ?? "lanes");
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
}, gr = {
  "launch-plan": J.launchLanes,
  pipeline: J.pipelineLanes,
  budget: J.budgetLanes,
  "hiring-plan": J.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, Ce = (e, t) => Object.fromEntries(it.filter((n) => !e.includes(n)).map((n) => [n, t])), Oe = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), ue = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), Ie = (e) => ({ type: "ref", of: "card", about: e }), rr = (e) => ({ map: e }), ht = Ce(["map"], J.notMap), ot = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), yr = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Oe(120, "The new name, 1 to 120 characters of plain text.") },
    boards: it,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: ue("The lane or step."), label: Oe(80, "The new name, 1 to 80 characters of plain text.") },
    boards: it,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: Ie("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: it,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Oe(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": J.releaseLanes, "customer-interviews": J.keepsLanes, "experiment-budget": J.keepsLanes, map: J.mapAddLane, ...gr }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: ue("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": J.releaseLanes, "customer-interviews": J.keepsLanes, "experiment-budget": J.keepsLanes, ...gr }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: ue("The lane or step it starts in."),
      label: Oe(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: ot("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: ot("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: ot("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...ys],
    refusals: { "release-plan": J.releaseCards, "customer-interviews": J.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: Ie("The card or token.") },
    boards: it,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: Ie("The card or token."),
      lane: ue("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." },
      index: { type: "integer", min: 0, max: 24, optional: !0, about: "A ranking: the place it takes in the ranked column, 0 first (a card already there is reordered). Left out, it goes last." }
    },
    boards: it,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: Ie("The token.") },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: ue("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: it.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": J.launchLanes, budget: J.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: Ie("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: en,
    refusals: { ...rr(J.mapCardLanes), ...Ce([...en, "map"], J.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: Ie("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...Ce(["release-plan", "lanes"], J.notPoints), map: J.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: ue("The column that counts for (Pros).", !0),
      against: ue("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: Ce(["lanes"], J.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: Ie("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...Ce(["release-plan"], J.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: Ie("The card."),
      lane: ue("The lane."),
      whenPresent: Oe(160, "What it says when the card is there."),
      whenAbsent: Oe(160, "What it says otherwise."),
      label: Oe(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: en,
    refusals: { ...rr(J.mapOutcome), ...Ce([...en, "map"], J.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: Ie("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: en,
    refusals: { ...rr(J.mapOutcome), ...Ce([...en, "map"], J.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: it,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: ue("The lane or step."), before: ue("Present it just before this one.", !0), after: ue("Present it just after this one.", !0) },
    boards: it,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: ue("The step it follows."), label: Oe(80, "The new step’s name."), outcome: Oe(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: ue("The step it goes in front of."),
      from: ue("Only the path from this step is taken over.", !0),
      label: Oe(80, "The new step’s name."),
      outcome: Oe(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: ue("Where the path starts."), to: ue("Where it leads.") },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: ue("Where the path starts."), to: ue("Where it leads.") },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: ue("The step."), outcome: Oe(160, "What it says.") },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: ue("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: ue("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: ue("The step."), alt: Oe(240, "What the picture shows.") },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: Ie("The card the line starts at."), to: Ie("The card it points to."), label: Oe(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: so()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: Ie("One card."), to: Ie("The other card.") },
    boards: ["lanes"],
    refusals: so()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: Ie("The card."),
      note: Oe(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: Oe(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: so()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: Ie("The card."), note: Oe(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: so()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: Ie("The task."),
      duration: ot("Its days, 1 to 60.", 60, 1, !0),
      lag: ot("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], J.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: Ie("The task that waits."), waitsOn: Ie("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], J.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: Ie("The task that waits."), waitsOn: Ie("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], J.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: ot("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], J.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: Ie("The deal or line item."), amount: ot("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: Ce(["pipeline", "budget"], J.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: ot("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: Ce(["pipeline"], J.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: ue("The team giving."), to: ue("The team receiving."), amount: ot("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: Ce(["budget"], J.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: ot("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: Ce(["budget"], J.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: Ce(["lanes", "pipeline"], J.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit), to (a path), show (a tally), notes (a reveal), or maxChars and private (a write rule).",
    intent: !1,
    fields: {
      rule: Oe(64, "The rule id."),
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
    refusals: Ce(["lanes", "pipeline"], J.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Oe(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: Ce(["lanes", "pipeline"], J.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: ue("The column answer chips start in.", !0),
      questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 5 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
    },
    boards: ["lanes"],
    refusals: Ce(["lanes"], "Only a board of plain columns can be a knowledge check.")
  },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: _t(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: _t(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: _t(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: _t(["normal", "large"], "Header text size."),
      fill: _t(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: _t(["normal", "compact"], "Card size."),
      lane: ue("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: _t([...Object.keys(dn), "none"], "With lane: its color, or none for its own.")
    },
    boards: it,
    refusals: {}
  }
];
function _t(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function so() {
  return { ...Ce(["lanes"], J.businessLines), "release-plan": J.lines, "customer-interviews": J.lines, "experiment-budget": J.lines, map: J.lines };
}
const nl = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", _i = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, ol = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function rl(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: ol(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: _i.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ..._i.keys
      }, description: e.about };
  }
}
const ks = (e) => "optional" in e && e.optional === !0;
function fc(e) {
  const t = e ? vo(ce(e)) : void 0;
  return yr.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, d]) => !ks(d)).map(([d]) => d)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, u]) => [d, rl(u, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? J.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const ao = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function il(e, t) {
  const n = !!e.lanes[0]?.station, r = wr(e.lanes, n ? ao.step : ao.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = wr(e.cards, n ? ao.token : ao.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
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
function xo(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function Wi(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function re(e, t, n = null, r) {
  try {
    return ce(e);
  } catch (o) {
    throw new G(xo(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function sl(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (ks(o)) continue;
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
function al(e, t, n, r, o) {
  const i = structuredClone(e), d = n === "map", u = n === "release-plan", h = il(i, r), k = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function w(l, x, A, O, E = null) {
    if (typeof A == "object") {
      const K = l.find((P) => P.id === A.id);
      if (!K) throw new G("That " + O + " is no longer on the workshop.", "gone", E);
      return K;
    }
    const D = l.find((K) => K.id === A);
    if (D) return D;
    try {
      return x.find(A);
    } catch (K) {
      if (!(K instanceof po)) throw K;
      const P = K.reason === "ambiguous" ? "ambiguous_reference" : K.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new G(K.message, P, E, void 0, K.candidates.length ? K.candidates : void 0);
    }
  }
  const b = (l, x = null) => w(i.lanes, h.lanes, l, "lane", x), S = (l, x = null) => w(i.cards, h.cards, l, "card", x), $ = (l) => {
    try {
      return b(l);
    } catch {
      return null;
    }
  }, I = (l, x, A = {}, O = !0) => ({ board: l, said: x, changed: O, ...A }), C = (l) => gt(i, l), N = (l) => d ? "The presentation opens with " + R(l[0].label) + "." : "The presentation now runs " + l.map((x) => R(x.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return qe().edit(i, t, o, {
      lane: (l) => b(l),
      card: (l) => S(l),
      done: (l, x, A) => I(l, x, A),
      refuse: (l, x = {}) => {
        throw new G(l, x.code ?? "refused", x.laneId ?? null, x.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: l, tray: x, ...A } = t;
    if (x === void 0 && !Object.keys(A).length) throw new G("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (x === void 0 || A.questions === void 0)) throw new G("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const E = { mode: A.mode ?? O?.mode ?? "practice", tray: x === void 0 ? O.tray : b(x).id, questions: A.questions ?? O.questions }, D = re({ ...i, quiz: E }, n), K = D.quiz.questions.length, P = JSON.stringify(D.quiz) !== JSON.stringify(O ?? null);
    return I(D, "The knowledge check has " + K + (K === 1 ? " question" : " questions") + ", " + (D.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, P);
  }
  if (t.kind === "set_appearance") {
    const { kind: l, lane: x, ...A } = t;
    if (!Object.keys(A).length) throw new G("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (x === void 0)) throw new G("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (x !== void 0) {
      const D = typeof x == "string" ? x.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", K = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(yo).find(([_, Z]) => (typeof x == "object" ? x.id : D) === _ || D === _.slice(2) || D === Z.toLowerCase()) : void 0, P = K ? null : b(x);
      O = K ? { key: K[0], label: K[1] } : { key: P.id, label: P.label };
    }
    const E = Ka(i, A, O);
    return I(E.board, E.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, E.changed);
  }
  if (ys.includes(n)) {
    t.kind === "add_card" && zi(t, n, b(t.lane).id);
    const l = {
      card: (A) => S(A),
      lane: (A) => b(A),
      refuse: (A, O = {}) => {
        throw new G(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (A, O = null, E) => re(A, n, O, E),
      done: (A, O, E) => I(A, O, E),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, x = Ye(n).edit(i, t, l);
    if (x) return x;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const l = re(i, n);
      return I(l, "Renamed the " + (d ? "map" : "workshop") + " to " + R(l.title) + ".");
    }
    case "rename_lane": {
      const l = b(t.lane), x = l.label;
      l.label = t.label;
      const A = re(i, n, l.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.lanes.find((O) => O.id === l.id).label) + ".", { laneId: l.id });
    }
    case "rename_card": {
      const l = S(t.card), x = l.label;
      l.label = t.label;
      const A = re(i, n, l.laneId, l.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.cards.find((O) => O.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new G("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new G("A lane can hold from 1 to 24 cards.", "refused");
      let l;
      try {
        l = Rd(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (A) {
        throw new G(xo(A.message, n), "refused");
      }
      const x = l.lanes[l.lanes.length - 1];
      return I(l, "Added the lane " + R(x.label) + ".", { laneId: x.id });
    }
    case "remove_lane": {
      const l = b(t.lane), x = i.cards.filter((A) => A.laneId === l.id);
      if (d) {
        if (x.length) throw new G(R(x[0].label) + " is at " + R(l.label) + ". Move it to another step first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new G("A map needs at least two steps.", "refused", l.id);
      } else {
        if (x.length) throw new G(R(l.label) + " holds " + x.length + (x.length === 1 ? " card" : " cards") + ". Move or remove " + (x.length === 1 ? "it" : "them") + " first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new G("A workshop needs at least two columns.", "refused", l.id);
      }
      i.lanes = i.lanes.filter((A) => A !== l);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== l.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== l.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== l.id));
      return lo(i, (A) => A.laneId === l.id), i.behaviour && (i.behaviour = qe().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && Wi(i), I(re(i, n), "Removed the " + k.lane + " " + R(l.label) + ".", { laneId: l.id });
    }
    case "add_card": {
      const l = b(t.lane);
      if (d) {
        if (t.allowedLanes !== void 0) throw new G(J.mapCardLanes, "not_on_this_board", l.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
          const _ = Gn(i, "card");
          i.cards.push({ id: _, label: Eo(t.label?.trim() || Dt(i)), laneId: l.id, free: !0 });
          const Z = re(i, n, l.id);
          return I(Z, "Added " + R(Z.cards.find((te) => te.id === _).label) + " to " + R(l.label) + ".", { laneId: l.id, cardId: _ });
        }
        let E = t.label;
        if (E === void 0) {
          let _ = i.cards.length + 1;
          for (; i.cards.some((Z) => Z.label === "Token " + _); ) _++;
          E = "Token " + _;
        }
        const D = new Set([...i.lanes, ...i.cards].map((_) => _.id));
        let K = 1;
        for (; D.has("token-" + K); ) K++;
        i.cards.push({ id: "token-" + K, label: E, laneId: l.id });
        const P = re(i, n, l.id);
        return I(P, "Added " + R(P.cards[P.cards.length - 1].label) + " at " + R(l.label) + ".", { laneId: l.id, cardId: "token-" + K });
      }
      if (zi(t, n, l.id), i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
      if (l.capacity !== void 0 && C(l.id) >= l.capacity)
        throw new G(R(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
      const x = t.allowedLanes && [...new Set(t.allowedLanes.map((E) => b(E).id))];
      let A;
      try {
        A = _d(i, l.id, { label: t.label?.trim() || Dt(i), ...x && { allowedLaneIds: x } });
      } catch (E) {
        throw new G(xo(E.message, n), "refused", l.id);
      }
      const O = A.cards[A.cards.length - 1];
      return I(A, "Added " + (O.label ? R(O.label) : "an empty card") + " to " + R(l.label) + ".", { laneId: l.id, cardId: O.id });
    }
    case "remove_card": {
      const l = S(t.card);
      if (d && !l.free && i.cards.filter((x) => !x.free).length === 1) throw new G("A map needs at least one token.", "refused", l.laneId, l.id);
      if (u && i.cards.length === 1) throw new G("A release plan needs at least one feature.", "refused", l.laneId, l.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new G("A launch plan needs at least one task.", "refused", l.laneId, l.id);
      if (i.behaviour?.rules.some((x) => x.kind === "write" && x.card === l.id))
        throw new G(R(l.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", l.laneId, l.id);
      i.cards = i.cards.filter((x) => x !== l);
      for (const x of i.cards)
        x.dependsOn?.includes(l.id) && (x.dependsOn = x.dependsOn.filter((A) => A !== l.id), x.dependsOn.length || delete x.dependsOn);
      return lo(i, (x) => x.cardId === l.id), I(re(Pd(i, l.id), n, l.laneId), "Removed the " + k.card + " " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "move_card": {
      const l = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : $(t.lane), x = S(t.card, l?.id ?? null), A = b(t.lane, x.laneId);
      return t.index !== void 0 && i.rank?.lane === A.id ? se().rankMove(e, x, A, t.index, R, () => L(x, A, t.override === !0), I) : L(x, A, t.override === !0);
    }
    case "advance_card": {
      const l = S(t.card), x = i.lanes.find((O) => O.id === l.laneId), A = x.station.next.map((O) => i.lanes.find((E) => E.id === O)).filter((O) => !!O);
      if (!A.length) throw new G(R(l.label) + " is at " + R(x.label) + ", and no path leads on from there.", "refused", x.id, l.id);
      if (A.length > 1)
        throw new G("From " + R(x.label) + " the path goes to " + A.map((O) => R(O.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + A[0].label + "”.", "refused", x.id, l.id);
      return L(l, A[0]);
    }
    case "set_lane_capacity": {
      const l = b(t.lane), x = i.behaviour && qe().setLimit(i, l.id, t.capacity, o);
      if (typeof x == "string") throw new G(x, "refused", l.id);
      if (x) return I(x, R(l.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: l.id });
      const A = d ? "token" : u ? "point" : "card";
      if (t.capacity === null)
        return delete l.capacity, I(re(i, n, l.id), d ? "Removed the limit at " + R(l.label) + "." : R(l.label) + " now holds any number of " + A + "s.", { laneId: l.id });
      const O = u ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new G((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", l.id);
      const E = u ? i.cards.reduce((D, K) => D + (K.laneId === l.id ? K.points ?? 1 : 0), 0) : C(l.id);
      if (E > t.capacity)
        throw new G(R(l.label) + " already holds " + E + " " + A + (E === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", l.id);
      return l.capacity = t.capacity, I(re(i, n, l.id), R(l.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
    }
    case "set_card_lanes": {
      const l = S(t.card);
      if (t.lanes === null)
        return delete l.allowedLaneIds, I(re(i, n, l.laneId, l.id), R(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
      const x = [...new Set(t.lanes.map((O) => b(O)))], A = i.lanes.find((O) => O.id === l.laneId);
      if (!x.includes(A)) throw new G(R(l.label) + " is in " + R(A.label) + " now. Include " + R(A.label) + ", or move the card first.", "refused", A.id, l.id);
      return l.allowedLaneIds = x.map((O) => O.id), I(re(i, n, l.laneId, l.id), R(l.label) + " can now go only in " + jt(x.map((O) => R(O.label))) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new G("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (Wi(i), I(re(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new G("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const l = b(t.for), x = b(t.against);
      if (l === x) throw new G("Weigh two different columns against each other.", "refused", l.id);
      return i.weigh?.for === l.id && i.weigh.against === x.id ? I(i, R(l.label) + " is already weighed against " + R(x.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: x.id }, I(re(i, n, l.id), "Weighing " + R(l.label) + " against " + R(x.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
    }
    case "set_card_points": {
      const l = S(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new G(J.notPoints, "not_on_this_board", l.laneId, l.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > qn) throw new G("A card weighs from 1 to " + qn + ".", "refused", l.laneId, l.id);
        const x = Ss(l) === t.points && l.points !== void 0;
        return l.points = t.points, I(re(i, n, l.laneId, l.id), R(l.label) + " now weighs " + t.points + ".", { laneId: l.laneId, cardId: l.id }, !x);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new G("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
      return l.points = t.points, I(re(i, n, l.laneId, l.id), R(l.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
    }
    case "set_card_dependencies": {
      const l = S(t.card), x = [...new Set(t.dependsOn.map((O) => S(O)))], A = { laneId: l.laneId, cardId: l.id };
      if (t.mode === "remove") {
        const O = x.filter((E) => l.dependsOn?.includes(E.id));
        if (!O.length) throw new G(R(l.label) + " does not depend on " + jt(x.map((E) => R(E.label))) + ".", "refused", l.laneId, l.id);
        return l.dependsOn = l.dependsOn.filter((E) => !O.some((D) => D.id === E)), l.dependsOn.length || delete l.dependsOn, I(re(i, n, l.laneId, l.id), R(l.label) + " no longer depends on " + jt(O.map((E) => R(E.label))) + ".", A);
      }
      if (!x.length) {
        if (t.mode === "add") throw new G("Name the features " + R(l.label) + " depends on.", "refused", l.laneId, l.id);
        return delete l.dependsOn, I(re(i, n, l.laneId, l.id), R(l.label) + " no longer depends on anything.", A);
      }
      if (x.includes(l)) throw new G("A feature can’t depend on itself.", "refused", l.laneId, l.id);
      return l.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? l.dependsOn ?? [] : [], ...x.map((O) => O.id)])], I(re(i, n, l.laneId, l.id), R(l.label) + " now depends on " + jt(x.map((O) => R(O.label))) + ".", A);
    }
    case "set_outcome": {
      const l = S(t.card), x = b(t.lane), A = i.signals ?? (i.signals = []), O = t.label, E = O === void 0 ? A.filter((_) => _.cardId === l.id && _.laneId === x.id) : A.filter((_) => _.cardId === l.id && _.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && E.length > 1) throw new G("Two outcomes on this card have that name.", "refused", x.id, l.id);
      if (!E.length && A.length >= 24) throw new G("A workshop can have up to 24 outcomes. Remove one first.", "refused", x.id, l.id);
      let D = 1;
      for (; A.some((_) => _.id === "signal-" + D); ) D++;
      const P = { label: O ?? E[0]?.label ?? (l.label + " in " + x.label).slice(0, 80).trim(), cardId: l.id, laneId: x.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return E.length ? Object.assign(E[0], P) : A.push({ id: "signal-" + D, ...P }), I(re(i, n, x.id, l.id), "When " + R(l.label) + " is in " + R(x.label) + " the workshop says " + R(t.whenPresent) + ". Otherwise it says " + R(t.whenAbsent) + ".", { laneId: x.id, cardId: l.id });
    }
    case "remove_outcome": {
      const l = S(t.card), x = (i.signals ?? []).filter((A) => A.cardId === l.id);
      if (t.outcome === void 0) {
        if (!x.length) throw new G(R(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
        lo(i, (A) => A.cardId === l.id);
      } else {
        const A = w(x, wr(x, "outcomes?", "outcome"), t.outcome, "outcome", l.laneId);
        lo(i, (O) => O.id === A.id);
      }
      return I(re(i, n, l.laneId, l.id), "Removed the outcome from " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_presentation_order": {
      const l = t.lanes.map((x) => b(x));
      if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new G("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = l.map((x) => x.id), I(re(i, n), N(l));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new G("Say before or after, not both.", "invalid_edit");
      const l = b(t.lane), x = t.before ?? t.after, A = x === void 0 ? void 0 : b(x);
      if (A && A.id === l.id) throw new G("Choose two different scenes.", "refused", l.id);
      const O = Yr(i).filter((E) => E.id !== l.id);
      return O.splice(A ? O.findIndex((E) => E.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = O.map((E) => E.id), I(re(i, n, l.id), N(O), { laneId: l.id });
    }
    case "add_station": {
      const l = b(t.from);
      let x;
      try {
        x = fs(i, l.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new G(O.message, "refused", l.id);
      }
      const A = x.lanes[x.lanes.length - 1];
      return I(x, "Added a path from " + R(l.label) + " to " + R(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const l = b(t.before), x = t.from === void 0 ? void 0 : b(t.from), A = x ? [x] : i.lanes.filter((D) => D.station.next.includes(l.id));
      if (x && !x.station.next.includes(l.id))
        throw new G("There is no path from " + R(x.label) + " to " + R(l.label) + ". Try “Add " + t.label + " after " + x.label + "”.", "refused", x.id);
      if (!A.length) throw new G("Nothing leads to " + R(l.label) + " yet. Try “Add " + t.label + " after " + l.label + "”.", "refused", l.id);
      let O;
      try {
        O = fs(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (D) {
        throw new G(D.message, "refused", l.id);
      }
      const E = O.lanes[O.lanes.length - 1];
      for (const D of O.lanes)
        A.some((K) => K.id === D.id) && (D.station.next = [...new Set(D.station.next.map((K) => K === l.id ? E.id : K))]);
      return E.station.next = [l.id], I(re(O, n, E.id), "Added " + R(E.label) + " before " + R(l.label) + ".", { laneId: E.id });
    }
    case "connect_stations": {
      const l = b(t.from), x = b(t.to);
      if (l.id === x.id) throw new G("Connect two different steps.", "refused", l.id);
      return l.station.next.includes(x.id) ? I(i, R(l.label) + " already leads to " + R(x.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(x.id), I(re(i, n, l.id), "Connected " + R(l.label) + " to " + R(x.label) + ".", { laneId: l.id }));
    }
    case "disconnect_stations": {
      const l = b(t.from), x = b(t.to);
      if (!l.station.next.includes(x.id)) throw new G("There is no path between " + R(l.label) + " and " + R(x.label) + ".", "refused", l.id);
      return l.station.next = l.station.next.filter((A) => A !== x.id), I(re(i, n, l.id), "Removed the path from " + R(l.label) + " to " + R(x.label) + ".", { laneId: l.id });
    }
    case "set_station_outcome": {
      const l = b(t.station);
      return l.station.outcome = t.outcome, I(re(i, n, l.id), "Changed what happens at " + R(l.label) + ".", { laneId: l.id });
    }
    case "set_station_position": {
      const l = b(t.station);
      return Object.assign(l.station, { column: t.column, row: t.row }), I(re(i, n, l.id), "Moved " + R(l.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: l.id });
    }
    case "set_station_image": {
      const l = b(t.station);
      return t.image === null ? (delete l.station.image, I(re(i, n, l.id), "Removed the image at " + R(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: t.image.src, alt: t.image.alt }, I(re(i, n, l.id), "Updated the image at " + R(l.label) + ".", { laneId: l.id }));
    }
    case "set_station_image_alt": {
      const l = b(t.station);
      if (!l.station.image) throw new G("Add a station image before changing its description.", "refused", l.id);
      return l.station.image.alt = t.alt, I(re(i, n, l.id), "Updated the image description at " + R(l.label) + ".", { laneId: l.id });
    }
    case "connect_cards":
    case "connect_note": {
      const l = S(t.card);
      let x = l.id, A, O;
      if (t.kind === "connect_cards") {
        const _ = S(t.to, l.laneId);
        if (_.id === l.id) throw new G("A line joins two different cards.", "refused", l.laneId, l.id);
        A = _.id, O = R(_.label);
      } else {
        const _ = t.note.trim();
        if (i.cards.some((Z) => Z.id === _) || i.lanes.some((Z) => Z.id === _))
          throw new G("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
        A = _, O = "the note " + _, t.direction === "from_note" && ([x, A] = [A, x]);
      }
      const E = Vs(i, x, A, t.label ? { label: t.label } : {}), D = _n(i, E);
      if (D) throw new G(D, "refused", l.laneId, l.id);
      const K = go(i, E), P = x === l.id;
      return I(
        K,
        P ? "Drew a line from " + R(l.label) + " to " + O + "." : "Drew a line from " + O + " to " + R(l.label) + ".",
        { laneId: l.laneId, cardId: l.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const l = S(t.card), x = t.kind === "disconnect_cards" ? S(t.to, l.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? R(i.cards.find((D) => D.id === x).label) : "the note " + x, O = (D) => D.parentId === l.id && D.childId === x || D.parentId === x && D.childId === l.id, E = i.lines ?? [];
      return E.some(O) ? (i.lines = E.filter((D) => !O(D)), I(re(i, n, l.laneId, l.id), "Took away the line between " + R(l.label) + " and " + A + ".", { laneId: l.laneId, cardId: l.id })) : I(e, R(l.label) + " and " + A + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
    }
  }
  throw new G("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(l, x, A = !1) {
    const O = { laneId: x.id, cardId: l.id };
    if (l.laneId === x.id)
      return I(e, R(l.label) + " is already " + (d ? "at " : "in ") + R(x.label) + ".", O, !1);
    const E = Mt(e, l.id, x.id);
    if (!E) {
      const D = lt(e, l.id, x.id) ?? "That move is not available.", K = Fn(e, l.id, x.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && K) return I(re(K, n, x.id, l.id), "Moved " + R(l.label) + " to " + R(x.label) + " anyway. " + D, O);
      const P = new G(D, "refused", x.id, l.id);
      throw K && (P.overridable = !0), P;
    }
    return I(re(E, n, x.id, l.id), "Moved " + R(l.label) + " to " + R(x.label) + ".", O);
  }
}
function zi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new G(r === "amount" ? J.notAmounts : J.notTasks, "not_on_this_board", n);
}
function lo(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function Xe(e, t, n = {}) {
  const r = (b) => ({ refused: { index: 0, kind: null, laneId: null, ...b } });
  let o;
  try {
    o = ce(e);
  } catch (b) {
    return r({ reason: "The workshop cannot be read: " + (b instanceof Error ? b.message : String(b)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], u = [], h = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [b, S] of t.entries()) {
    const $ = S?.kind, I = yr.find((E) => E.kind === $);
    if (!S || typeof S != "object" || !I)
      return r({
        index: b,
        kind: typeof $ == "string" ? $ : null,
        code: "invalid_edit",
        reason: "There is no edit called " + R(String($)) + ". The edits are " + jt(yr.map((E) => E.kind)) + "."
      });
    const C = sl(S, I);
    if (C) return r({ index: b, kind: I.kind, code: "invalid_edit", reason: C });
    const N = vo(o);
    if (!I.boards.includes(N))
      return r({ index: b, kind: I.kind, code: "not_on_this_board", reason: I.refusals[N] ?? "This workshop does not take " + I.kind + "." });
    const L = (S.kind === "move_card" || S.kind === "set_task" || S.kind === "nest_card" || S.kind === "place_tile") && S.override !== !0, l = (E, D) => {
      if (!L || E !== "refused") return { reason: D };
      const K = Xe(o, [{ ...S, override: !0 }], n);
      return "refused" in K ? { reason: D } : { reason: K.report.overrides?.[0]?.sentence ?? D, overridable: !0 };
    };
    let x;
    try {
      x = al(o, S, N, n.selection, h);
    } catch (E) {
      if (!(E instanceof G)) throw E;
      const D = E.overridable ? { reason: E.reason, overridable: !0 } : l(E.code, E.reason);
      return r({
        index: b,
        kind: I.kind,
        ...D,
        code: E.code,
        laneId: E.laneId,
        ...E.cardId && { cardId: E.cardId },
        ...E.candidates && { candidates: E.candidates },
        ...E.limits && { limits: E.limits }
      });
    }
    const A = o.behaviour && !nl(I.kind) && I.kind !== "set_appearance" ? qe().check(o, x.board) : null;
    if (A && "refused" in A)
      return r({ index: b, kind: I.kind, ...l("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const O = cl(o, x.board);
    if (O) return r({ index: b, kind: I.kind, reason: O, code: "not_on_this_board", laneId: x.laneId ?? null });
    if (S.override === !0)
      for (const E of x.board.cards)
        E.override && Ad(o, E) && u.push({ index: b, cardId: E.id, laneId: E.laneId, fromLaneId: E.override.from, sentence: E.override.sentence });
    o = x.board, d.push({
      index: b,
      kind: I.kind,
      said: x.said,
      changed: x.changed ?? !0,
      ...x.laneId && { laneId: x.laneId },
      ...x.cardId && { cardId: x.cardId }
    });
  }
  const k = new Map(i.cards.map((b) => [b.id, b.laneId])), w = o.cards.flatMap((b) => {
    const S = k.get(b.id);
    return S === void 0 || S === b.laneId ? [] : [{ cardId: b.id, fromLaneId: S, toLaneId: b.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: w, ...u.length && { overrides: u } } };
}
function ll(e, t) {
  const n = we(e);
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
    const i = Ye(n).fixed?.(e, t);
    if (i) return i;
    const d = e.lanes.find((u) => {
      const h = t.lanes.find((k) => k.id === u.id);
      return u.floor !== h.floor || u.cap !== h.cap || u.capacity !== h.capacity;
    });
    if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? J.launchLanes : n && Ye(n).fixed?.(e, t) || null;
}
const dl = {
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
function cl(e, t) {
  const n = ce(e), r = vo(n);
  let o;
  try {
    o = ce(t);
  } catch (h) {
    return xo(h instanceof Error ? h.message : String(h), r);
  }
  const i = vo(o), d = (h, k) => h.lanes.length === k.lanes.length && h.lanes.every((w) => k.lanes.some((b) => b.id === w.id)), u = (h, k) => h.lanes.every((w, b) => k.lanes[b]?.id === w.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(n, o) ? J.keepsCards : J.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(n, o)) return J.keepsOrder;
  if (we(n) && i === r && r !== "grid" && !(d(n, o) && u(n, o))) return gr[r];
  if (we(n) && i === r) {
    const h = ll(n, o);
    if (h) return h;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(n, o)) return J.releaseLanes;
    if (!u(n, o)) return J.releaseOrder;
    if (o.cards.some((h) => !n.cards.some((k) => k.id === h.id))) return J.releaseCards;
  }
  return r !== i ? "This board is a " + dl[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? qe().replacement(n, o) : null;
}
const ul = ["single", "multi", "truefalse", "order", "match", "sort"], fl = ["place", "estimate", "rank", "tree", "slot"], hc = ["connect", "quadrant", "spot", "band", "route"], pc = (e) => ul.includes(e), mc = (e) => fl.includes(e), wc = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], It = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), hl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, pe = (e) => {
  throw new Error(e);
}, kr = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : pe(t), nn = (e, t) => typeof e == "string" && hl.test(e) ? e : pe(t);
function ji(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? pe(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? pe("Use plain text without control characters.") : e.trim();
}
const br = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && pe(n + " does not take " + r + ".");
};
function pl(e, t, n) {
  const r = kr(e, "A knowledge check’s questions are an object.");
  br(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && pe("A knowledge check is for practice or graded.");
  const o = nn(r.tray, "Name the column answer chips start in.");
  t.includes(o) || pe("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > It.questions) && pe("A knowledge check has 1 to " + It.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = r.questions.map((h, k) => {
    const w = kr(h, "A question is an object.");
    br(w, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const b = nn(w.qid, "Question IDs are short alphanumeric slugs.");
    d.has(b) && pe("Each question has its own ID."), d.add(b);
    const S = ji(w.prompt, It.prompt, "Question " + (k + 1));
    (!Array.isArray(w.lanes) || w.lanes.length < 1 || w.lanes.length > It.columns) && pe("Question " + (k + 1) + " has 2 to " + It.columns + " columns to answer in.");
    const $ = w.lanes.map((C) => nn(C, "Name a question’s columns by their IDs."));
    new Set($).size !== $.length && pe("Question " + (k + 1) + " names each column once."), $.some((C) => !t.includes(C)) && pe("Question " + (k + 1) + " names a column that is not on the board."), $.includes(o) && pe("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: b, prompt: S, lanes: $, cards: [] };
    return w.labels !== void 0 && ((!Array.isArray(w.labels) || w.labels.length !== $.length) && pe("Question " + (k + 1) + " says what each of its columns says, one each."), I.labels = w.labels.map((C) => ji(C, It.label, "A choice"))), (!Array.isArray(w.cards) || w.cards.length < 1 || w.cards.length > It.sortCards) && pe("Question " + (k + 1) + " has 1 to " + It.sortCards + " answer chips."), I.cards = w.cards.map((C) => {
      const N = nn(C, "Name a question’s answer chips by their IDs.");
      return n.includes(N) || pe("Question " + (k + 1) + " names an answer chip that is not on the board."), i.has(N) && pe("Each answer chip answers one question."), i.add(N), N;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: u };
}
const gc = (e, t) => se().readAnswerQuestions(e, t), yc = (e, t, n) => se().readQuizKeyEntry(e, t, n);
function ml(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const kc = (e, t) => se().readQuizKey(e, t);
function wl(e, t) {
  const n = e.quiz ?? pe("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && pe("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = kr(o, "A placement is an object.");
    br(i, ["cardId", "laneId", "index"], "A placement");
    const d = nn(i.cardId, "A placement names a chip by its ID."), u = nn(i.laneId, "A placement names a column by its ID."), h = n.questions.find((w) => w.cards.includes(d)) ?? pe("That chip is not an answer on this board.");
    r.has(d) && pe("Place each chip once."), r.add(d), u !== n.tray && !h.lanes.includes(u) && pe("That chip answers question " + (n.questions.indexOf(h) + 1) + ": put it in one of its columns.");
    const k = i.index === void 0 ? 0 : i.index;
    return (typeof k != "number" || !Number.isInteger(k) || k < 0 || k > 24) && pe("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: u, index: k };
  });
}
function bc(e, t) {
  const n = wl(e, t), r = new Map(n.map((h) => [h.cardId, h])), o = e.cards.map((h) => r.has(h.id) ? { ...h, laneId: r.get(h.id).laneId } : { ...h }), i = (h, k) => r.has(h.id) ? r.get(h.id).index : 25 + k, d = o.map((h, k) => ({ card: h, i: k, r: i(h, k) })), u = e.lanes.flatMap((h) => d.filter((k) => k.card.laneId === h.id).sort((k, w) => k.r - w.r || k.i - w.i).map((k) => k.card));
  return { ...e, cards: u };
}
function vc(e, t) {
  const n = e.quiz ?? pe("This board is not a knowledge check."), r = n.questions.find((k) => k.qid === t) ?? pe("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((k) => o.has(k.id)).map((k) => {
    const w = r.lanes.indexOf(k.id);
    return w >= 0 && r.labels ? { ...k, label: r.labels[w] } : { ...k };
  }), d = new Set(r.cards), u = ml(e), h = e.behaviour && u ? { ...e.behaviour, rules: e.behaviour.rules.map((k) => k.id === u.id ? { ...k, questions: u.questions.filter((w) => w.qid === t) } : k) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((k) => d.has(k.id)).map((k) => ({ ...k })),
    quiz: { ...n, questions: [{ ...r }] },
    ...h && { behaviour: h }
  };
}
const xc = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Ic(e, t, n) {
  return se().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Ac(e) {
  return e.score + " of " + e.max;
}
const Io = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Sc(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? Io.right : Io.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
const Cc = (e) => se().answerRuleSentence(e), Oc = (e, t, n) => se().answerRuleCheck(e, t, n);
function gl(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function Lc(e, t, n) {
  return se().readResponseKeyEntry(e, t, n);
}
function Mc(e, t) {
  return se().readResponse(e, t);
}
function Tc(e, t, n) {
  return se().gradeResponse(e, t, n);
}
const yl = ["after-answer", "always", "host"], $c = ["counts", "distribution", "rank", "heat", "edges"];
function Ec(e) {
  if (!yl.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function bs(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return se().readDistribution(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: d, ...u } = n;
    return bs(u, t);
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
const Pc = (e) => se().tallyRuleSentence(e);
function kl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function vs(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function bl(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function vl(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((b) => b.kind === "write" && b.on).map((b) => b.card) ?? []), o = e.cards.filter((b) => b.laneId === t);
  if (r.size && o.length && o.every((b) => r.has(b.id))) return n ? "Your answer" : "";
  const i = kl(e);
  if (!i || t === e.quiz?.tray) return null;
  const d = e.tally?.viewer === "host";
  if (i.show === "host" && !d) return null;
  if (i.show === "after-answer" && !d && !vs(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: u, total: h } = bl(e), k = u[t] ?? 0, w = h ? Math.round(100 * k / h) : 0;
  return n ? w + " percent, " + k + " of " + h : w + "% · " + k;
}
const xl = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), vr = (e) => {
  const [t, n, r] = e.map(xl);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Il = (e, t) => {
  const [n, r] = [vr(e), vr(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function xs(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; vr(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Il(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const qi = Object.freeze({
  backgroundColor: tr.sticky.style.backgroundColor,
  textColor: tr.sticky.style.foregroundColor,
  borderColor: xs(tr.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Nc = "#fffdf6", Al = 48, qt = 44, Ct = 4, Ot = 40, Fr = 22, Is = 84, Bi = (e) => Math.min(qt, Math.max(Fr, Math.ceil(e * 1.45) + 14)), Hr = 98, Sl = 88, Cl = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function As(e, t, n, r = 228, o = Fr, i = !0) {
  if (!i) {
    const w = Math.min(r, n), b = t + Hr - Ct - o, S = { x: e + 8, y: t + 6, width: r, height: Math.max(Ot, b - Ct - (t + 6)) }, $ = { x: e + 8 + Math.round((r - w) / 2), y: b, width: w, height: o };
    return { label: S, counter: $, strip: { x: e + 8, y: S.y + Ot + Ct, width: r, height: qt } };
  }
  const d = { x: e + 8, y: t + 6, width: r - Al, height: Ot }, u = d.y + d.height + Ct, h = Math.min(Is, n), k = { x: e + 8 + r - qt - Ct - h, y: u + (qt - o) / 2, width: h, height: o };
  return { label: d, counter: k, strip: { x: e + 8, y: u, width: r, height: qt } };
}
function Ol(e, t, n, r = 228, o = Fr, i = Ot) {
  const d = Math.min(Is, n), u = Math.max(Ot, Math.min(i, Hr - 6 - Ct)), h = { x: e + 8, y: t + 6, width: r - d - Ct, height: u }, k = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((Ot - o) / 2)), width: d, height: o };
  return { label: h, counter: k, strip: { x: e + 8, y: h.y + Ot + Ct, width: r, height: qt } };
}
function Ll(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function ir(e, t, n, r) {
  for (let k = t; k > 11; k--) {
    const w = Math.max(1, Math.floor(n / (k * 0.55)));
    if (e.split(`
`).reduce((S, $) => S + Math.max(1, Math.ceil($.length / w)), 0) * k * 1.3 <= r) return { text: e, fontSize: k };
  }
  const o = Math.min(t, 11), d = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, d - 1)), h = u.lastIndexOf(" ");
  return { text: (h > d / 2 ? u.slice(0, h) : u).trimEnd() + "…", fontSize: o };
}
function Rc(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Ml(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((h) => h.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((h) => h.name === "caption-" + i) : void 0), u = d?.name.startsWith("lane-") ? e.find((h) => h.name === "caption-" + i && h.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...u && { caption: r(u) } };
  }) };
}
const qn = 5, Ss = (e) => e.points ?? 1;
function xr(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? Ss(r) : 0), 0);
}
function Tl(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (h) => ({ laneId: h, label: e.lanes.find((k) => k.id === h)?.label ?? h, weight: xr(e, h) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: u };
}
function $l(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= qn ? { label: n[1].trim(), weight: r } : { label: t };
}
const _c = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function Wc(e) {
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
function El(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function zc(e, t) {
  return El(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const Cs = ["firstPrint", "secondPrint", "thirdPrint"], Os = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function jc(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...Os, route: t.route };
  for (const r of Cs) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function qc(e = new URLSearchParams()) {
  const t = { ...Os };
  for (const r of Cs) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function Bc(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const Dc = ["answer", "arrive", "all-placed", "host"], Pl = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), Fc = (e) => se().readRevealBody(e), Hc = (e, t) => se().readWriteBody(e, t), Gc = (e) => se().revealRuleSentence(e), Kc = (e, t) => se().writeRuleSentence(e, t);
function Di(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function co(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function Fi(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, Pl.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function Nl(e) {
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
function sr(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function $n(e) {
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
function En() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const on = {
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
}, zl = "var(--slatebox-board-font, system-ui, sans-serif)", Ir = "http://www.w3.org/2000/svg", Hi = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function pt(e, t, n) {
  const r = document.createElementNS(Ir, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Hi(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Hi(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function ar(e, t, n) {
  n && (t.setAttribute("data-board-anim", n.kind), el() && se().animateOnce(e, t, n));
}
function rn(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const u = [];
  for (const h of t)
    if (h.t === "line") {
      const k = pt("line", {
        x1: h.x1,
        y1: h.y1,
        x2: h.x2,
        y2: h.y2,
        "stroke-width": h.width ?? 1,
        ...h.dash ? { "stroke-dasharray": h.dash } : {},
        ...h.role ? { "data-board-layer": h.role } : {}
      }, { stroke: h.color });
      e.appendChild(k), ar(e, k, h.anim);
    } else if (h.t === "rect") {
      const k = pt("rect", {
        x: h.x,
        y: h.y,
        width: Math.max(0, h.w),
        height: Math.max(0, h.h),
        rx: h.rx ?? 0,
        ...h.opacity !== void 0 ? { opacity: h.opacity } : {},
        ...h.role ? { "data-board-layer": h.role } : {}
      }, { fill: h.color });
      e.appendChild(k), ar(e, k, h.anim);
    } else if (h.t === "text") {
      const k = pt("text", {
        x: h.x,
        y: h.y,
        "font-size": h.size ?? 13,
        "text-anchor": h.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...h.bold ? { "font-weight": 600 } : {},
        ...h.role ? { "data-board-layer": h.role } : {},
        ...h.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: h.color, ...h.halo ? { stroke: h.halo } : {} });
      k.style.setProperty("font-family", h.font ?? zl), h.lines && h.lines.length > 1 ? h.lines.forEach((w, b) => {
        const S = pt("tspan", { x: h.x, dy: b ? h.lineHeight ?? Math.round((h.size ?? 13) * 1.25) : 0 });
        S.textContent = b < h.lines.length - 1 ? w + " " : w, k.appendChild(S);
      }) : k.textContent = h.text, e.appendChild(k);
    } else {
      if (h.unlink && n) {
        const { cardId: w, waitsOn: b, label: S } = h.unlink, $ = b + ">" + w, I = r?.armed === $, C = pt("path", {
          d: h.d,
          fill: "none",
          "stroke-width": h.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": $,
          "aria-label": I ? S + ". " + (h.unlink.armed ?? "Tap again to remove it") + "." : S,
          role: "button",
          tabindex: 0,
          ...I ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: I ? on.refuse : "transparent" });
        let N = !1;
        C.addEventListener("pointerdown", (L) => {
          L.stopPropagation(), N = L.pointerType === "touch" || L.pointerType === "pen";
        }), C.addEventListener("click", (L) => {
          if (L.stopPropagation(), N && r && r.armed !== $) {
            r.arm($);
            return;
          }
          r?.arm(null), n(w, b);
        }), C.addEventListener("keydown", (L) => {
          L.key !== "Enter" && L.key !== " " || (L.preventDefault(), L.stopPropagation(), n(w, b));
        }), C.addEventListener("focus", () => {
          C.style.setProperty("stroke", on.accept), C.setAttribute("opacity", "0.35");
        }), C.addEventListener("blur", () => {
          I || (C.style.setProperty("stroke", "transparent"), C.removeAttribute("opacity"));
        }), e.appendChild(C), u.push(C);
      } else if (h.pick && o) {
        const { key: w, label: b } = h.pick, S = pt("path", {
          d: h.d,
          fill: "none",
          "stroke-width": h.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": w,
          "data-board-pick": "",
          "aria-label": b,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        S.addEventListener("pointerdown", ($) => $.stopPropagation()), S.addEventListener("click", ($) => {
          $.stopPropagation(), o(w);
        }), S.addEventListener("keydown", ($) => {
          $.key !== "Enter" && $.key !== " " || ($.preventDefault(), $.stopPropagation(), o(w));
        }), S.addEventListener("focus", () => {
          S.style.setProperty("stroke", on.accept), S.setAttribute("opacity", "0.35");
        }), S.addEventListener("blur", () => {
          S.style.setProperty("stroke", "transparent"), S.removeAttribute("opacity");
        }), e.appendChild(S), u.push(S);
      }
      const k = pt(
        "path",
        {
          d: h.d,
          fill: "none",
          "stroke-width": h.width ?? 1.5,
          "pointer-events": "none",
          ...h.dash ? { "stroke-dasharray": h.dash } : {},
          ...h.role ? { "data-board-layer": h.role } : {},
          ...h.strokeOpacity !== void 0 ? { "stroke-opacity": h.strokeOpacity } : {},
          ...h.fill ? { "stroke-linecap": "round", "stroke-linejoin": "round" } : {}
        },
        { stroke: h.color === "none" ? "transparent" : h.color, ...h.fill && h.fill !== "none" ? { fill: h.fill } : {} }
      );
      if (e.appendChild(k), ar(e, k, h.anim), h.arrow) {
        const { x: w, y: b, angle: S } = h.arrow;
        e.appendChild(pt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${w} ${b}) rotate(${S})`, "pointer-events": "none" }, { fill: h.color }));
      }
      if (h.unlink && r?.armed === h.unlink.waitsOn + ">" + h.unlink.cardId && h.arrow) {
        const w = h.arrow.note ?? { x: h.arrow.x - 6, y: h.arrow.y - 14 }, b = pt("text", {
          x: w.x,
          y: w.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: on.refuse });
        b.textContent = h.unlink.armed ?? "Tap again to remove this link", e.appendChild(b);
      }
    }
  d && u.find((h) => h.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Gi(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function jl(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(Ir, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(Ir, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && Gi(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let h = null, k;
  const w = {
    armed: null,
    arm(S) {
      clearTimeout(k), w.armed = S, S && (k = setTimeout(() => w.arm(null), 5e3), h?.[2].announce?.(h[2].boardFocused && h[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), h && b.draw(...h);
    }
  }, b = {
    draw(S, $, I) {
      if (d || !r) return;
      h = [S, $, I];
      const { origin: C } = I, N = t($ ?? S, I, S), L = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${C.x} ${C.y})`), A.toggleAttribute("data-workshop-focused", !!I.boardFocused);
      rn(o, N.filter((A) => !L(A)), I.onUnlink, w, I.onPick), rn(i, N.filter(L));
      const l = I.above && I.above.parentNode === r ? I.above : null, x = l ? l.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, x === o ? o.nextSibling : x), i.firstChild && (i.parentNode !== r || Gi(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, u?.disconnect(), clearTimeout(k), o.remove(), i.remove();
    }
  };
  return b;
}
const ql = "http://www.w3.org/2000/svg";
function Bl(e) {
  if (!e) return { open: "#1f7a5c", refuse: "#c2410c", dim: "#6b6a64", halo: "#ffffff" };
  const t = Lo(e), n = (r, ...o) => o.find((i) => /^#[0-9a-f]{6}$/i.test(i) && zn(i, t.column) >= r) ?? jn(t.column, "#111111", "#ffffff");
  return { open: n(3, e.accent, "#6fd0a4", "#1f7a5c"), refuse: n(4.5, "#ff9a62", "#b93c0b"), dim: Te(t.column, n(3, e.ink, e.paper), 0.35), halo: t.column };
}
function rt(e, t) {
  const n = document.createElementNS(ql, e);
  for (const [r, o] of Object.entries(t)) n.setAttribute(r, String(o));
  return n;
}
const Ki = (e, t, n, r, o) => {
  const i = Math.max(0, Math.min(o, n / 2, r / 2));
  return `M ${e + i} ${t} H ${e + n - i} Q ${e + n} ${t} ${e + n} ${t + i} V ${t + r - i} Q ${e + n} ${t + r} ${e + n - i} ${t + r} H ${e + i} Q ${e} ${t + r} ${e} ${t + r - i} V ${t + i} Q ${e} ${t} ${e + i} ${t} Z`;
};
function Dl(e, t, n) {
  const r = [], o = e.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  let i = "", d = 0;
  for (const u of o) {
    if (/[A-Za-z]/.test(u)) {
      i = u, d = 0, r.push(u);
      continue;
    }
    const h = Number(u), k = i === "H" ? t : i === "V" ? n : d % 2 === 0 ? t : n;
    r.push(String(Math.round((h + k) * 100) / 100)), d++;
  }
  return r.join(" ");
}
function Fl(e) {
  const t = e?.canvas?.node, n = rt("g", { "data-drop-cues": "", "pointer-events": "none", "data-export-never": "" }), r = rt("g", { "data-drop-cues-top": "", "pointer-events": "none", "data-export-never": "" });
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
      const u = Bl(d.palette);
      for (const w of [n, r]) w.setAttribute("transform", `translate(${d.origin.x} ${d.origin.y})`);
      for (const w of d.targets) {
        const b = d.over === w.name, S = w.ring ? 5 : 0, $ = { x: w.x - S, y: w.y - S, w: w.width + S * 2, h: w.height + S * 2 }, I = rt("path", {
          d: Ki($.x, $.y, $.w, $.h, w.ring ? 12 : 10),
          "data-cue-target": w.name,
          "data-cue": w.open ? b ? "over" : "open" : "refused",
          ...w.reason && { "data-cue-reason": w.reason },
          fill: w.ring ? "none" : w.open ? u.open : u.dim,
          "fill-opacity": w.open ? b ? 0.16 : 0.07 : 0.28,
          stroke: w.open ? u.open : u.refuse,
          "stroke-width": w.open ? b ? 3 : 2 : 1.5,
          "stroke-opacity": w.open ? b ? 0.95 : 0.7 : 0.6,
          ...!w.open && { "stroke-dasharray": "6 5" }
        });
        if (n.appendChild(I), w.line && w.open && n.appendChild(rt("line", {
          x1: w.line.x1,
          y1: w.line.y,
          x2: w.line.x2,
          y2: w.line.y,
          stroke: u.open,
          "stroke-width": b ? 14 : 10,
          "stroke-opacity": b ? 0.35 : 0.22,
          "stroke-linecap": "round",
          "data-cue-line": w.name
        })), !w.open) {
          const C = $.x + $.w - 12, N = $.y + 12, L = rt("g", { "data-cue-mark": w.name });
          L.appendChild(rt("circle", { cx: C, cy: N, r: 7, fill: u.halo, stroke: u.refuse, "stroke-width": 1.75 })), L.appendChild(rt("line", { x1: C - 4.5, y1: N + 4.5, x2: C + 4.5, y2: N - 4.5, stroke: u.refuse, "stroke-width": 1.75, "stroke-linecap": "round" })), r.appendChild(L);
        }
        !w.open && b && w.reason && k(w.reason, $.x + $.w / 2, $.y - 8);
      }
      if (d.refusal && k(d.refusal.text, d.refusal.x, d.refusal.y), d.ghost) {
        const w = d.ghost;
        if (n.appendChild(rt("path", {
          d: w.path ? Dl(w.path, w.x, w.y) : Ki(w.x, w.y, w.width, w.height, 10),
          fill: u.open,
          "fill-opacity": 0.12,
          stroke: u.open,
          "stroke-width": 2,
          "stroke-dasharray": "7 5",
          "data-cue-ghost": ""
        })), w.text) {
          const b = rt("text", {
            x: w.x + w.width / 2,
            y: w.y - 8,
            "text-anchor": "middle",
            "font-size": 18,
            "font-weight": 600,
            fill: u.open,
            stroke: u.halo,
            "stroke-width": 4,
            "paint-order": "stroke",
            "stroke-linejoin": "round",
            "font-family": "var(--slatebox-board-font, system-ui, sans-serif)",
            "data-cue-ghost-text": ""
          });
          b.textContent = w.text, r.appendChild(b);
        }
      }
      const h = d.above && d.above.parentNode === t ? d.above : null;
      n.firstChild && t.insertBefore(n, h ? h.nextSibling : t.firstChild), r.firstChild && t.appendChild(r);
      function k(w, b, S) {
        const $ = rt("text", {
          x: b,
          y: S,
          "text-anchor": "middle",
          "font-size": 16,
          "font-weight": 600,
          fill: u.refuse,
          stroke: u.halo,
          "stroke-width": 4,
          "paint-order": "stroke",
          "stroke-linejoin": "round",
          "font-family": "var(--slatebox-board-font, system-ui, sans-serif)",
          "data-cue-said": ""
        });
        $.textContent = w, r.appendChild($);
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
}, uo = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, Hl = (e) => e.replace(/\.$/, ""), Gl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Gr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return Kl(e);
  const t = [], n = Tl(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, u = (h) => t.push(d ? { ...h, warn: d } : h);
    if (i.kind === "bin" && i.lane) u({ icon: "bin", text: uo(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) u({ icon: "gate", text: uo(e, i.into) + " needs " + (i.needs ?? []).map((h) => Gl[h] ?? h).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((h, k) => [r[k], h]) });
      else {
        const h = i.from, k = i.to.filter((w) => Math.abs(r.indexOf(w) - r.indexOf(h)) === 1).map((w) => [h, w]);
        u({ icon: "oneway", text: uo(e, h) + " → " + i.to.map((w) => uo(e, w)).join(" or ") + " only", seams: k });
      }
  }
  return t;
}
function Kl(e) {
  if (!Qa()) return [];
  let t;
  try {
    t = qe().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = Hl(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: d, text: Ul(o), ...i && { warn: i } });
  }
  return n;
}
function Ul(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const Lt = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function Ls(e, t, n, r, o = 12) {
  const i = o / 12, d = (h) => h.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (k, w, b) => `A${+w * i} ${+b * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (k, w, b) => `${+(t + +w * i).toFixed(1)},${+(n + +b * i).toFixed(1)}`), u = (h, k = 1.6) => ({ t: "path", d: d(h), color: r, width: k * i });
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
const Kr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function sn(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + Lt(e.text, 13 * t, n) + 10 * t);
}
function Pn(e, t, n, r, o = {}) {
  const i = 24 * r, d = 10 * r, u = n.icon ? 17 * r : 0, h = o.width ?? sn(n, r, o.bold), k = o.ink ?? be.chipInk, w = [{
    t: "path",
    d: Kr(e, t, h, i, i / 2),
    color: n.warn ? be.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? be.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && w.push(...Ls(n.icon, e + d, t + 6 * r, k, 12 * r));
  const b = o.width !== void 0 && !n.icon;
  return w.push({
    t: "text",
    x: b ? e + h / 2 : e + d + u,
    y: t + 16.5 * r,
    text: n.text,
    color: k,
    size: 13 * r,
    role: o.role ?? "legend",
    ...b && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), w;
}
const Yl = (e, t) => Math.round(24 * t + Lt(e.toUpperCase(), 13 * t, !0) * 1.22);
function Ui(e, t, n, r, o = Ms) {
  return [
    { t: "path", d: Kr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...Ls(e, t - 6, n - 6, o.badgeInk)
  ];
}
const Ms = {
  title: be.title,
  chip: be.chip,
  chipInk: be.chipInk,
  kicker: be.focus,
  kickerInk: be.focusInk,
  badge: be.badge,
  badgeInk: be.badgeInk,
  badgeLine: be.badgeLine
};
function Ar(e) {
  const t = e.appearance?.palette;
  if (!t) return Ms;
  const n = Lo(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Yi = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function Ql(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), d = [];
  let u = "";
  for (const w of i) {
    const b = u ? u + " " + w : w;
    u && Lt(b, t, o) > n ? (d.push(u), u = w) : u = b;
  }
  if (u && d.push(u), d.length <= r) return d;
  const h = d.slice(0, r);
  let k = h[r - 1];
  for (; k.length > 1 && Lt(k + "…", t, o) > n; ) k = k.replace(/\s*\S+$/, "") || k.slice(0, -1);
  return h[r - 1] = k.replace(/[\s,.;:–-]+$/, "") + "…", h;
}
const Jl = "Preview · not added yet", Sr = 24, Bn = 6, Zl = 2.5, Cr = (e) => Math.round(Math.min(Bn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, mo = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Ts(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Bn, Math.max(1, n.scale ?? 1)), d = i > Zl || n.lesson ? [] : Gr(e), u = n.lesson ? Sr : 18, h = u * i, k = (n.lesson ? Sr + 12 : 30) * i, w = (Y, Le) => {
    const oe = (n.narrow && Le <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (Lt(Y, u * Le, !0) <= oe) return Y;
    const le = Math.max(3, Math.floor(oe / (u * Le * 0.58)) - 1);
    return Y.slice(0, le).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, b = e.callout, S = !b || !!b.text, $ = Math.min(i, 1.6), I = 26 * $, C = Math.round(I * 1.24), N = 1.15 * $, L = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, l = b ? Ql(b.text ?? e.title, I, L, 4) : [], x = w(e.title, i), A = t.width, O = [], E = [S ? 2 + Lt(w(e.title, 1), u, !0) + 14 : 2];
  n.narrow && d.length && (E[0] = 1 / 0, E.push(2));
  for (const Y of d) {
    const Le = sn(Y, 1);
    let oe = E.findIndex((le) => le + Le <= A);
    oe < 0 && (E.push(2), oe = E.length - 1), O.push({ x: E[oe], row: oe, item: Y, width: Le }), E[oe] += Le + 6;
  }
  const D = r + t.width, K = O.flatMap((Y) => {
    const Le = r + Math.round(Y.x * i);
    let oe = Y.item, le = sn(oe, i);
    if (Le + le > D) {
      let fe = oe.text;
      const dt = (Me) => Le + sn({ ...oe, text: Me + "…" }, i) <= D;
      for (; fe.length > 1 && !dt(fe); ) fe = fe.replace(/\s*\S+$/, "") === fe ? fe.slice(0, -1) : fe.replace(/\s*\S+$/, "") || fe.slice(0, -1);
      if (!dt(fe)) return [];
      oe = { ...oe, text: fe.replace(/[\s,.;:–-]+$/, "") + "…" }, le = sn(oe, i);
    }
    return [{ x: Le, row: Y.row, item: oe, width: le }];
  }), P = !S && !O.length ? 0 : Math.max(1, ...O.map((Y) => Y.row + 1)), _ = o - 14 * i - P * k, Z = 24 * N, te = b ? _ - (P ? 6 * i : 0) - l.length * C - 10 * $ - Z : _, U = b ? Yl(b.kicker, N) : 0, z = b ? r + 2 + Math.max(U, ...l.map((Y) => Lt(Y, I, !0))) : r, F = !!(n.focused || n.draft), Re = n.narrow ? 8 : 16, $e = F ? { x: r - Re, y: te - 18 * i, width: t.width + 2 * Re, height: o + t.height + Re - (te - 18 * i) } : null, _e = Math.max(i, n.tagScale ?? i), Ee = $e ? $e.y - 12 * _e : te, H = Math.max(S ? r + 2 + Lt(x, h, !0) : r, z);
  return {
    k: i,
    tagK: _e,
    legend: d,
    placed: K,
    rows: P,
    title: x,
    titleShown: S,
    titleY: _,
    titleSize: h,
    titleRight: H,
    rowH: k,
    frame: $e,
    top: Ee,
    callout: b ? { kicker: b.kicker, y: te, kickerK: N, kickerH: Z, kickerWidth: U, prompt: l, promptSize: I, promptLead: C, promptScale: $ } : null
  };
}
function Or(e, t, n = {}) {
  const r = Ts(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((w) => w.x + w.width)), d = o ? o.x : 0, u = r.top, h = Math.max(o ? o.x + o.width : t.width, i), k = o ? o.y + o.height : t.height;
  return { x: d, y: u, width: h - d, height: k - u };
}
function Qi(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleShown: u, titleY: h, titleSize: k, rowH: w, frame: b, callout: S } = Ts(e, t, n), $ = !!n.lesson, I = t.x ?? 0, C = Ar(e), N = [];
  if (b) {
    const L = Kr(b.x, b.y, b.width, b.height, 18);
    n.focused && N.push({ t: "path", d: L, color: be.focus, width: 12, strokeOpacity: 0.1, fill: be.focusTint, role: "focus-glow" }), N.push({
      t: "path",
      d: L,
      color: n.focused ? be.focus : be.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (S) {
    N.push(...Pn(I + 2, S.y, { text: S.kicker.toUpperCase() }, S.kickerK, { fill: C.kicker, ink: C.kickerInk, bold: !0, role: "board-callout-kicker", width: S.kickerWidth }));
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
      font: Yi
    });
  }
  u && N.push({
    t: "text",
    x: I + 2,
    y: h + ($ ? Sr + 3 : 19) * r,
    text: d,
    color: C.title,
    size: k,
    bold: !0,
    role: "board-title",
    ...$ && { font: Yi }
  });
  for (const L of i) N.push(...Pn(L.x, h + L.row * w + 2 * r, L.item, r, { fill: C.chip, ink: C.chipInk }));
  if (b) {
    const L = b.y - 12 * o;
    if (n.focused) {
      const l = { text: "Editing" };
      N.push(...Pn(b.x + 18, L, l, o, { fill: be.focus, ink: be.focusInk, bold: !0, role: "focus-tag" })), N.push(...Pn(
        b.x + 18 + sn(l, o, !0) + 6 * o,
        L,
        { text: "Done" },
        o,
        { fill: be.halo, ink: be.focus, line: be.focus, bold: !0, role: "focus-done" }
      ));
    } else
      N.push(...Pn(b.x + 18, L, { text: Jl }, o, { fill: be.previewFill, ink: be.previewInk, bold: !0, role: "draft-tag" }));
  }
  return N;
}
function Ji(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((d) => d.laneId === i);
  for (const i of Gr(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: u, strip: h } = As(d.x, d.y, 0);
      r.push(...Ui(i.icon, u.x + qt / 2, h.y + h.height / 2, "badge-" + i.lane, Ar(e)));
    }
    for (const [u, h] of i.seams ?? []) {
      const k = o(u), w = o(h);
      !k || !w || k.row !== w.row || r.push(...Ui(i.icon, (k.x + k.width + w.x) / 2, k.y + Hr + Sl / 2, "seam-" + u + ">" + h, Ar(e)));
    }
  }
  return r;
}
function Xl(e) {
  const t = Gr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const Uc = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Zi = "http://www.w3.org/2000/svg";
function Xi(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function Vl(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Zi, "g") : null, r = typeof document < "u" ? document.createElementNS(Zi, "g") : null;
  for (const w of [n, r])
    w?.setAttribute("data-board-chrome", ""), w?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (w) => ({ layout: w.layout, focused: w.focused, draft: w.draft, scale: w.scale, tagScale: w.tagScale, narrow: w.narrow, places: w.places, room: w.room, ...w.lesson && { lesson: !0 } }), u = (w, b) => {
    const S = Or(w.board, w.size, b);
    return { x: w.origin.x + S.x, y: w.origin.y + S.y, width: S.width, height: S.height };
  }, h = (w) => ({ ...d(w), focused: !1, draft: !1, scale: 1, tagScale: 1 }), k = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(w) {
      if (!i) return null;
      const b = Math.min(i.maxScale ?? Bn, Cr(w));
      return u(i, { ...d(i), scale: b, tagScale: i.maxScale === 1 ? 1 : mo(w, !!(i.narrow && !i.draft), b) });
    },
    plainBox() {
      return i ? u(i, h(i)) : null;
    },
    paintPlain(w, b) {
      if (!i) return;
      const S = h(i);
      w.removeAttribute("data-workshop-focused"), rn(w, Qi(i.board, { width: i.size.width, height: i.size.height }, S)), b && (b.removeAttribute("data-workshop-focused"), rn(b, Ji(i.board, S)));
    }
  };
  return Xi(e).add(k), {
    draw(w) {
      if (o || !t || !n || !r) return;
      i = w;
      const b = d(w);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${w.origin.x} ${w.origin.y})`), I.toggleAttribute("data-workshop-focused", !!w.focused), I.toggleAttribute("data-workshop-draft", !!w.draft), I.setAttribute("data-board-scope", w.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", Xl(w.board)), rn(n, Qi(w.board, { width: w.size.width, height: w.size.height }, b)), rn(r, Ji(w.board, b));
      const S = n.querySelector('[data-board-layer="focus-done-box"]');
      if (S && w.onDone) {
        const I = w.onDone;
        S.setAttribute("role", "button"), S.setAttribute("tabindex", "0"), S.setAttribute("aria-label", "Done changing " + w.board.title), S.setAttribute("pointer-events", "all"), S.setAttribute("cursor", "pointer"), S.addEventListener("pointerdown", (C) => C.stopPropagation()), S.addEventListener("click", (C) => {
          C.stopPropagation(), I();
        }), S.addEventListener("keydown", (C) => {
          const N = C.key;
          N !== "Enter" && N !== " " || (C.preventDefault(), C.stopPropagation(), I());
        });
      }
      const $ = w.under && w.under.parentNode === t ? w.under : null;
      $ ? n.nextSibling !== $ && t.insertBefore(n, $) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const w = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], b = w.length ? w : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let S = !1;
      for (const $ of b)
        typeof $.animate == "function" && ($.style.setProperty("transform-box", "fill-box"), $.style.setProperty("transform-origin", "left center"), $.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), S = !0);
      return S;
    },
    destroy() {
      o = !0, Xi(e).delete(k), n?.remove(), r?.remove();
    }
  };
}
const Lr = "handle-_link-", Mr = "handle-_route-", Dn = 40, $s = 44;
function lr(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(Dn, Math.ceil($s / t)));
}
function Es(e) {
  if (e.startsWith(Lr)) return { kind: "link", from: e.slice(Lr.length) };
  if (e.startsWith(Mr)) {
    const [t, n] = e.slice(Mr.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const Ps = (e) => !!e.lanes[0]?.station, Tt = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Ur(e) {
  const { places: t } = at(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function Vi(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, h = d ? e.height / 2 / Math.abs(d) : 1 / 0, k = Math.min(u, h), w = Math.hypot(i, d) || 1;
  return { x: r + i * k + i / w * n, y: o + d * k + d / w * n };
}
function Ns(e) {
  if (!Ps(e)) return [];
  const t = Ur(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = t.get(i);
        if (!d) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, h = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, k = Vi(o, h, -8), w = Vi(d, u, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: k.x, y1: k.y, x2: w.x, y2: w.y });
      }
  }
  return n;
}
function ed(e, t) {
  for (const [n, r] of Ur(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function Rs(e, t, n = Dn) {
  if (!Ps(e)) return [];
  const r = Ur(e), o = n / Dn, i = (u, h, k, w, b) => ({ options: {
    id: u,
    name: w,
    text: b ? "+" : "",
    xPos: t.x + h - n / 2,
    yPos: t.y + k - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: mt(n, n, n / 2),
    backgroundColor: b ? "#2f5fd0" : "#fffef8",
    foregroundColor: b ? "#ffffff" : "#2f5fd0",
    borderColor: b ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const u of e.lanes) {
    const h = r.get(u.id);
    h && d.push(i(Lr + u.id, h.x + h.width, h.y + h.height, "Draw a path from " + u.label, !0));
  }
  for (const u of Ns(e))
    d.push(i(Mr + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + Tt(e, u.from) + " to " + Tt(e, u.to), !1));
  return d;
}
function td(e, t) {
  const n = Es(t);
  return n ? n.kind === "link" ? `Draw a path from ${Tt(e, n.from)}: drag it onto another step.` : `End of the path from ${Tt(e, n.from)} to ${Tt(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function nd(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((d) => d.id === t.from);
  if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Tt(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((d) => d !== t.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, n] } } : d);
  return { next: { ...e, lanes: i } };
}
function od(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
    for (const u of i) d.includes(u) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
    for (const u of d) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
  }
  return [...n, ...r];
}
function rd(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? Dn, i = Math.max(24, o * $s / Dn);
  for (const d of Ns(e)) {
    const u = Tt(e, d.from) + " to " + Tt(e, d.to), h = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, k = !r && t.picked === d.key;
    n.push(r ? { t: "path", d: h, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d: h, color: k ? on.accept : "transparent", width: k ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + u + (k ? ", selected" : "") } });
  }
  if (t.clamp) {
    const d = Rs(e, { x: 0, y: 0 }, o).find((k) => k.options.id === t.clamp.name)?.options, u = d ? d.xPos + o + 6 : 0, h = d ? d.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: u, y: h, text: t.clamp.text, color: on.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let _s = null;
const Tr = /* @__PURE__ */ new Set();
function Yc(e) {
  _s = e;
  for (const t of Tr) t();
}
const es = "#1f7a5c", ts = "#5b9a85", dr = "#c2410c", id = "#a8761b", sd = {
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
}, ns = { canMove: !1, canSelect: !1 }, cr = "A card's line joins notes and cards on its own board.", Nn = /* @__PURE__ */ new WeakMap();
function ad(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function Qc(e, t, n = {}) {
  const r = Kn(n.scope);
  let o = ce(t);
  const i = n.kit, d = (s) => !!we(s) && !i;
  if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? jl(e, rd) : void 0), h = n.chrome === !1 ? null : Vl(e);
  let k = 1, w = 1, b = null, S = null, $ = /* @__PURE__ */ new Set(), I = null, C = null;
  const N = !!n.draft, L = !!n.still, l = Number(n.chromeMaxScale), x = L ? 1 : Math.min(Bn, Math.max(1, Number.isFinite(l) ? l : Bn));
  let A = !!n.readOnly || N || L;
  const O = !!n.answering, E = !!n.lesson, D = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)) || o.kind === "axis" && gl(o).includes(s);
  let K = n.release ?? null, P = n.earlier ?? null;
  const _ = (s) => O && !!i?.cardOfPart && D(i.cardOfPart(o, s) ?? ""), Z = (s) => O && co(o).has(s), te = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let U = A || d(o), z = !1;
  const F = /* @__PURE__ */ new Map(), Re = /* @__PURE__ */ new Map(), $e = /* @__PURE__ */ new Map(), _e = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map();
  let H = null, Y = null, Le = null, oe = null, le = null;
  const fe = /* @__PURE__ */ new Map(), dt = /* @__PURE__ */ new Map(), Me = /* @__PURE__ */ new Map();
  let Ae = null, Pe = null;
  function $t(s, a) {
    Pe && clearTimeout(Pe.timer), Pe = { name: s, reason: a, timer: setTimeout(() => {
      Pe = null, z || Q(C ?? o);
    }, 3e3) };
  }
  let Qe = Promise.resolve(), et = null, ge = is(n.layout, E), ye = ge;
  const hn = { ...n.style, ...E && { lesson: !0 } };
  let De = /* @__PURE__ */ new Map(), Fe = /* @__PURE__ */ new Set(), Ht = null, He = !1, Un = n.controls ?? "off", Et = null, Ro = null;
  const ti = () => Vt();
  Tr.add(ti);
  let pn = lr(1), Yn = null, Gt = null, tt = null, Qn = !1;
  const We = /* @__PURE__ */ new Map();
  ft(o);
  const ee = n.origin ? { x: n.origin.x, y: n.origin.y } : ld(e), Jn = r ? r + ":" : "", Ge = (s) => Ee.get(s) ?? (Jn ? s.startsWith(Jn) ? s.slice(Jn.length) : null : s), ni = (s) => ve(s)?.kind === "column" && !/^column-q-/.test(Ge(s) ?? ""), ve = (s) => {
    const a = Ge(s);
    return a === null ? null : ad(a);
  };
  function he(s) {
    const a = _e.get(s);
    if (a) return a;
    const c = Jn + s;
    if (F.has(c) && !Ee.has(c) || !e.nodes.one?.(c)) return c;
    const p = ia(c, (m) => !!e.nodes.one?.(m) || Ee.has(m));
    return _e.set(s, p), Ee.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${c}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function mn(s, a = 1) {
    let c = [];
    try {
      c = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return c.length ? Ud(s, c, a) : { x: s.x, y: s.y };
  }
  function da(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", f);
    }
    const { width: c, height: p } = i ? i.places(o, ge) : ft(o);
    let m = 1 / 0;
    for (const f of a)
      [f.x, f.y, f.width, f.height].every(Number.isFinite) && f.x >= ee.x + c && f.y < ee.y + p && f.y + f.height > ee.y && (m = Math.min(m, f.x - 32 - ee.x));
    return Number.isFinite(m) ? { ...s, maxWidth: m } : s;
  }
  function ca(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (c) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", c);
    }
    return a.some((c) => [c.x, c.y, c.width, c.height].every(Number.isFinite) && s.x < c.x + c.width && s.x + s.width > c.x && s.y < c.y + c.height && s.y + s.height > c.y);
  }
  function ua(s, a) {
    const c = [...Nn.get(e) ?? []].filter((y) => y !== zo);
    if (!c.length) return null;
    const { id: p, note: m } = vi(s, a), f = { id: p, options: m }, g = pr(o, s).some((y) => o.cards.some((v) => v.id !== s && (v.id === y.parentId || v.id === y.childId)));
    for (const y of c) {
      let v = null;
      try {
        v = y.verdict(f, a);
      } catch (T) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", T);
      }
      if (v) return { board: y, ...v, reason: g ? cr : v.reason };
    }
    return null;
  }
  function fa(s, a, c, p) {
    const { added: m, answer: f } = to(a, c, "", !0), g = mn(c), y = () => {
      if (!m || e.nodes.one(m.id) !== m) return;
      let v;
      try {
        v = s.take(m, p, g);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const T = Math.round(g.x), M = Math.round(g.y);
      m.position?.(T, M, () => e.updateSelectionResizeRotate?.(), void 0, En() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [sr({ ...m.options, x: T, y: M })] });
    };
    !f || typeof f.then != "function" ? y() : f.then((v) => {
      v === !0 && !z && y();
    }, () => {
    });
  }
  const _o = Fl(e);
  let ae = null, ze = null, Kt = null, Ut = null;
  function wn(s) {
    return !o.cards.find((c) => c.id === s) || z || U || C || O && !D(s) || O && Z(s) ? !1 : O || !nt();
  }
  function Zn(s, a) {
    if (!wn(s)) return;
    const p = F.get(he(ne.card(s)))?.options ?? {}, m = { x: (p.width ?? 0) / 2, y: (p.height ?? 0) / 2 };
    let f = null;
    try {
      f = (i?.chooser ?? n.chooseCandidate)?.(o, s, m, ge) ?? null;
    } catch (y) {
      console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", y);
    }
    const g = ae?.cardId === s;
    if (ae = { cardId: s, via: a, grab: m, evaluate: f }, ze = null, gn(), a === "tap" && !g) {
      const y = o.cards.find((v) => v.id === s);
      e.announce?.(`${ie(y)} picked up. Tap a lit place to move it there; tap it again or press Escape to put it down.`);
    }
  }
  function Pt(s = !1) {
    if (!ae) return;
    const a = o.cards.find((c) => c.id === ae.cardId);
    ae = null, ze = null, gn(), s && a && e.announce?.(`${ie(a)} put down. It stays where it was.`);
  }
  function Yt(s) {
    if (Ut && Ut.cardId === s && Ut.board === o && Ut.layout === ye) return Ut.targets;
    let a = null;
    try {
      a = i?.dropTargets?.(o, s, ye) ?? null;
    } catch (c) {
      console.warn("WORKSHOP: the board kit could not say where the card may go", c);
    }
    return a || (a = !i || i.laneCues ? ha(s) : []), Ut = { cardId: s, board: o, layout: ye, targets: a }, a;
  }
  function ha(s) {
    const a = o.cards.find((f) => f.id === s);
    if (!a) return [];
    const c = new Set(fr(o, s).map((f) => f.id)), p = i ? i.places(o, ye).parts.filter((f) => f.name.startsWith("column-")).map((f) => ({ laneId: f.name.slice(7), x: f.x, y: f.y, width: f.width, height: f.height })) : o.lanes.flatMap((f) => {
      const g = F.get(he(ne.column(f.id)))?.options;
      return g ? [{ laneId: f.id, x: (g.x ?? 0) - ee.x, y: (g.y ?? 0) - ee.y, width: g.width ?? 0, height: g.height ?? 0 }] : [];
    }), m = [];
    for (const f of o.lanes) {
      const g = f.id === a.laneId;
      if (g && o.rank?.lane !== f.id) continue;
      const y = p.find((T) => T.laneId === f.id);
      if (!y) continue;
      const v = g || c.has(f.id);
      m.push({
        name: ne.column(f.id),
        x: y.x,
        y: y.y,
        width: y.width,
        height: y.height,
        open: v,
        ...!v && { reason: lt(o, s, f.id) ?? "That move is not available." }
      });
    }
    return m;
  }
  function Qt(s, a) {
    const c = Je(a);
    let p = null;
    for (const m of s) {
      const f = m.ring ? 5 : 0;
      c.x >= m.x - f && c.x <= m.x + m.width + f && c.y >= m.y - f && c.y <= m.y + m.height + f && (p = m);
    }
    return p;
  }
  function gn() {
    if (z) return;
    ae && !wn(ae.cardId) && (ae = null, ze = null);
    const s = H?.cardId ?? Y?.cardId ?? ae?.cardId ?? null;
    if (!s || I || oe) {
      _o.clear();
      return;
    }
    const a = Yt(s), c = H ? H.outcome : Y ? Y.laneId ? { kind: "candidate", laneId: Y.laneId, next: Y.next } : null : ze?.outcome ?? null, p = H ? yn : ze?.point ?? null, m = p ? Qt(a, p) : Y?.laneId ? a.find((M) => M.name === ne.column(Y.laneId)) ?? null : null;
    let f = m?.name ?? null;
    c?.kind === "candidate" && !m && (f = a.find((M) => M.name === ne.column(c.laneId))?.name ?? null);
    const g = p && Je(p), y = c?.kind === "refused" && g && (!m || m.open) ? { text: c.reason, x: g.x, y: g.y - 28 } : null;
    let v = null;
    if (c?.kind === "candidate") {
      const M = Xo(c.next).find((W) => W.options.id === ne.card(s))?.options;
      M && (v = { x: Number(M.xPos) - ee.x, y: Number(M.yPos) - ee.y, width: Number(M.width), height: Number(M.height) }, M.hitBox && Object.assign(v, { path: M.vectorPath, text: String(M.text ?? "").split(`
`).pop() }));
    }
    const T = o.lanes.map((M) => F.get(he(ne.column(M.id)))?.svgGroup?.node).reduce((M, W) => W && (!M || M.compareDocumentPosition(W) & 4) ? W : M, null);
    _o.draw({ origin: ee, targets: a, over: f, refusal: y, ghost: v, palette: o.appearance?.palette, above: T });
  }
  let yn = null;
  function pa(s, a) {
    const c = F.get(he(ne.card(s)));
    if (!c || !ae || !wn(s))
      return Pt(), !1;
    const { grab: p, evaluate: m } = ae;
    H = { cardId: s, evaluate: m, grab: p, outcome: { kind: "home" } };
    const f = Vn(s, a, m);
    if (f.kind === "outside" || f.kind === "home")
      return H = null, Pt(), !1;
    ae = null, ze = null;
    try {
      Ke.onEnd(c, a, { clientX: 0, clientY: 0, pointerType: "mouse" });
    } finally {
      H = null;
    }
    return Q(o), !0;
  }
  let kn = 0;
  const oi = (s) => {
    if (!ae || H || I || s.buttons || s.pointerType === "touch" || typeof e.clientToWorld != "function") return;
    const a = { x: s.clientX, y: s.clientY };
    kn || (kn = requestAnimationFrame(() => {
      if (kn = 0, !ae || H || z) return;
      const c = e.clientToWorld(a);
      if (ze && Math.hypot(ze.point.x - c.x, ze.point.y - c.y) < 3) return;
      const p = ma(ae.cardId, c);
      if (ze && rs(ze.outcome, p) && Qt(Yt(ae.cardId), ze.point) === Qt(Yt(ae.cardId), c)) {
        ze.point = c;
        return;
      }
      ze = { point: c, outcome: p }, gn();
    }));
  };
  function ma(s, a) {
    const c = H;
    H = { cardId: s, evaluate: ae.evaluate, grab: ae.grab, outcome: { kind: "home" } };
    try {
      return Vn(s, a, ae.evaluate);
    } finally {
      H = c;
    }
  }
  const ri = (s) => {
    const a = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id"), c = a && F.has(a) ? ve(a) : null;
    c?.kind === "card" && (!ae || ae.cardId !== c.key) && !H && Zn(c.key, "key");
  }, ii = (s) => {
    if (ae?.via !== "key") return;
    const a = s.relatedTarget?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    a && F.has(a) && ve(a)?.kind === "card" || Pt();
  };
  let si = null;
  const ai = (s) => {
    if (s.key !== "Escape" || ae?.via !== "tap" || Y || H || si === s) return;
    const a = s.target, c = e.element?.ownerDocument?.body;
    a && a !== c && a !== c?.parentNode && !e.element?.contains?.(a) || Pt(!0);
  };
  e.element?.addEventListener?.("pointermove", oi), e.element?.addEventListener?.("focusin", ri), e.element?.addEventListener?.("focusout", ii), e.element?.ownerDocument?.addEventListener?.("keydown", ai);
  const Ke = {
    governs(s) {
      if (F.get(s.id) !== s) return null;
      const a = ve(s.id)?.kind;
      return a === "card" && O && Z(ve(s.id).key) ? { canMove: !1, canEditText: !U && !C, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !U && D(ve(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !U, canEditText: !U && !C && o.kind !== "release-plan", canConnect: An() } : a === "lane" ? { canMove: !1, canEditText: !U && !C && !O } : a === "handle" && O ? _(Ge(s.id)) ? { canMove: !U && !C, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : ns : a === "handle" ? { canMove: !U && !C && !O, canEditText: !1, ...!ge.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ge.narrow && { edgePan: !1 } } : ns;
    },
    onStart(s, a) {
      const c = ve(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (c.kind === "handle") {
        const g = U || C ? null : i ? i.handleDrag(o, Ge(s.id), p, ge) : qa(Ge(s.id));
        return g ? (xe(), kt(), Pe && (clearTimeout(Pe.timer), Pe = null), I = { name: Ge(s.id), follow: g, last: null }, !0) : !1;
      }
      const m = c.key;
      if (U || C || !o.cards.some((g) => g.id === m) || O && !D(m)) return !1;
      xe(), kt();
      let f = null;
      try {
        f = (i?.chooser ?? n.chooseCandidate)?.(o, m, p, ge) ?? null;
      } catch (g) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", g);
      }
      return ae = null, ze = null, yn = a, H = { cardId: m, evaluate: f, grab: p, outcome: { kind: "home" } }, Q(o, { skip: m }), !0;
    },
    onMove(s, a) {
      if (I) {
        I.last = I.follow(Je(a)), Q(I.last.next, { grip: I.name, layout: da(I.last.layout) }), X(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!H) return;
      const c = yn;
      yn = a;
      const p = Vn(H.cardId, a, H.evaluate);
      if (rs(p, H.outcome)) {
        c && H && Qt(Yt(H.cardId), c) !== Qt(Yt(H.cardId), a) && gn();
        return;
      }
      H.outcome = p;
      const m = p.kind === "candidate" ? p.next : null;
      Q(m ?? o, { skip: H.cardId }), X(n.onPreview, m);
    },
    onEnd(s, a) {
      if (I) {
        const { follow: g, name: y } = I, v = g(Je(a));
        if (I = null, X(n.onPreview, null), v.refusal) {
          $t(y, v.refusal), Q(o), e.announce?.(v.refusal), X(n.onRefuse, { laneId: null, reason: v.refusal });
          const M = v.override && os(v.override.edit);
          M && On(M, o.cards.find((W) => W.id === M)?.laneId ?? "", v.refusal, v.override);
        } else ro(v.next, {}) || Q(o);
        const T = Vo(o, Ge(s.id));
        return T ? { accept: !0, settle: T } : { accept: !1 };
      }
      if (!H) return { accept: !1 };
      const { cardId: c, evaluate: p } = H, m = Vn(c, a, p), f = o.cards.find((g) => g.id === c);
      if (H = null, yn = null, X(n.onPreview, null), m.kind === "candidate" && i) {
        if (!ro(m.next, { cardId: c, laneId: m.laneId }, c))
          return Q(o, { skip: c }), { accept: !1 };
        m.said && ($t("card-" + c, m.said), e.announce?.(m.said));
        const g = Vo(o, Ge(s.id));
        return g ? { accept: !0, settle: g } : { accept: !0 };
      }
      if (m.kind === "candidate") {
        o = m.next, Q(o, { skip: c });
        const g = o.lanes.find((T) => T.id === m.laneId);
        e.announce?.(`${ie(f)} moved to ${g.label}. ${At(o, g.id)}.`);
        const y = o.rank?.lane === m.laneId ? { index: se().rankOrder(o).indexOf(c) } : {};
        X(n.onChange, Ue(o), { cardId: c, laneId: m.laneId, ...y });
        const v = Vo(o, Ge(s.id));
        return v ? { accept: !0, settle: v } : { accept: !0 };
      }
      if (m.kind === "refused") {
        const g = m.override ? m.override.to ?? i?.overrideWords?.(o, m.override.edit) : void 0;
        Na(ie(f), { cardId: c, laneId: m.laneId, reason: m.reason }, g ?? (i && m.laneId === f.laneId ? "there" : void 0));
        const y = s?.id;
        y && setTimeout(() => {
          z || e.effect?.(y, "shake");
        }, 200), m.near && $t("card-" + c, m.reason), i ? m.override && On(c, m.laneId, m.reason, m.override) : m.near || On(c, m.laneId, m.reason);
      } else if (m.kind === "outside" && hr() && !nt() && !O) {
        const g = wo(o, c);
        if (!g) {
          const y = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = ua(c, a);
          if (v?.reason)
            return Q(o, { skip: c }), v.board.flash(v.laneId, v.reason), e.announce?.(`${ie(f)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), X(n.onRefuse, { cardId: c, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return fa(v.board, c, y, a), { accept: !0 };
          const T = ca(y);
          return to(c, T ? mn(y) : y, T ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        Q(o, { skip: c }), e.announce?.(g), X(n.onRefuse, { cardId: c, laneId: null, reason: g });
      } else
        Q(o, { skip: c }), m.kind === "outside" && (e.announce?.(`${ie(f)} was not dropped on a lane. It stays where it was.`), X(n.onRefuse, { cardId: c, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, X(n.onPreview, null), Q(o);
        return;
      }
      const a = H && o.cards.find((c) => c.id === H.cardId);
      H = null, X(n.onPreview, null), Q(o, { skip: ve(s.id)?.key }), a && e.announce?.(`Move cancelled. ${ie(a)} stays where it was.`);
    },
    placeholderOf(s) {
      const a = ve(s.id);
      return a?.kind !== "card" || !Z(a.key) || te.get(a.key) ? null : no(a.key, !0) || null;
    },
    onTextCommit(s, a, c) {
      const p = ve(s.id);
      if (p?.kind === "card" && Z(p.key)) {
        if (U || C) return !1;
        const B = co(o).get(p.key), q = Fi(B, a === no(p.key, !0) ? "" : a), de = te.get(p.key) ?? "";
        return q === de ? (Q(o), !1) : (q ? te.set(p.key, q) : te.delete(p.key), e.announce?.(q ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), X(n.onChange, Ue(o), { cardId: p.key, write: { cardId: p.key, text: q } }), Q(o), no(p.key));
      }
      if (!p || U || C || O) return !1;
      const m = p.kind === "card" ? Rr(o.cards.find((B) => B.id === p.key) ?? {}) : null;
      m && (a = a.split(`
`).filter((B) => B.trim() !== m).join(`
`));
      let f = a.replace(/\s+/g, " ").trim();
      const g = p.kind === "card" ? co(o).get(p.key) : void 0;
      g && (f = Fi({ ...g, private: !1 }, f));
      const y = p.kind === "lane" ? o.lanes.find((B) => B.id === p.key)?.label : void 0;
      y && f.endsWith("…") && y !== f && y.startsWith(f.slice(0, -1).trimEnd()) && (f = y);
      const v = [], T = we(o), M = T && p.kind === "card" ? Ye(T).renamed(o, p.key, f) : null;
      M && (f = M.label, v.push(...M.edits));
      const W = p.kind === "lane" ? { laneId: p.key, label: f } : { cardId: p.key, label: f };
      v.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: f } : { kind: "rename_card", card: { id: p.key }, label: f });
      const V = Xe(o, v);
      if ("refused" in V) {
        const { reason: B } = V.refused;
        return e.announce?.(`${c} keeps its name. ${B}`), X(n.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: W, reason: B }), !1;
      }
      if (JSON.stringify(V.workshop) === JSON.stringify(o))
        return Q(o), !1;
      const j = p.kind === "card";
      return j && e.beginHostStep?.(), o = V.workshop, p.kind === "card" && dt.set(p.key, f), j && e.endHostStep?.(), Q(o), e.announce?.(M ? V.report.edits.map((B) => B.said).join(" ") : `${c} renamed to ${f}.`), X(n.onChange, Ue(o), { rename: W, ...i ? { edits: v } : {} }), M ? !1 : f;
    },
    onKeyDown(s, a) {
      const c = ve(s.id);
      if (U || C || H || I || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (oe && (oe.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== oe.key) && pi(), oe && a.key === "Escape")
        return a.preventDefault(), pi(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (oe && a.key === "Enter") {
        a.preventDefault();
        const g = oe.choices[oe.at];
        return oe = null, X(n.onPreview, null), o = g.next, Q(o), e.announce?.(g.done), X(n.onChange, Ue(o), { ...c?.kind === "card" ? { cardId: c.key } : {}, edits: g.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Ge(s.id), a.key);
      if (p) {
        a.preventDefault();
        const g = [], y = [];
        for (const M of typeof p == "string" ? [] : p) {
          const W = Xe(o, M.edits);
          "refused" in W ? y.push(`${M.said}: ${W.refused.reason}`) : g.push({ ...M, next: W.workshop, done: W.report.edits.map((V) => V.said).join(" ") });
        }
        if (!g.length)
          return e.announce?.(typeof p == "string" ? p : y.join(" ")), !0;
        const v = oe && oe.node === s.id ? (oe.at + 1) % g.length : 0;
        oe = { node: s.id, key: a.key.toLowerCase(), choices: g, at: v }, Q(g[v].next), X(n.onPreview, g[v].next);
        const T = g.length > 1 ? ` (${v + 1} of ${g.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${g[v].said}${T} Enter to make it, Escape to cancel.`), !0;
      }
      const m = i?.keyEdit?.(o, Ge(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (m) {
        a.preventDefault();
        const g = Xe(o, m);
        if ("refused" in g) {
          e.announce?.(g.refused.reason), X(n.onRefuse, { laneId: g.refused.laneId, ...c?.kind === "card" ? { cardId: c.key } : {}, reason: g.refused.reason });
          const y = m.length === 1 && g.refused.overridable ? os(m[0]) : null;
          y && On(y, o.cards.find((v) => v.id === y)?.laneId ?? "", g.refused.reason, { edit: m[0] });
        } else ro(g.workshop, c?.kind === "card" ? { cardId: c.key } : {});
        return !0;
      }
      if (c?.kind !== "card") return !1;
      const f = o.cards.find((g) => g.id === c.key);
      if (!f) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), hi(f.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && o.rank?.lane === f.laneId && !fi()) {
        a.preventDefault();
        const g = se().rankStep(o, f.id, a.key === "ArrowUp" ? -1 : 1);
        return g.board && (o = g.board, Q(o), X(n.onChange, Ue(o), { cardId: f.id, laneId: f.laneId, index: g.at })), e.announce?.(ie(f) + g.said), !0;
      }
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && fi())
        return a.preventDefault(), hi(f.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (Y?.cardId !== f.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: g, next: y, spot: v } = Y;
        if (Y = null, g === null)
          return X(n.onPreview, null), to(f.id, v), !0;
        const T = o;
        o = y, Q(o), yt(g), X(n.onPreview, null);
        const M = o.lanes.find((W) => W.id === g);
        return e.announce?.(`${ie(f)} moved to ${M.label}. ${At(o, g)}.`), X(n.onChange, Ue(o), { cardId: f.id, laneId: g, ...i ? { edits: i.editsBetween(T, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), kt(), e.announce?.(`Move cancelled. ${ie(f)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => F.get(a.id) === a).map((a) => a.id);
      Qn = s.length === 1, F.clear(), Re.clear(), $e.clear(), We.clear(), _e.clear(), Ee.clear(), H = null, Y = null, Q(C ?? o, { animate: !1 }), s.length === 1 && (Qe = Qe.then(() => {
        Qn = !1;
        const a = F.get(s[0]);
        if (!z && a && !(e.getSelectedNodes?.() ?? []).length) {
          const c = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
        }
        Jt();
      }));
    }
  }, wa = Ke.onKeyDown;
  Ke.onKeyDown = (s, a) => {
    const c = wa.call(Ke, s, a);
    return c && a.key === "Escape" && (si = a), c;
  }, Ke.onFreeMove = (s, a) => {
    if (!bn() || s.options?.isComment) return jo();
    const c = vn(a), p = xn(s), m = In(s), f = o.lanes.filter((v) => !m && Wt(o, v.id, p) === null).map((v) => v.id), g = c && i?.noteUnder?.(o, Je(a), ge);
    g && (p.under = g), Jo(p, a);
    const y = c ? m ?? Wt(o, c, p) : null;
    le && le.noteId === s.id && le.laneId === c && le.refusal === y || (le = { noteId: s.id, laneId: c, refusal: y, open: f }, ct());
  }, Ke.onFreeDrop = (s, a, c) => {
    if (jo(), !bn() || s.options?.isComment) return;
    const p = vn(a);
    if (!p) return;
    const m = xn(s), f = i?.noteUnder?.(o, Je(a), ge);
    f && (m.under = f), Qo(m, a), Jo(m, a);
    const g = o.lanes.find((v) => v.id === p), y = In(s) ?? Wt(o, p, m);
    return y ? (xe(!1), Ae = { laneId: p, reason: y, timer: setTimeout(() => xe(), 1500) }, ct(), e.announce?.(`${qo(m.label)} can't go in ${g.label}. ${y}`), X(n.onRefuse, { noteId: s.id, laneId: p, reason: y }), "refused") : (Fo([{ node: s, offer: m, from: c }], p), "taken");
  }, Ke.onFreeGroupDrop = (s, a, c) => {
    if (jo(), !bn() || s.some((y) => y.options?.isComment)) return;
    const p = vn(a);
    if (!p) return;
    const m = o.lanes.find((y) => y.id === p), f = s.map((y) => ({ node: y, offer: Qo(xn(y), a) })), g = Aa(f, p);
    if (g) {
      xe(!1), Ae = { laneId: p, reason: g, timer: setTimeout(() => xe(), 1500) }, ct(), e.announce?.(`${mi(f.map((y) => qo(y.offer.label)))} can't go in ${m.label}. ${g}`);
      for (const { node: y } of f) X(n.onRefuse, { noteId: y.id, laneId: p, reason: g });
      return "refused";
    }
    return Fo(f.map((y, v) => ({ ...y, from: c?.[v] })), p), "taken";
  }, Ke.onFreeTextCommit = (s) => {
    if (!bn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, c = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = vn(c);
    if (!p) return;
    const m = Qo(xn(s), c), f = o.lanes.find((W) => W.id === p), g = In(s) ?? Wt(o, p, m);
    if (!g) {
      Fo([{ node: s, offer: m }], p);
      return;
    }
    xe(!1), Ae = { laneId: p, reason: g, timer: setTimeout(() => xe(), 1500) }, ct(), e.announce?.(`${qo(m.label)} can't go in ${f.label}. ${g} It is beside the board.`), X(n.onRefuse, { noteId: s.id, laneId: p, reason: g });
    const { width: y } = ft(o), v = mn({ x: ee.x + y + 32, y: a.y ?? ee.y, width: a.width ?? 0, height: a.height ?? 0 }), T = Math.round(v.x), M = Math.round(v.y);
    s.position(T, M, () => e.updateSelectionResizeRotate?.(), void 0, En() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [sr({ ...s.options, x: T, y: M })] });
  }, Ke.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...fe], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ke.onUndoRestore = (s, a) => {
    if (z) return;
    const c = new Map((s?.cards ?? []).map((f) => [f.id, f])), p = new Map(s?.pairs ?? []), m = (f) => fe.get(f) ?? p.get(f) ?? f;
    for (const f of a.added) {
      const g = m(f), y = o.cards.find((T) => T.id === g);
      if (!y || c.has(g)) continue;
      o = ce({ ...o, cards: o.cards.filter((T) => T !== y), lines: tn(o.lines, g, f) }), Q(o);
      const v = X(n.onChange, Ue(o), { cardId: g, cardToNote: { noteId: f }, via: "undo" });
      e.holdTrade?.(f, v), ur(v);
    }
    for (const f of a.removed) {
      const g = m(f), y = c.get(g);
      if (!y || o.cards.some((q) => q.id === g)) continue;
      const v = (s?.lines ?? []).filter((q) => q.parentId === g || q.childId === g), T = Wr(o, y), M = {
        id: g,
        label: T,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [y.laneId, ...o.lanes.map((q) => q.id)].find((q) => Rn(o, q, M));
      if (!W) {
        e.announce?.(`${ie(y)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = $a(Rn(o, W, M), g, s?.cards ?? []), g !== f && fe.set(f, g), Q(o);
      const V = o.cards.findIndex((q) => q.id === g), j = o.cards.slice(V + 1).find((q) => q.laneId === W)?.id, B = X(n.onChange, Ue(o), { cardId: g, laneId: W, noteToCard: {
        noteId: f,
        label: T,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...j ? { before: j } : {},
        ...v.length ? { lines: tn(v, g, f) } : {}
      }, via: "undo" });
      e.holdTrade?.(f, B), ur(B);
    }
    for (const f of c.values()) {
      const g = o.cards.find((T) => T.id === f.id);
      if (!g || g.label === f.label || dt.get(f.id) !== g.label) continue;
      const y = [{ kind: "rename_card", card: { id: f.id }, label: f.label }], v = Xe(o, y);
      "refused" in v || (o = v.workshop, dt.set(f.id, f.label), Q(o), e.announce?.(`${ie(g)} is called ${ie(f)} again.`), X(n.onChange, Ue(o), { rename: { cardId: f.id, label: f.label }, ...i ? { edits: y } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && Ta(s.lines);
  };
  let Wo = !1;
  Ke.onNodeAdded = (s) => {
    z || F.get(s.id) === s || (Di(o)?.notes?.includes(s.id) && (ut.delete(s.id), queueMicrotask(() => {
      z || Promise.resolve(s.ready).then(() => {
        z || Ho(Ln ?? o);
      }, () => {
      });
    })), !Wo && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (Wo = !0, queueMicrotask(() => {
      Wo = !1, z || ct();
    })));
  }, Ke.onLine = (s, a) => {
    z || queueMicrotask(() => {
      z || La(s, a);
    });
  };
  const ga = e.setDragPolicy(Ke), zo = {
    verdict(s, a) {
      if (!bn()) return null;
      const c = vn(a);
      if (!c) return null;
      const p = xn(s), m = i?.noteUnder?.(o, Je(a), ge);
      return m && (p.under = m), Jo(p, a), { laneId: c, laneLabel: o.lanes.find((f) => f.id === c).label, reason: In(s) ?? Wt(o, c, p) };
    },
    take: (s, a, c) => Ke.onFreeDrop?.(s, a, c),
    flash(s, a) {
      z || !o.lanes.some((c) => c.id === s) || (xe(!1), Ae = { laneId: s, reason: a, timer: setTimeout(() => xe(), 1500) }, ct());
    }
  };
  Nn.has(e) || Nn.set(e, /* @__PURE__ */ new Set()), Nn.get(e).add(zo);
  const ya = !!(n.onSelect || u || n.onRuleEdit), ka = e.onSelectionChange?.(() => {
    if (ae && !Kt) {
      const s = e.getSelectedNodes?.() ?? [];
      s.length && !s.some((a) => a?.id === he(ne.card(ae.cardId))) && Pt();
    }
    ya && (Jt(), Li(), Un === "selected" && Vt());
  });
  let Xn = null;
  const li = (s) => {
    const c = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = c && F.has(c) ? Ci(c) : null;
    p !== Xn && (Xn = p, Li());
  };
  u && e.element?.addEventListener?.("pointerover", li);
  const di = (s) => {
    if (Kt = null, s && !z && (typeof s.button != "number" || s.button === 0)) {
      const f = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, g = f && F.has(f) ? ve(f) : null;
      Kt = {
        pointerId: s.pointerId,
        x: s.clientX,
        y: s.clientY,
        world: typeof e.clientToWorld == "function" ? e.clientToWorld({ x: s.clientX, y: s.clientY }) : null,
        card: g?.kind === "card" ? g.key : null,
        part: !!(g && g.kind !== "card" && g.kind !== "column"),
        armed: ae?.cardId ?? null,
        via: ae?.via ?? null
      };
    }
    if (Y && kt(), S && !s?.target?.closest?.("[data-board-pick]") && (S = null, je && bt(je), queueMicrotask(Jt)), Gt = null, tt && (clearTimeout(tt), tt = null), !s || z || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((f) => he(ne.lane(f.id))));
    if ((e.getSelectedNodes?.() ?? []).some((f) => !a.has(f?.id))) return;
    const c = o.lanes.flatMap((f) => [ne.caption(f.id), ne.column(f.id)]).map((f) => F.get(he(f))).filter(Boolean), p = c.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), c, { padding: 0 }) : null, m = p ? ve(p.id) : null;
    m && (Gt = { pointerId: s.pointerId, laneId: m.key, x: s.clientX, y: s.clientY });
  }, ci = (s) => {
    const a = Kt;
    if (Kt = null, a && s.pointerId === a.pointerId && Math.hypot(s.clientX - a.x, s.clientY - a.y) <= 6 && !H && !I && !z && ba(a)) {
      Gt = null, tt && (clearTimeout(tt), tt = null);
      return;
    }
    const c = Gt;
    Gt = null, !(!c || s.pointerId !== c.pointerId || Math.hypot(s.clientX - c.x, s.clientY - c.y) > 6) && (tt = setTimeout(() => {
      if (tt = null, z || H || I || !o.lanes.some((m) => m.id === c.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const p = F.get(he(ne.lane(c.laneId)));
      p && e.selectNodes?.([p]);
    }, 350));
  }, ui = () => {
    Gt = null, Kt = null;
  };
  function ba(s) {
    const a = s.armed && ae?.cardId === s.armed ? s.armed : null;
    if (a && s.card === a)
      return s.via === "tap" ? (Pt(!0), !0) : (Zn(a, "tap"), !0);
    if (a && s.world) {
      const c = Yt(a), p = Qt(c, s.world);
      if (s.card && p?.name !== ne.card(s.card) && wn(s.card))
        return Zn(s.card, "tap"), !0;
      if (s.part)
        return Pt(), !1;
      const m = F.get(he(ne.card(a)));
      return pa(a, s.world) ? (m && setTimeout(() => {
        if (z || F.get(m.id) !== m) return;
        const f = () => e.selectNodes?.([m]);
        typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
      }, 0), !0) : !1;
    }
    return s.card && wn(s.card) && Zn(s.card, "tap"), !1;
  }
  e.element?.addEventListener?.("pointerdown", di, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", ci, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", ui, !0), Wa(), Q(o, { animate: !1 });
  function Vn(s, a, c) {
    const p = o.cards.find((M) => M.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const M = Je(a), W = i.refusalAt(o, s, H?.grab ?? { x: 0, y: 0 }, M, ge);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: V, height: j } = ft(o), B = M.y >= 0 && M.y <= j;
      if (W?.override && B && (M.x < -40 || M.x > V + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (M.x < -40 || M.y < -40 || M.x > V + 40 || M.y > j + 40) return { kind: "outside" };
      let q = o;
      try {
        q = c?.(M) ?? o;
      } catch (de) {
        console.warn("WORKSHOP: the board kit's chooser threw", de);
      }
      return JSON.stringify(q) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: q.cards.find((de) => de.id === s)?.laneId ?? p.laneId, next: q, ...W && { said: W.reason } };
    }
    const m = o.lanes.map((M) => F.get(he(ne.column(M.id)))).filter(Boolean), f = e.hitTestNodes(a, m, { padding: 6 }), g = f ? ve(f.id).key : null;
    if (!g) return { kind: "outside" };
    if (o.rank?.lane === g) {
      const M = va(s, g, a);
      if (g === p.laneId) return M === o ? { kind: "home" } : { kind: "candidate", laneId: g, next: M };
      if (M) return { kind: "candidate", laneId: g, next: M };
    }
    if (g === p.laneId) return { kind: "home" };
    const y = Mt(o, s, g);
    if (!y) return { kind: "refused", laneId: g, reason: lt(o, s, g) ?? "That move is not available." };
    if (!c) return { kind: "candidate", laneId: g, next: y };
    let v = null;
    try {
      v = c({ x: a.x - ee.x, y: a.y - ee.y });
    } catch (M) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", M), { kind: "candidate", laneId: g, next: y };
    }
    const T = v?.cards.find((M) => M.id === s)?.laneId;
    return !v || !T || T === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: T, next: v };
  }
  function va(s, a, c) {
    const p = o.cards.find((f) => f.id === s).laneId === a ? o : Mt(o, s, a), m = p && at(o, { layout: ge, rows: Go() }).places.find((f) => f.laneId === a);
    return m ? se().rankDropped(o, p, s, Je(c).y - m.y - Be.top - Be.height / 2, Be.row) : p;
  }
  function fi() {
    return i ? !1 : new Set(at(o, { layout: ge }).places.map((s) => s.row)).size > 1;
  }
  function hi(s, a, c = !1) {
    const p = o.cards.find((j) => j.id === s), m = fr(o, s), f = Y?.cardId === s && Y.laneId === null ? Y.side : void 0;
    if (f !== void 0) {
      if (c || a === f) return;
      const j = f > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (kt(), j.id === p.laneId) {
        yt(j.id, C ?? o), e.announce?.(`${ie(p)} is back in ${j.label}.`);
        return;
      }
      if (m.includes(j)) {
        const q = Mt(o, s, j.id);
        Y = { cardId: s, laneId: j.id, next: q }, Q(q), yt(j.id, q), X(n.onPreview, q), e.announce?.(`${ie(p)} to ${j.label}: ${At(q, j.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = lt(o, s, j.id) ?? "That move is not available.";
      xe(), Ae = { laneId: j.id, reason: B, timer: setTimeout(() => xe(), 1500) }, Q(C ?? o), yt(j.id, C ?? o), e.announce?.(`${ie(p)} can't move to ${j.label}. ${B}`), X(n.onRefuse, { cardId: s, laneId: j.id, reason: B });
      return;
    }
    const g = Y?.cardId === s ? Y.laneId : p.laneId;
    let y;
    if (c) {
      const { places: j } = at(o, { layout: ge }), B = j.find((q) => q.laneId === g);
      y = j.filter((q) => q.column === B.column && (q.row - B.row) * a > 0).sort((q, de) => (q.row - de.row) * a).map((q) => o.lanes.find((de) => de.id === q.laneId));
    } else {
      const j = o.lanes.findIndex((B) => B.id === g);
      y = a > 0 ? o.lanes.slice(j + 1) : o.lanes.slice(0, j).reverse();
    }
    const v = y[0] && !m.includes(y[0]) ? y[0] : null, T = v !== null && Le?.cardId === s && Le.laneId === v.id;
    if (Le = null, v && !T) {
      const j = lt(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !U && !C && !nt() && !O && (i ? !("refused" in Xe(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : Fn(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        xe(), kt(), Ae = { laneId: v.id, reason: j, timer: setTimeout(() => xe(), 1500) }, Q(C ?? o), yt(v.id, C ?? o), e.announce?.(`${ie(p)} can't move to ${v.label} by this board's rules. ${j} Move it anyway? Cancel, then press the arrow again to pass over it.`), Le = { cardId: s, laneId: v.id }, On(s, v.id, j, B);
        return;
      }
    }
    const M = y.find((j) => m.includes(j)), W = v && M ? `${ie(p)} can't go in ${v.label}: ${lt(o, s, v.id) ?? "that move is not available."} ` : "";
    if (xe(), !M) {
      const j = y[0];
      if (!j) {
        if (!c && hr()) {
          const q = wo(o, s);
          if (q) {
            e.announce?.(q), X(n.onRefuse, { cardId: s, laneId: null, reason: q });
            return;
          }
          xa(p, a);
          return;
        }
        e.announce?.(`${ie(p)} has no lane to move to on that side.`);
        return;
      }
      const B = lt(o, s, j.id) ?? "That move is not available.";
      Ae = { laneId: j.id, reason: B, timer: setTimeout(() => xe(), 1500) }, Q(Y?.next ?? C ?? o), yt(j.id, Y?.next ?? C ?? o), e.announce?.(`${ie(p)} can't move to ${j.label}. ${B}`), X(n.onRefuse, { cardId: s, laneId: j.id, reason: B });
      return;
    }
    if (M.id === p.laneId) {
      kt(), yt(M.id, C ?? o), e.announce?.(`${ie(p)} is back in ${M.label}.`);
      return;
    }
    const V = Mt(o, s, M.id);
    Y = { cardId: s, laneId: M.id, next: V }, Q(V), yt(M.id, V), X(n.onPreview, V), e.announce?.(`${W}${ie(p)} to ${M.label}: ${At(V, M.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function yt(s, a = o) {
    const c = i ? za(a, ne.column(s)) : at(a, { layout: ge, rows: Go() }).places.find((v) => v.laneId === s), p = e.canvas?.viewbox?.();
    if (!c || !p || !(p.width > 0) || !(p.height > 0)) return;
    const m = 16, f = (v, T, M, W) => T + m * 2 >= W || v - m < M ? v - m - M : v + T + m > M + W ? v + T + m - (M + W) : 0, g = f(ee.x + c.x, c.width, p.x, p.width), y = f(ee.y + c.y, c.height, p.y, p.height);
    (g || y) && e.panBy?.({ x: g, y });
  }
  function Jt() {
    if (!n.onSelect || Qn) return;
    const s = z ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && F.get(s[0].id) === s[0] ? ve(s[0].id) : null;
    S && s.some((g) => !$.has(g.id)) && (S = null, je && bt(je));
    const [c, p] = S ? S.split(">") : [], m = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : c && p && !a ? { path: { from: c, to: p } } : null, f = m ? JSON.stringify(m) : null;
    f !== Ht && (Ht = f, X(n.onSelect, m));
  }
  function pi() {
    oe && (oe = null, Q(o), X(n.onPreview, null));
  }
  function kt() {
    Y && (Y = null, X(n.onPreview, null), Q(C ?? o));
  }
  function xa(s, a) {
    const { width: c } = ft(o), p = F.get(he(ne.card(s.id)))?.options, m = p?.width ?? 228, f = mn({
      x: a > 0 ? ee.x + c + 32 : ee.x - m - 32,
      y: p?.y ?? ee.y,
      width: m,
      height: p?.height ?? 76
    }, a), g = ds(o, s.id);
    Y = { cardId: s.id, laneId: null, side: a, spot: f, next: o }, Q(o), X(n.onPreview, g), e.announce?.(`${ie(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function nt() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function bn() {
    return !z && !U && !C && !H && !nt() && !O && hr();
  }
  function jo() {
    le && (le = null, z || ct());
  }
  function vn(s) {
    const a = o.lanes.map((p) => F.get(he(ne.column(p.id)))).filter(Boolean), c = e.hitTestNodes(s, a, { padding: 6 });
    return c ? ve(c.id)?.key ?? null : null;
  }
  function xn(s) {
    const a = s.options ?? {}, c = qs({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), m = p.replace(/\s+/g, " ").trim(), f = {};
    p.trim() !== m && p.length <= 4e3 && (f.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (f.shape = a.shape);
    for (const y of ["width", "height"]) Number.isFinite(a[y]) && a[y] >= 10 && a[y] <= 4e3 && (f[y] = Math.round(a[y]));
    if (Pr(a.image)) {
      f.image = { src: a.image };
      for (const [y, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (f.image[y] = a[v]);
    }
    a.link?.data && ss({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (f.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const g = Ia(s);
    return { id: s.id, label: m, ...c ? { look: c } : {}, ...Object.keys(f).length ? { asNote: f } : {}, ...g.length ? { lines: g } : {} };
  }
  function Ia(s) {
    const a = /* @__PURE__ */ new Map(), c = (p) => typeof p == "string" && !!F.get(p) && F.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !c(p.childId)) && a.set(p.id, Sn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || c(p.id)))
        for (const m of p.relationships?.getAssociations?.() ?? [])
          m.childId === s.id && !m.targetPoint && a.set(m.id, Sn(m));
    for (const p of pr(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function mi(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Aa(s, a) {
    for (const { node: f } of s) {
      const g = In(f);
      if (g) return g;
    }
    const c = o.lanes.find((f) => f.id === a), p = gt(o, a);
    if (c.capacity !== void 0 && !c.station && p + s.length > c.capacity) {
      const f = c.capacity - p;
      return f > 0 ? `It has room for ${f} more ${f === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${c.capacity} ${c.capacity === 1 ? "card" : "cards"}.`;
    }
    let m = o;
    for (const { offer: f } of s) {
      const g = Wt(m, a, f);
      if (g) return g;
      m = Rn(m, a, f);
    }
    return null;
  }
  function In(s) {
    if (s.options?.image && !Pr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !ss({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Sa(s) ? cr : null;
  }
  function Zt(s) {
    return !!s && F.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Sa(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && Zt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !Zt(a))) {
        for (const c of a.relationships?.getAssociations?.() ?? []) if (c.childId === s.id && !c.targetPoint) return !0;
      }
    return !1;
  }
  const qo = (s) => s || "This note", ie = (s) => s.label || "The empty card", wi = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : sd[a] ?? "shape";
  }, Bo = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, gi = (s) => {
    const a = s.flatMap((c) => {
      const p = wi(c.asNote?.shape);
      return p ? [{ card: c, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: c } = a[0];
      return c === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Bo(c)}: drag it off the board to get its ${c} back.`;
    }
    return " " + a.map(({ card: c, word: p }) => p === "shape" ? `${ie(c)} had its own shape` : `${ie(c)} was ${Bo(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Ca = (s) => {
    const a = wi(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${Bo(a)} again.` : "";
  };
  function An() {
    return !z && !U && !C && !nt() && !O && Od(o);
  }
  function Sn(s) {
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
      const m = s[p];
      m != null && m !== "" && (a[p] = m);
    }
    for (const p of ["sourceAnchor", "targetAnchor"]) {
      const m = s[p];
      m && Number.isFinite(m.x) && Number.isFinite(m.y) && (a[p] = { x: m.x, y: m.y });
    }
    const c = s.targetPoint;
    return c && Number.isFinite(c.x) && Number.isFinite(c.y) && (a.targetPoint = { x: c.x, y: c.y }, delete a.targetAnchor), a;
  }
  function yi(s, a) {
    const c = { ...s };
    return c.showParentArrow = a.showChildArrow ?? !0, c.showChildArrow = a.showParentArrow ?? !1, delete c.sourceAnchor, delete c.targetAnchor, a.targetAnchor && (c.sourceAnchor = a.targetAnchor), a.sourceAnchor && (c.targetAnchor = a.sourceAnchor), c;
  }
  function ki(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (F.get(s.id) === s) {
      const a = ve(s.id);
      return a?.kind === "card" && o.cards.some((c) => c.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || Zt(s) ? null : s.id;
  }
  function Do(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = F.get(he(ne.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const c = e.nodes.one(a);
    return c && F.get(a) !== c && !Zt(c) && c.svgGroup ? c : null;
  }
  function bi(s) {
    const a = [];
    for (const c of s) {
      const p = e.nodes.one(c.parentId);
      if (!p?.relationships || F.get(p.id) === p || p.relationships.hasAssociationId?.(c.id)) continue;
      if (c.targetPoint) {
        const g = p.relationships.addFloatingAssociation(c.targetPoint, $n(c));
        a.push({ type: "addRelationship", data: { ...g } });
        continue;
      }
      const m = e.nodes.one(c.childId);
      if (!m || F.get(m.id) === m) continue;
      const f = p.relationships.addAssociation(m, $n(c));
      a.push({ type: "addRelationship", data: { ...f } });
    }
    return a;
  }
  function Oa(s) {
    const a = /* @__PURE__ */ new Set();
    for (const c of s.lines ?? []) {
      if (c.targetPoint) {
        const W = Do(s, c.parentId);
        if (!W || F.get(W.id) !== W) continue;
        const V = { ...c, parentId: W.id }, j = JSON.stringify(V);
        a.add(c.id);
        const B = We.get(c.id);
        if (B && B.key === j && B.holder === W && !B.other && W.relationships.hasAssociationId?.(c.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(c.id), W.relationships.addFloatingAssociation(c.targetPoint, $n(V)), We.set(c.id, { holder: W, other: null, swapped: !1, key: j });
        continue;
      }
      const p = Do(s, c.parentId), m = Do(s, c.childId);
      if (!p || !m || p === m) continue;
      const f = F.get(p.id) !== p, g = f ? m : p, y = f ? p : m, v = f ? yi({ ...c, parentId: g.id, childId: y.id }, c) : { ...c, parentId: g.id, childId: y.id }, T = JSON.stringify(v);
      a.add(c.id);
      const M = We.get(c.id);
      M && M.key === T && M.holder === g && M.other === y && g.relationships.hasAssociationId?.(c.id) || (M && e.nodes.one(M.holder.id) === M.holder && M.holder.relationships?.removeAssociation?.(c.id), g.relationships.addAssociation(y, $n(v)), We.set(c.id, { holder: g, other: y, swapped: f, key: T }));
    }
    for (const [c, p] of [...We])
      a.has(c) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(c) && p.holder.relationships.removeAssociation(c), We.delete(c));
  }
  function eo(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, c = s.id ?? s.childId;
    !a?.relationships || !c || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(c) || !s.id) && a.relationships.removeAssociation(c);
    });
  }
  let Cn = null;
  function La(s, a) {
    if (s === "addRelationship") {
      if (We.get(a?.id)?.holder.id === a?.parentId) return;
      const c = !!a?.targetPoint, p = e.nodes.one(a?.parentId), m = c ? null : e.nodes.one(a?.childId), f = ki(p), g = c ? null : ki(m);
      if (Zt(p)) return;
      const y = Cn?.lineId === a?.id ? o.lines?.find((V) => V.id === a?.id) : void 0;
      y && (Cn = null);
      const v = (V) => {
        eo(a), y && Q(C ?? o), e.announce?.(V), X(n.onRefuse, { reason: V, laneId: null });
      };
      if (!An()) {
        eo(a), y && Q(C ?? o);
        return;
      }
      if (Zt(m)) return v(cr);
      if (!f || !g && !c) return v(y ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const T = c ? String(a.childId) : g;
      if (y) {
        const V = o.cards.some((de) => de.id === f), j = !c && o.cards.some((de) => de.id === g);
        if (!V && !j) return Nt({ remove: y.id });
        const B = { ...Sn(a), id: y.id, parentId: f, childId: T }, q = _n(o, B);
        if (q) return v(q);
        eo(a), Nt({ set: B });
        return;
      }
      const M = Vs(o, f, T, Sn(a)), W = _n(o, M);
      if (W) return v(W);
      eo(a), Nt({ set: M });
      return;
    }
    if (s === "removeRelationship") {
      const c = [...We].find(([m, f]) => (m === a?.id || !a?.id && f.other?.id === a?.childId) && f.holder.id === a?.parentId)?.[0];
      if (!c) return;
      const p = We.get(c);
      if (We.delete(c), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !An())
        return An() || z ? void 0 : Q(C ?? o);
      Cn = { lineId: c }, queueMicrotask(() => {
        z || Cn?.lineId !== c || (Cn = null, Nt({ remove: c }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const c of Array.isArray(a) ? a : [a]) {
        const p = [...We].find(([M, W]) => M === c?.associationId && W.holder.id === c?.id);
        if (!p) continue;
        const [m, f] = p, g = o.lines?.find((M) => M.id === m), y = f.holder.relationships?.getAssociations?.().find((M) => M.id === m);
        if (!g || !y) continue;
        if (!An()) {
          Q(C ?? o);
          continue;
        }
        const v = Sn(y), T = f.swapped ? yi({ ...v, id: g.id, parentId: g.parentId, childId: g.childId }, v) : { ...v, id: g.id, parentId: g.parentId, childId: g.childId };
        JSON.stringify(Ma(T)) !== JSON.stringify(g) && (We.set(m, { ...f, key: "" }), Nt({ set: T }));
      }
  }
  function Ma(s) {
    return go({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Nt(s) {
    const a = o.lines?.find((y) => y.id === ("set" in s ? s.set.id : s.remove)), c = "set" in s ? go(o, s.set) : cs(o, s.remove);
    if (!c || c === o) return;
    e.beginHostStep?.(), o = c, e.endHostStep?.(), Q(C ?? o);
    const p = "set" in s ? s.set : a, m = [p.parentId, p.childId].map((y) => o.cards.find((v) => v.id === y)?.label ?? e.nodes.one(y)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), f = (y) => m[y] || (y === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${f(0)} to ${f(1)} changed.` : p.targetPoint ? `${f(0)} has a line to a point on the canvas.` : `${f(0)} is joined to ${f(1)}.` : `The line from ${f(0)} to ${f(1)} was taken away.`);
    const g = X(n.onChange, Ue(o), { line: s });
    ur(g, () => {
      if (z || o !== c) return;
      const y = a ? go(o, a) : "set" in s ? cs(o, s.set.id) : null;
      y && (o = y, Q(C ?? o));
    });
  }
  function Ta(s) {
    const a = new Map(s.map((p) => [p.id, p])), c = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of c.keys()) a.has(p) || Nt({ remove: p });
    for (const [p, m] of a)
      JSON.stringify(c.get(p)) !== JSON.stringify(m) && _n(o, m) === null && Nt({ set: m });
  }
  function Fo(s, a) {
    let c = o;
    const p = /* @__PURE__ */ new Map(), m = s.map(({ node: v, offer: T, from: M }) => {
      let W = T.lines;
      for (const [B, q] of p) W = tn(W, B, q);
      c = Rn(c, a, { ...T, ...W ? { lines: W } : {} });
      const V = c.cards[c.cards.length - 1];
      V.id !== v.id && p.set(v.id, V.id);
      const j = { ...v.options ?? {}, ...M ? { x: M.x, y: M.y } : {} };
      return { node: v, card: V, kept: j, lines: tn(W ?? [], v.id, V.id), under: T.under, day: T.day };
    });
    e.beginHostStep?.(), o = c;
    let f = o;
    for (const { node: v, card: T } of m)
      T.id !== v.id && fe.set(v.id, T.id), Me.set(he(ne.card(T.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Xt(() => e.removeNode(v.id));
    e.endHostStep?.(), Q(o), Ea(he(ne.card(m[0].card.id)));
    const g = m.length === 1 && ls(o, m[0].card) === "" && m[0].card.label ? m[0].card : null;
    g && Pa(he(ne.card(g.id)), g.label);
    const y = o.lanes.find((v) => v.id === a);
    e.announce?.(m.length === 1 ? `${ie(m[0].card)} is now a card in ${y.label}. ${At(o, a)}.${gi([m[0].card])}` : `${mi(m.map(({ card: v }) => ie(v)))} are now cards in ${y.label}. ${At(o, a)}.${gi(m.map(({ card: v }) => v))}`);
    for (const { node: v, card: T, kept: M, lines: W, under: V, day: j } of m) {
      const B = { cardId: T.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: Wr(o, T),
        ...V && { under: V },
        ...j !== void 0 && { day: j },
        ...T.look ? { look: T.look } : {},
        ...T.asNote ? { asNote: T.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, q = () => {
        o !== f || !o.cards.some((me) => me.id === T.id) || (o = ce({ ...o, cards: o.cards.filter((me) => me.id !== T.id), lines: tn(o.lines, T.id, v.id) }), f = o, Q(o));
      }, de = X(n.onChange, Ue(o), B);
      e.holdTrade?.(v.id, de), xi(de, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!z) {
          if (q(), !e.nodes.one(M.id)) {
            e.beginHostStep?.();
            const me = Xt(() => e.addNode({ ...M }));
            me && (me.announcedByCreator = !0), e.endHostStep?.();
            const vt = tn(W, T.id, v.id).filter((ke) => !o.cards.some((Se) => Se.id === ke.parentId || Se.id === ke.childId));
            me?.ready?.then?.(() => {
              z || Xt(() => bi(vt));
            });
          }
          e.announce?.(`${ie(T)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        z || (q(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${ie(T)} on the board first.`));
      });
    }
  }
  function vi(s, a) {
    const c = o.cards.find((M) => M.id === s), p = Re.get(he(ne.card(s))) ?? {}, m = Ws(c), f = e.nodes.one(m) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : m, g = (hn.cornerRadius ?? 0) > 0, y = c.asNote, v = ls(o, c), T = {
      id: f,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: y?.width ?? p.width ?? 228,
      height: y?.height ?? p.height ?? 76,
      text: v,
      shape: y?.shape ?? (g ? "roundedrectangle" : "rectangle"),
      backgroundColor: c.look?.backgroundColor ?? p.backgroundColor,
      fontColor: c.look?.textColor ?? p.foregroundColor,
      fontSize: c.look?.fontSize ?? p.fontSize,
      borderColor: c.look?.borderColor ?? p.borderColor,
      borderWidth: c.look?.borderWidth ?? p.borderWidth,
      ...c.look?.fontFamily ?? p.fontFamily ? { fontFamily: c.look?.fontFamily ?? p.fontFamily } : {}
    };
    y?.image && Object.assign(T, {
      image: y.image.src,
      ...y.image.width ? { imageOrigWidth: y.image.width } : {},
      ...y.image.height ? { imageOrigHeight: y.image.height } : {}
    }), y?.link && (T.link = { ...y.link });
    for (const M of Object.keys(T)) T[M] === void 0 && delete T[M];
    return { id: f, note: T };
  }
  function to(s, a, c = "", p = !1) {
    const m = o.cards.find((ke) => ke.id === s), f = o.lanes.find((ke) => ke.id === m.laneId), g = o.cards.findIndex((ke) => ke.id === s), y = o.cards.slice(g + 1).find((ke) => ke.laneId === m.laneId)?.id, { id: v, note: T } = vi(s, a), M = m.asNote, W = pr(o, s), { leave: V } = $d(o, s, v), j = ds(o, s, v);
    e.beginHostStep?.(), o = j;
    const B = o;
    v !== s ? fe.set(v, s) : fe.delete(v);
    const q = Xt(() => e.addNode(T));
    q && (q.announcedByCreator = !0), e.endHostStep?.(), Q(o);
    const de = Promise.resolve(q?.ready).then(() => z || !q || e.nodes.one(v) !== q ? [] : Xt(() => bi(V))).catch(() => []);
    q?.ready?.then?.(() => {
      if (z || e.nodes.one(v) !== q) return;
      const ke = () => e.selectNodes?.([q]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(ke) : ke();
    }), p || e.announce?.(`${ie(m)} is now a note on the canvas.${c} ${f.label}: ${At(o, f.id)}.${Ca(M?.shape)}`);
    const me = () => {
      e.nodes.one(v) === q && (e.beginHostStep?.(), Xt(() => e.removeNode(v)), e.endHostStep?.());
    }, vt = X(n.onChange, Ue(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, vt), xi(vt, () => {
      de.then((ke) => {
        q && e.nodes.one(v) === q && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: sr(q.options) } }, ...ke]);
      });
    }, () => {
      if (!z) {
        if (me(), o === B && !o.cards.some((ke) => ke.id === s)) {
          const ke = {
            id: s,
            label: m.label,
            ...m.look ? { look: m.look } : {},
            ...m.asNote ? { asNote: m.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, Se = Rn(o, m.laneId, ke, y);
          Se && (o = Se, Q(o));
        }
        e.announce?.(`${ie(m)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      z || (me(), e.keepTrade?.(v), e.announce?.(`Someone else took ${ie(m)} off the lanes first.`));
    }), { added: q, answer: vt };
  }
  function $a(s, a, c) {
    const p = c.map((v) => v.id), m = p.indexOf(a), f = s.cards.find((v) => v.id === a);
    if (m < 0 || !f) return s;
    const g = s.cards.filter((v) => v !== f), y = g.findIndex((v) => p.indexOf(v.id) > m);
    return g.splice(y < 0 ? g.length : y, 0, f), ce({ ...s, cards: g });
  }
  function Ea(s) {
    Qe = Qe.then(() => {
      const a = F.get(s);
      if (z || !a) return;
      const c = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
    });
  }
  function Pa(s, a) {
    Qe = Qe.then(() => {
      const c = F.get(s);
      z || U || O || !c?.editor?.startInline || c.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Xt(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function xi(s, a, c, p) {
    if (!s || typeof s.then != "function") return a();
    const m = s.then((f) => {
      f === !0 ? a() : f === !1 ? c() : f === "taken" && p();
    }, () => c());
    e.holdUntil?.(m);
  }
  function On(s, a, c, p) {
    if (!n.confirmOverride || U || C || nt() || O) return;
    const m = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, f = (j, B) => {
      if (!p) {
        const de = Fn(j, s, a, B);
        return de && { next: de };
      }
      const q = Xe(j, [{ ...p.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in q ? null : { next: q.workshop, said: q.report.edits.map((de) => de.said).join(" ") };
    }, g = f(o, m);
    if (!g) return;
    const y = o.cards.find((j) => j.id === s), v = o.lanes.find((j) => j.id === a);
    if (!y) return;
    const T = g.next.cards.find((j) => j.id === s)?.override?.sentence ?? c, M = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let W;
    const V = { cardId: s, laneId: a, card: y.label, lane: v?.label ?? "", reason: T, ...M && { to: M } };
    try {
      W = n.confirmOverride(V);
    } catch (j) {
      console.error("WORKSHOP: confirmOverride threw", j);
      return;
    }
    Promise.resolve(W).then((j) => {
      if (j !== !0 || z || U || C || nt()) return;
      const B = o.cards.find((me) => me.id === s), q = B && f(o, { by: X(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !q) {
        e.announce?.(`${B ? ie(B) : "That card"} can't be moved ${M ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = q.next, Q(o), e.announce?.(q.said ?? `${ie(B)} moved to ${v?.label ?? ""} anyway. ${T}`);
      const de = o.cards.find((me) => me.id === s)?.laneId ?? a;
      X(n.onChange, Ue(o), { cardId: s, laneId: de, override: !0, reason: T, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function Na(s, a, c) {
    xe(!1), Ae = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => xe(), 1500) }, Q(o, { skip: a.cardId });
    const p = o.lanes.find((m) => m.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${c ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), X(n.onRefuse, a);
  }
  function xe(s = !0) {
    Ae && (clearTimeout(Ae.timer), Ae = null, s && !z && ct());
  }
  function ct() {
    Q(H && H.outcome.kind === "candidate" ? H.outcome.next : Y?.next ?? C ?? o, { skip: H?.cardId });
  }
  function no(s, a = !1) {
    const c = o.cards.find((p) => p.id === s)?.label ?? "";
    return a ? c : te.get(s) || c;
  }
  const ut = /* @__PURE__ */ new Map();
  function Ho(s) {
    const a = Di(s), c = new Set(z ? [] : a?.notes ?? []), p = O || U, m = a && a.after !== "answer" || s.kind === "axis" ? se().revealDue(s, a?.after, !!K) : vs(s), f = [];
    for (const y of /* @__PURE__ */ new Set([...ut.keys(), ...c])) {
      const v = e.nodes?.one?.(y);
      if (!v) {
        c.has(y) || ut.delete(y);
        continue;
      }
      const T = c.has(y) ? p ? m ? 1 : 0 : 0.55 : 1, M = ut.get(y) ?? 1;
      T !== M && (v.setNoteOpacity?.(T, { duration: M === 0 && T === 1 && !En() ? 420 : 0 }), M === 0 && T === 1 && f.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", c.has(y)), c.has(y) ? ut.set(y, T) : ut.delete(y);
    }
    const g = f.filter(Boolean).join(" ");
    g && e.announce?.("Revealed: " + g);
  }
  function Ii(s) {
    const a = Xo(s, Go()), c = new Map(a.map((f) => [f.options.id, f.options]));
    if (O) for (const f of co(s).keys()) {
      const g = c.get(ne.card(f));
      if (!g) continue;
      const y = te.get(f);
      if (g.text = no(f), g.textYAlign = y ? "top" : "middle", g.textXAlign = y ? "left" : "center", !y) {
        g.textOpacity = 0.62;
        continue;
      }
      delete g.textOpacity;
      const v = s.cards.find((Se) => Se.id === f), T = s.cards.filter((Se) => Se.laneId === v?.laneId), M = Math.max(13, Math.min(Number(g.fontSize) || 15, ye.writeCardHeight ? 20 : 15)), W = Number(g.width) || 0, V = Number(g.height) || 0, j = Math.max(1, Math.floor((W - 24) / (M * 0.47))), B = y.split(/\s+/).reduce((Se, Tn) => {
        const er = Se[Se.length - 1];
        return er && (er + " " + Tn).length <= j ? Se[Se.length - 1] = er + " " + Tn : Se.push(Tn), Se;
      }, []).reduce((Se, Tn) => Se + Math.max(1, Math.ceil(Tn.length / j)), 0), q = Math.ceil(B * M * 1.3 + 24);
      if (g.fontSize = M, q <= V || T[T.length - 1]?.id !== f) continue;
      const de = (Se) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(Se ?? ""))?.[1] ?? 0);
      g.height = q, g.vectorPath && (g.vectorPath = mt(W, q, de(g.vectorPath)));
      const me = v && c.get(ne.column(v.laneId));
      if (!me) continue;
      const vt = Number(g.yPos) + q + 10, ke = Number(me.yPos);
      vt > ke + Number(me.height) && (me.height = vt - ke, me.vectorPath && (me.vectorPath = mt(Number(me.width), me.height, de(me.vectorPath))));
    }
    const p = (f, g, y, v = !1) => {
      const T = c.get(ne.column(f));
      T && (T.borderColor = g, T.borderWidth = y, delete T.borderStyle);
      const M = v && c.get(ne.lane(f));
      M && (M.borderColor = g, M.borderWidth = y);
    }, m = H?.cardId ?? Y?.cardId;
    if (De = /* @__PURE__ */ new Map(), m) {
      const f = o.cards.find((v) => v.id === m)?.laneId, g = fr(o, m);
      if (!i || i.laneCues)
        for (const v of g) v.id !== f && (p(v.id, ts, 2), De.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!g.includes(v)) {
          const T = c.get(ne.column(v.id));
          T && (T.backgroundColor = "#e9e8e2"), De.set(v.id, "closed");
        }
      }
      const y = H ? H.outcome : Y?.laneId ? { kind: "candidate", laneId: Y.laneId } : null;
      y?.kind === "candidate" && (p(y.laneId, es, 3, !0), De.set(y.laneId, "over")), y?.kind === "refused" && (p(y.laneId, dr, 3), De.set(y.laneId, "refused"));
    }
    if (le && !m) {
      for (const f of le.open) f !== le.laneId && (p(f, ts, 2), De.set(f, "open"));
      le.laneId && !le.refusal && (p(le.laneId, es, 3, !0), De.set(le.laneId, "over")), le.laneId && le.refusal && (p(le.laneId, dr, 3), De.set(le.laneId, "refused"));
    }
    if (Y?.laneId === null && Y.spot) {
      const f = c.get(ne.card(Y.cardId));
      f && (f.xPos = Y.spot.x, f.yPos = Y.spot.y);
    }
    if (Ae) {
      De.set(Ae.laneId, "refused"), p(Ae.laneId, dr, 3, !0);
      const f = c.get(ne.caption(Ae.laneId));
      if (f && (f.text = Ae.reason, f.foregroundColor = "#b42318", !i)) {
        const g = c.get(ne.column(Ae.laneId));
        g && (f.xPos = g.xPos + 6, f.width = g.width - 12, f.height = 30, f.vectorPath = mt(f.width, 30, 0), f.backgroundColor = "transparent");
      }
    }
    if (Fe = /* @__PURE__ */ new Set(), C && s === C) {
      const f = (y, v) => JSON.stringify(y) === JSON.stringify(v), g = (y) => {
        const v = c.get(y);
        v && (v.borderStyle = "dashed", v.borderColor = id, v.borderWidth = 2, Fe.add(he(y)));
      };
      for (const y of s.cards) f(y, o.cards.find((v) => v.id === y.id)) || g(ne.card(y.id));
      for (const y of s.lanes) f(y, o.lanes.find((v) => v.id === y.id)) || g(ne.lane(y.id));
    }
    for (const f of a) {
      f.options.id = he(f.options.id);
      for (const g of f.relationships.associations)
        g.parentId = he(g.parentId), g.childId = he(g.childId);
    }
    return a;
  }
  function Go() {
    return H || Y ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function Ai(s, a) {
    const c = s?.svgGroup?.node;
    if (!c || typeof document > "u") return;
    let p = [...c.children].find((m) => m.hasAttribute("data-sb-hit"));
    if (!a.hitBox) {
      p?.remove();
      return;
    }
    p || (p = document.createElementNS("http://www.w3.org/2000/svg", "rect"), p.setAttribute("data-sb-hit", ""), p.setAttribute("fill", "transparent"), p.setAttribute("pointer-events", "all"), c.insertBefore(p, c.firstChild)), p.setAttribute("width", String(a.width)), p.setAttribute("height", String(a.height));
  }
  function Q(s, a = {}) {
    if (z) return;
    ye = a.layout ?? ge, et = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const c = Ii(s), p = [];
    for (const { options: f } of c) {
      const g = f.id;
      if (F.has(g)) continue;
      const y = Me.get(g);
      Me.delete(g);
      const v = y && a.animate !== !1 && !En() ? { ...f, xPos: y.x, yPos: y.y } : f, T = e.nodes.add(Nl(v));
      F.set(g, T), Re.set(g, { ...v }), T.ready && p.push(T.ready.then(() => {
        if (F.get(g) !== T) return;
        T.applyGovernance?.(), Ai(T, f), ni(g) && T.toBack?.(!1), ve(g)?.kind === "handle" && T.svgGroup?.front?.();
        const M = Mi(et?.model ?? s, g);
        M && T.svgGroup?.node?.setAttribute("aria-label", M);
      }).catch(() => {
      }));
    }
    const m = et;
    Qe = Promise.all([Qe, ...p]).then(() => {
      z || et !== m || Ra(Ii(m.model), m);
    }).catch((f) => console.warn("WORKSHOP: could not draw the workshop", f));
  }
  function Ra(s, a) {
    const c = new Set(s.map((m) => m.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [f, g] of [...F]) {
        if (c.has(f)) continue;
        for (const [v, T] of [...$e])
          T.parentId !== f && T.childId !== f || (T.parent.relationships?.removeAssociation(v), $e.delete(v));
        e.deselectNode?.(g), g.editor?.cancelInline?.(), F.delete(f), Re.delete(f);
        const y = Ee.get(f);
        y && (Ee.delete(f), _e.delete(y)), e.nodes.remove(f);
      }
      for (const { options: f } of s) {
        const g = f.id, y = F.get(g);
        if (!y?.svgGroup) continue;
        const v = Re.get(g) ?? {}, T = y.editor?.isInlineEditing?.();
        (f.fontSize !== v.fontSize || f.foregroundColor !== v.foregroundColor || f.fontWeight !== v.fontWeight || f.textOpacity !== v.textOpacity || f.textYAlign !== v.textYAlign || f.textXAlign !== v.textXAlign) && (y.options.fontSize = f.fontSize, y.options.fontColor = f.foregroundColor, y.options.fontWeight = f.fontWeight, f.textOpacity !== v.textOpacity && (y.options.textOpacity = f.textOpacity ?? 1), f.textYAlign !== v.textYAlign && (y.options.textYAlign = f.textYAlign), f.textXAlign !== v.textXAlign && (y.options.textXAlign = f.textXAlign ?? "center"), y.applyTextStyle?.()), (f.width !== v.width || f.height !== v.height || f.vectorPath && f.vectorPath !== v.vectorPath) && (f.vectorPath ? (y.options.width = f.width, y.options.height = f.height, y.setShape?.(y.options.shape, f.vectorPath), ni(g) && y.toBack?.(!1)) : y.setSize?.(f.width, f.height)), f.text !== v.text && !T && y.setText?.(f.text), f.backgroundColor !== v.backgroundColor && y.setColors?.(f.backgroundColor), (f.borderColor !== v.borderColor || f.borderWidth !== v.borderWidth || f.borderStyle !== v.borderStyle) && (y.options.borderColor = f.borderColor, y.options.borderWidth = f.borderWidth, y.options.borderStyle = f.borderStyle, y.applyBorder?.());
        const M = f.xPos !== v.xPos || f.yPos !== v.yPos || Math.abs((y.options.x ?? 0) - f.xPos) > 0.5 || Math.abs((y.options.y ?? 0) - f.yPos) > 0.5;
        if (g !== (a.skip && he(ne.card(a.skip))) && g !== (a.grip && he(a.grip)) && M) {
          const j = a.animate && !En() ? 180 : 0, B = p.includes(y) ? () => {
            !z && F.get(g) === y && (e.getSelectedNodes?.() ?? []).includes(y) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && j && p.length === 1 && y.resizeRotate?.disable?.(), y.position(f.xPos, f.yPos, B, void 0, j);
        }
        const W = Mi(a.model, g);
        W && y.svgGroup.node.getAttribute("aria-label") !== W && y.svgGroup.node.setAttribute("aria-label", W), Fe.has(g) ? y.svgGroup.node.setAttribute("data-workshop-proposed", "") : y.svgGroup.node.removeAttribute("data-workshop-proposed"), y.svgGroup.node.toggleAttribute?.("data-workshop-focused", He), y.svgGroup.node.toggleAttribute?.("data-workshop-draft", N);
        const V = ve(g);
        if (V?.kind === "column") {
          const j = De.get(V.key);
          j ? y.svgGroup.node.setAttribute("data-workshop-drop", j) : y.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        V?.kind === "handle" && y.svgGroup.front?.(), Ai(y, f), Re.set(g, { ...f });
      }
      const m = /* @__PURE__ */ new Map();
      for (const f of s) for (const g of f.relationships.associations) m.set(g.id, g);
      for (const [f, g] of [...$e])
        m.has(f) && F.get(g.parentId) === g.parent && F.get(g.childId) === g.child || (g.parent.relationships?.removeAssociation(f), $e.delete(f));
      for (const [f, g] of m) {
        if ($e.has(f)) continue;
        const y = F.get(g.parentId), v = F.get(g.childId);
        !y?.relationships || !v?.svgGroup || (y.relationships.addAssociation(v, $n(g)), $e.set(f, { parentId: g.parentId, childId: g.childId, parent: y, child: v }));
      }
      Oa(a.model);
    }), bt(a.model), gn(), Ln = a.model, Uo(), Ho(a.model), e.notifyNodeChanged?.();
  }
  let Ln = null;
  function Mn() {
    return !!ye.narrow || ye.lanesPerRow === 1;
  }
  function Ko() {
    let s;
    try {
      s = Kd(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: ye, focused: He, draft: N, scale: k, tagScale: w, narrow: Mn(), room: s, ...E && { lesson: E } };
  }
  function Si() {
    if (x === 1) return [1, 1];
    const s = Zo(), a = Math.min(x, Cr(s));
    return [a, Math.round(mo(s, Mn() && !N, a) * 20) / 20];
  }
  function Uo() {
    if (!h || z) return;
    [k, w] = Si();
    const s = Ln ?? o, a = i ? i.places(s, ye) : at(s, { layout: ye }), c = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const g of F.values()) {
      const y = g.svgGroup?.node;
      y?.parentNode && (!p || y.compareDocumentPosition(p) & 4) && (p = y);
    }
    h.draw({
      board: s,
      scope: r,
      origin: ee,
      size: { width: a.width, height: a.height },
      ...Ko(),
      places: c,
      under: p,
      maxScale: x,
      ...n.onFocusDone && { onDone: () => X(n.onFocusDone) }
    });
    const m = i ? Ml(a.parts, a.width, a.height).places : void 0;
    Ro = { places: c?.map((g) => ({ ...g, ...la(s, g, hn) })) ?? m, width: a.width, height: a.height }, Vt();
  }
  function _a() {
    return (z ? [] : e.getSelectedNodes?.() ?? []).some((a) => F.get(a.id) === a);
  }
  function Vt() {
    const s = _s, a = Ln ?? o;
    if (!!!(s && Ro && !z && !U && !N && !L && !C && !O && Un !== "off" && (Un === "always" || He || _a()))) {
      Et?.remove(), Et = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, Ro, { scale: Math.min(2, k), finger: Mn() });
    } catch {
      p = [];
    }
    Et ? Et.update(p, ee) : Et = s.draw(e, r ?? "main", p, {
      origin: ee,
      announce: (m) => e.announce?.(m),
      onRuleEdit: (m, f) => {
        if (z || U || !n.onRuleEdit) return !1;
        const g = X(n.onRuleEdit, m, f);
        return g instanceof Promise ? g.then(Boolean, () => !1) : !!g;
      }
    });
  }
  function Wa() {
    const s = e.canvas?.node, a = Si;
    if ([k, w] = a(), x === 1 || !h || !s || typeof MutationObserver > "u") return;
    let c = null;
    const p = new MutationObserver(() => {
      c && clearTimeout(c), c = setTimeout(() => {
        c = null;
        const [m, f] = a();
        z || m === k && f === w || (k = m, w = f, Uo());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), b = () => {
      p.disconnect(), c && clearTimeout(c);
    };
  }
  let je = null;
  function Ci(s) {
    const a = ve(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Ge(s)) ?? null : null;
  }
  function Oi() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (H) return H.cardId;
    if (Xn) return Xn;
    const s = z ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && F.get(s[0].id) === s[0] ? Ci(s[0].id) : null;
  }
  let Yo = null;
  function Li() {
    z || !u || !je || Oi() !== Yo && bt(je);
  }
  function bt(s) {
    if (u) {
      je = s, Yo = Oi();
      const a = o.lanes.map((m) => F.get(he(ne.column(m.id)))?.svgGroup?.node).reduce((m, f) => f && (!m || m.compareDocumentPosition(f) & 4) ? f : m, null), c = e.canvas?.viewbox?.(), p = c && [c.x, c.y, c.width, c.height].every(Number.isFinite) ? { x: c.x - ee.x, y: c.y - ee.y, width: c.width, height: c.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: ee,
        layout: ye,
        above: a,
        view: p,
        announce: (m) => e.announce?.(m),
        focus: Yo,
        boardFocused: He,
        picked: S,
        onPick: Ba,
        gripSize: pn,
        release: K,
        earlier: P,
        answering: O,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : H?.outcome.kind === "candidate" && H.outcome.said ? { name: "card-" + H.cardId, text: H.outcome.said } : !I && Pe ? { name: Pe.name, text: Pe.reason } : null,
        refused: !!I?.last?.refusal || !I && !!Pe,
        onUnlink: (m, f) => {
          if (U || C || H || I || nt()) return;
          const g = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: f }, to: { id: m } } : { kind: "unlink_tasks", card: { id: m }, waitsOn: { id: f } }, y = Xe(o, [g]);
          "refused" in y ? e.announce?.(y.refused.reason) : ro(y.workshop, o.lanes[0]?.station ? { laneId: f } : { cardId: m });
        }
      });
    }
  }
  function Je(s) {
    return { x: s.x - ee.x, y: s.y - ee.y };
  }
  function Qo(s, a) {
    const c = i?.noteDay?.(o, Je(a), ye);
    return typeof c == "number" && Number.isFinite(c) && (s.day = c), s;
  }
  function Jo(s, a) {
    const c = i?.noteCell?.(o, Je(a), ye);
    return c ? s.cell = c : delete s.cell, s;
  }
  function ft(s) {
    return i ? i.places(s, ye) : { ...at(s, { layout: ge }), parts: [] };
  }
  function za(s, a) {
    const c = i.places(s, ye).parts.find((p) => p.name === a);
    return c ? { x: c.x, y: c.y, width: c.width, height: c.height } : void 0;
  }
  function Zo() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function ja() {
    Yn?.(), Yn = null, pn = lr(Zo());
    const s = e.canvas?.node;
    if (!oo() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const c = () => {
      if (a = null, z || !oo()) return;
      if (I || H) {
        a = setTimeout(c, 250);
        return;
      }
      const m = lr(Zo());
      Math.abs(m - pn) < 2 || (pn = m, Q(C ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(c, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), Yn = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function oo() {
    return !i && !!o.lanes[0]?.station && He && !U && !C && !nt();
  }
  function qa(s) {
    const a = Es(s);
    if (!a || !oo()) return null;
    const c = o;
    return (p) => {
      const m = ed(c, p), f = nd(c, a, a.kind === "link" && m === a.from ? null : m);
      return f.next ? { next: f.next } : { next: c, clampedReason: f.refusal, refusal: f.refusal };
    };
  }
  function Ba(s) {
    if (z || He) return;
    const a = e.getSelectedNodes?.() ?? [];
    $ = new Set(a.map((f) => f.id)), S = s, a.length && e.clearSelection?.(), je && bt(je), Jt();
    const [c, p] = s.split(">"), m = (f) => o.lanes.find((g) => g.id === f)?.label ?? f;
    e.announce?.(`Path from ${m(c)} to ${m(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function Xo(s, a) {
    if (!i) {
      const c = Gd(s, { native: !0, origin: ee, rows: a, layout: ge, style: hn }).nodes;
      return oo() ? [...c, ...Rs(o, ee, pn)] : c;
    }
    return i.notes(s, ye, ee, hn);
  }
  function ro(s, a, c) {
    const p = i ? i.editsBetween(o, s) : od(o, s);
    if (!p.length) return !1;
    const m = Xe(o, p);
    return "refused" in m ? (e.announce?.(m.refused.reason), X(n.onRefuse, { ...a, laneId: m.refused.laneId, reason: m.refused.reason }), !1) : (o = m.workshop, Q(o, { skip: c }), e.announce?.(m.report.edits.map((f) => f.said).join(" ")), X(n.onChange, Ue(o), { ...a, edits: p }), !0);
  }
  function Mi(s, a) {
    const c = ve(a);
    if (c?.kind === "lane" || c?.kind === "caption") {
      if (c.kind === "caption" && s.lanes.some((m) => m.station)) return null;
      const p = s.lanes.find((m) => m.id === c.key);
      return p ? `${p.label}, ${At(s, p.id)}` : null;
    }
    if (c?.kind === "card") {
      const p = s.cards.find((g) => g.id === c.key), m = p && i?.cardName?.(s, p.id);
      if (m) return m;
      const f = p && s.lanes.find((g) => g.id === p.laneId);
      return p && f ? `${p.label || "Empty card"}, in ${f.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return c?.kind === "handle" ? i ? i.label?.(s, Ge(a)) ?? null : td(s, Ge(a)) : null;
  }
  function Vo(s, a) {
    const c = Xo(s).find((p) => p.options.id === a)?.options;
    return c ? { x: c.xPos, y: c.yPos } : null;
  }
  function Rt() {
    (H || I) && e.cancelGovernedDrag?.("host"), H = null, I = null, Y && (Y = null, X(n.onPreview, null)), xe(!1);
  }
  return {
    toCanvas(s) {
      if (z || U || nt() || O) return "This workshop is view-only here.";
      if (!o.cards.some((f) => f.id === s)) return "That card is no longer on the board.";
      const a = wo(o, s);
      if (a) return a;
      Y && kt(), C && (Rt(), C = null, Q(o), e.refreshGovernance?.());
      const { width: c } = ft(o), p = F.get(he(ne.card(s)))?.options, m = o.cards.find((f) => f.id === s);
      return to(s, mn({
        x: ee.x + c + 32,
        y: p?.y ?? ee.y,
        width: m?.asNote?.width ?? p?.width ?? 228,
        height: m?.asNote?.height ?? p?.height ?? 76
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
      const { width: s, height: a } = ft(o);
      return { x: ee.x, y: ee.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = ft(o);
      if (!h) return { x: ee.x, y: ee.y, width: s, height: a };
      const c = Or(o, { width: s, height: a }, { ...Ko(), scale: 1, tagScale: mo(1, Mn() && !N) });
      return { x: ee.x + c.x, y: ee.y + c.y, width: c.width, height: c.height };
    },
    frameAt(s) {
      const { width: a, height: c } = ft(o);
      if (!h) return { x: ee.x, y: ee.y, width: a, height: c };
      const p = Math.min(x, Cr(s)), m = Or(o, { width: a, height: c }, { ...Ko(), scale: p, tagScale: x === 1 ? 1 : Math.round(mo(s, Mn() && !N, p) * 20) / 20 });
      return { x: ee.x + m.x, y: ee.y + m.y, width: m.width, height: m.height };
    },
    get focused() {
      return He;
    },
    setRelease(s) {
      z || (K = s ?? null, Ho(Ln ?? o), je && bt(je));
    },
    setEarlier(s) {
      z || (P = s ?? null, je && bt(je));
    },
    setFocused(s) {
      if (z) return;
      const a = He;
      He = !!s;
      for (const c of F.values()) c.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", He);
      a !== He && (S && (S = null, queueMicrotask(Jt)), !i && o.lanes[0]?.station ? (Rt(), ja(), Q(C ?? o)) : je && bt(je), Uo());
    },
    pulse() {
      return !z && !!h?.pulse();
    },
    get written() {
      return Object.fromEntries(te);
    },
    setControls(s) {
      z || (Un = s === "always" || s === "selected" ? s : "off", Vt());
    },
    setLayout(s) {
      if (z) throw new Error("This workshop has been detached.");
      const a = is(s, E);
      i ? i.places(o, a) : at(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(ge) && (Rt(), ge = a, Q(C ?? o));
    },
    whenDrawn: () => Qe,
    update(s) {
      if (z) throw new Error("This workshop has been detached.");
      const a = ce(s);
      Rt(), o = a;
      const c = U;
      U = A || d(o), Q(C ?? o), U !== c && e.refreshGovernance?.();
    },
    preview(s) {
      if (z) throw new Error("This workshop has been detached.");
      const a = s ? ce(s) : null;
      Rt(), C = a, Vt(), Q(C ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const c = o.lanes.find((p) => p.id === s);
      z || !c || (xe(!1), Ae = { laneId: s, reason: a, timer: setTimeout(() => xe(), 1500) }, ct(), e.announce?.(`${c.label}: ${a}`));
    },
    setReadOnly(s) {
      A = !!s;
      const a = A || d(o);
      z || U === a || (Rt(), U = a, Vt(), Q(C ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!z) {
        Rt(), z = !0, Nn.get(e)?.delete(zo), Yn?.(), b?.(), h?.destroy(), Tr.delete(ti), Et?.remove(), Et = null, Pe && clearTimeout(Pe.timer), e.element?.removeEventListener?.("pointerdown", di, !0), e.element?.removeEventListener?.("pointermove", oi), e.element?.removeEventListener?.("focusin", ri), e.element?.removeEventListener?.("focusout", ii), e.element?.ownerDocument?.removeEventListener?.("keydown", ai), kn && cancelAnimationFrame(kn), ae = null, _o.destroy(), tt && clearTimeout(tt), e.element?.ownerDocument?.removeEventListener?.("pointerup", ci, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", ui, !0), ka?.();
        for (const [s, a] of ut) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of ut.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        ut.clear(), u && e.element?.removeEventListener?.("pointerover", li), e.withPolicyAuthority(() => {
          for (const [s, a] of We) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of $e) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of F)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), $e.clear(), We.clear(), F.clear(), Re.clear(), _e.clear(), Ee.clear(), ga(), u?.destroy(), Qn = !1, Jt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function Ue(e) {
  if (!e.tally && !e.truth) return e;
  const { tally: t, truth: n, ...r } = e;
  return r;
}
function X(e, ...t) {
  try {
    return e?.(...t);
  } catch (n) {
    console.error("WORKSHOP: a host callback threw", n);
    return;
  }
}
function ur(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function os(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function rs(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function is(e, t = !1) {
  const n = t ? { lesson: !0 } : {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), e?.laneWidth !== void 0 && (n.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (n.writeCardHeight = e.writeCardHeight), n;
}
function ld(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function dd(e) {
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
const cd = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Jc = (e, t) => se().axisFraction(e, t);
function we(e) {
  return cd.includes(e.kind) ? e.kind : void 0;
}
function Ne(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ve(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function ud(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = To(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function To(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function fo(e) {
  const t = we(e);
  return t ? Ye(t).cards[0] : Ds;
}
const $o = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function $r(e) {
  if (typeof e != "string" || !$o.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function Ws(e) {
  return e.noteId ?? e.id;
}
function Eo(e) {
  const t = To(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function zs(e) {
  const t = Ne(e);
  let n;
  try {
    n = new URL(Ve(t.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: n.href, alt: Ve(t.alt, 240) };
}
function Ze(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const js = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, fd = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function Er(e) {
  const t = Ne(e), n = {}, r = (i) => {
    if (typeof i != "string" || !js.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, d, u) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < d || i > u) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !fd.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function qs(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        Er({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return Er(t);
}
function Pr(e) {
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
function ss(e) {
  try {
    return !!Ao({ link: e });
  } catch {
    return !1;
  }
}
function Ao(e) {
  const t = Ne(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Ne(t.image);
    if (!Pr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
const cn = 96, hd = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, pd = ["solid", "dashed", "dotted"], md = 1e7;
function un(e) {
  const t = Ne(e);
  if (typeof t.id != "string" || !hd.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: $r(t.parentId), childId: $r(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const u = t[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > d) throw new Error("A line's look is out of range.");
      n[o] = u;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !js.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!pd.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = Ne(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= md;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const d = Ne(i), u = (h) => typeof h == "number" && Number.isFinite(h) && h >= 0 && h <= 1;
    if (!u(d.x) || !u(d.y) || Object.keys(d).some((h) => h !== "x" && h !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: d.x, y: d.y };
  }
  return n;
}
function wd(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(un).map((r) => Bs(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (St(n.map((r) => r.id), "line ID"), n.length > cn) throw new Error(`A workshop holds up to ${cn} lines.`);
  return n;
}
function Bs(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function St(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function Yr({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function gd(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const ln = (e) => "lane-" + e, wt = (e) => "card-" + e, So = (e) => "image-" + e;
function Zc(e, t = {}) {
  const n = gd(e), r = ne.of(t.scope);
  return Yr(e).map((o) => {
    const i = e.cards.filter((h) => h.laneId === o.id), d = n.filter((h) => h.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...u, ...i.map((h) => r.card(h.id))] };
  });
}
const Qr = 5, Ds = 24, Co = 3;
function yd(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (d, u) => typeof d == "string" && d.trim().length > 0 && d.length <= u && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : kd(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function kd(e) {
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
  if (t.kind !== void 0 && t.kind !== "release-plan" && !we(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = we(t), o = r ? Ye(r) : void 0, i = { id: Ze }, d = Ve(t.title, 120), u = t.quiz !== void 0 && t.quiz !== null, h = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), k = u && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (h ? 1 : 2) || t.lanes.length > (k ? Ri.slots + 1 : Qr + (u ? 1 : 0)))
    throw new Error(u ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const w = o?.cards ?? [Ds, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > w[0]) throw new Error(w[1]);
  const b = t.lanes.map((L) => {
    const l = Ne(L), x = { id: Ze(l.id), label: Ve(l.label) };
    if (l.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (l.capacity !== void 0) {
      const A = n ? 576 : 24;
      if (typeof l.capacity != "number" || !Number.isInteger(l.capacity) || l.capacity < 1 || l.capacity > A)
        throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
      x.capacity = l.capacity;
    }
    if (o?.readLane?.(l, x, i), l.station !== void 0) {
      const A = Ne(l.station), O = k ? Ri.columns : Co, E = (K, P = Co) => {
        if (typeof K != "number" || !Number.isInteger(K) || K < 0 || K >= P)
          throw new Error("Use map coordinates from 0 to " + (P - 1) + ".");
        return K;
      };
      if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const D = A.next.map(Ze);
      St(D, "onward stop"), x.station = { column: E(A.column, O), row: E(A.row), next: D, outcome: Ve(A.outcome, 160) }, A.image !== void 0 && (x.station.image = zs(A.image));
    }
    return x;
  }), S = b.map((L) => L.id);
  St(S, "lane ID");
  const $ = t.weigh === void 0 ? void 0 : bd(t.weigh, S, !!(n || r || t.experience !== void 0 || b.some((L) => L.station)));
  if (r && b.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || b.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (b.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (b.some((L) => L.station)) {
    if (!b.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    St(b.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of b)
      if (L.station.next.some((l) => l === L.id || !S.includes(l))) throw new Error("Connect each stop to another station on this map.");
  }
  const I = t.cards.map((L) => {
    const l = Ne(L), x = { id: Ze(l.id), label: r ? Ve(l.label) : ud(l.label), laneId: Ze(l.laneId) };
    if (!S.includes(x.laneId)) throw new Error("Card refers to an unknown lane.");
    if (l.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      x.override = yd(l.override, S, x.laneId);
    }
    if (l.allowedLaneIds !== void 0) {
      if (!Array.isArray(l.allowedLaneIds) || l.allowedLaneIds.length > b.length) throw new Error("Invalid allowed lanes.");
      if (x.allowedLaneIds = l.allowedLaneIds.map(Ze), St(x.allowedLaneIds, "allowed lane"), !x.allowedLaneIds.includes(x.laneId) && !x.override || !x.allowedLaneIds.every((A) => S.includes(A)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (l.look !== void 0) {
      const A = Er(l.look);
      A && (x.look = A);
    }
    if (l.asNote !== void 0) {
      const A = Ao(l.asNote);
      A && (x.asNote = A);
    }
    if (l.noteId !== void 0 && l.noteId !== x.id && (x.noteId = $r(l.noteId)), l.free !== void 0) {
      if (l.free !== !0 || !b.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
      x.free = !0;
    }
    if (o?.readCard(l, x, i), !r && t.rank !== void 0 && t.rank !== null && l.order !== void 0 && (x.order = se().readRankKey(l.order)), $ && l.points !== void 0 && (x.points = vd(l.points)), n) {
      if (typeof l.points != "number" || !Number.isInteger(l.points) || l.points < 1 || l.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (x.points = l.points, l.dependsOn !== void 0) {
        if (!Array.isArray(l.dependsOn) || l.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        x.dependsOn = l.dependsOn.map(Ze), St(x.dependsOn, "dependency");
      }
    }
    return x;
  });
  St(I.map((L) => L.id), "card ID");
  const C = { version: 1, title: d, lanes: b, cards: I };
  if ($ && (C.weigh = $), t.experience !== void 0) {
    const L = Ne(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    C.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    C.signals = t.signals.map((L) => {
      const l = Ne(L), x = Ze(l.cardId), A = Ze(l.laneId);
      if (!I.some((O) => O.id === x) || !S.includes(A))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ze(l.id),
        label: Ve(l.label),
        cardId: x,
        laneId: A,
        whenPresent: Ve(l.whenPresent, 160),
        whenAbsent: Ve(l.whenAbsent, 160)
      };
    }), St(C.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = wd(t.lines, new Set(I.map((l) => l.id)));
    L.length && (C.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    C.presentationOrder = Yr({ lanes: b, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    C.quiz = pl(t.quiz, S, I.map((l) => l.id));
  }
  if (t.rank !== void 0 && t.rank !== null && (C.rank = se().readRank(t.rank, S, C.quiz?.tray, !!(n || r || t.experience !== void 0 || b.some((L) => L.station)))), C.quiz?.questions.some((L) => L.lanes.length < 2) && !C.rank && r !== "nest")
    throw new Error("Question " + (C.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (C.truth = se().readTruth(t.truth, C)), t.tally !== void 0 && t.tally !== null) {
    const L = C.rank && t.tally.as === "rank";
    C.tally = L ? se().readRankTally(t.tally, I.map((l) => l.id)) : bs(t.tally, S);
  }
  const N = dd(t.callout);
  if (N && (C.callout = N), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    C.behaviour = qe().validate(t.behaviour, { ...C, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = Fa(t.appearance, Ha({ lanes: b, kind: t.kind, nest: t.nest }));
    L && (C.appearance = L);
  }
  if (C.rank?.top !== void 0 && se().checkRankTop(C), n)
    return C.kind = "release-plan", Ua(C), C;
  if (r && o) {
    C.kind = r, o.readBoard(t, C, i);
    const L = o.validate(C);
    if (L) throw new Error(L);
    return C;
  }
  for (const L of b)
    if (gt({ cards: I.filter((l) => !l.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return C;
}
function gt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function bd(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Ne(e), o = (d) => {
    const u = Ze(d);
    if (!t.includes(u)) throw new Error("A board weighs two of its own columns.");
    return u;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function vd(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > qn) throw new Error("A card weighs from 1 to " + qn + ".");
  return e;
}
const Fs = 65536;
function Xc(e) {
  const t = JSON.stringify(ce(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > Fs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function Vc(e) {
  if (e.length > Fs) throw new Error("This workshop is too large to open from a link.");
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
function Jr(e, t, n) {
  const r = we(e);
  return r ? Ye(r).planMove(e, t, n) : void 0;
}
function Oo(e, t) {
  if (we(e)) return e.lanes.filter((r) => Jr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Hn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && ws(e, t) ? e.lanes.filter((r) => r.id === t.laneId || gt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && gt(e, r.id) < (r.capacity ?? 1 / 0));
}
function Nr(e, t, n) {
  const r = e.cards.find((d) => d.id === t), o = Jr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const d = Hn(e, r, n);
    if (!d) throw new Error("Move is unavailable.");
    return d;
  }
  if (!r || !Oo(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((d) => d === r ? Po({ ...r, laneId: n }) : d) };
  return e.rank?.lane === n ? se().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? se().rankRemove(i, t, n) : i;
}
function xd(e, t, n) {
  if (!t.cards.find((u) => u.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((u) => u.id === n ? Po(u) : u) };
  let i = !1;
  try {
    ce(o);
  } catch {
    i = !0;
  }
  const d = we(e);
  return !i && d && (i = Ye(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in qe().check(e, o)), i ? t : o;
}
function Po(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function Mt(e, t, n) {
  const r = Zr(e, t, n);
  if (!r || r === e) return r;
  const o = xd(e, r, t);
  return e.behaviour && "refused" in qe().check(e, o) ? null : o;
}
function Id(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function eu(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Ad(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function tu(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function nu(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function ou(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || Mt(e, t, n) || Fn(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : lt(e, t, n) ?? "That move is not available.";
}
function Hs(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Sd(e, t, n, r) {
  return { ...Hs(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function Fn(e, t, n, r) {
  const o = e.cards.find((k) => k.id === t);
  if (!o || o.laneId === n || !e.lanes.some((k) => k.id === n) || !Id(e) || Mt(e, t, n)) return null;
  const i = lt(e, t, n) ?? "That move is not available.", d = Zr(e, t, n), u = d && d !== e ? d : we(e) ? { ...e, cards: [...e.cards.filter((k) => k.id !== t), o] } : e, h = Sd(o, i, r);
  try {
    return ce({ ...u, cards: u.cards.map((k) => k.id === t ? { ...Po(k), laneId: n, override: h } : k) });
  } catch {
    return null;
  }
}
function ru(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const d = r.get(i.id), u = Po(i);
    if (!d) return u;
    const h = d.laneId !== i.laneId, k = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!h && !k) return d.override ? { ...u, override: d.override } : u;
    if (!i.override) return u;
    if (h && !k) {
      const I = Fn(e, i.id, i.laneId, n)?.cards.find((C) => C.id === i.id)?.override;
      return I ? { ...u, override: I } : u;
    }
    const w = e.kind === "launch-plan" || e.kind === "hiring-plan", b = we(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : w ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...h ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!b.length) return u;
    const S = Xe(e, b, { actor: { by: Hs(n).by, via: "chat" }, now: n.at }), $ = "refused" in S ? void 0 : S.workshop.cards.find((I) => I.id === i.id);
    return $?.override && $.laneId === i.laneId && ($.lag ?? 0) === (i.lag ?? 0) && $.duration === i.duration && ($.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: $.override } : u;
  });
  return { ...t, cards: o };
}
const Cd = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Rr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Cd[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Zr(e, t, n) {
  const r = e.cards.find((d) => d.id === t);
  if (!r || !e.lanes.some((d) => d.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Hn(e, r, n);
  const o = Jr(e, t, n);
  if (o !== void 0) return o;
  const i = Yd(e, t, n);
  return i || (n === "prototype" && Ft(e) === "customer-interviews" ? null : Oo(e, r).some((d) => d.id === n) ? Nr(e, t, n) : null);
}
function fr(e, t) {
  return e.lanes.filter((n) => Mt(e, t, n.id) !== null);
}
function lt(e, t, n) {
  const r = Zr(e, t, n);
  if (r !== null) {
    const b = r === e || !e.behaviour ? null : qe().check(e, r);
    return b && "refused" in b ? b.refused.sentence : null;
  }
  const o = e.cards.find((b) => b.id === t), i = e.lanes.find((b) => b.id === n);
  if (!o || !i) return "That move is not available.";
  const d = we(e), u = d && Ye(d).refusal;
  if (u) return u(e, t, n);
  const h = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return h;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return h;
    const b = Bt(e, n), S = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, $ = Hn(S, o, n);
    return $ ? `Needs ${Bt($, n) - b} points. It already holds ${b} of ${i.capacity} points.` : h;
  }
  const k = e.lanes.find((b) => b.id === o.laneId);
  if (k?.station && !ws(e, o) && !k.station.next.includes(n)) return `${i.label} can't be reached from ${k.label}.`;
  const w = gt(e, n);
  if (i.capacity !== void 0 && w >= i.capacity && !(k?.station && o.free)) {
    const b = k?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${w} of ${i.capacity} ${b}.`;
  }
  return h;
}
function hr(e) {
  return !0;
}
function Od(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !Ft(e);
}
function Ld(e) {
  const t = Ft(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Md(e) {
  const t = To(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Td = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function fn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Td.test(t) && !n.has(t) ? t : Gn(e, "card");
}
function Wt(e, t, n) {
  const r = e.lanes.find((u) => u.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Ld(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= fo(e) ? `This board is at its size limit of ${fo(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Qs(e, t, n) ? null : lt(Ys(e, t, n), fn(e, n.id), t);
  if (we(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = Js(e, t, n);
    return typeof u == "string" ? u : as(e, u);
  }
  if (e.cards.length >= fo(e)) return `This board is at its size limit of ${fo(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = gt(e, t);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const u = Ks(n.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const h = new Set((e.lines ?? []).map((k) => k.id));
    if ((e.lines?.length ?? 0) + u.filter((k) => !h.has(k.id)).length > cn)
      return `A workshop holds up to ${cn} lines.`;
  }
  return as(e, { ...e, cards: [...e.cards, { id: fn(e, n.id), label: Eo(Xr(n) || Dt(e)), laneId: t }] });
}
function as(e, t) {
  if (!e.behaviour) return null;
  const n = qe().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function Gs(e) {
  try {
    return e && typeof e == "object" ? qs(e) : void 0;
  } catch {
    return;
  }
}
function _r(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      Ao({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? Ao(t) : void 0;
}
function Ks(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = un(r);
    } catch {
      const i = (u) => {
        const { id: h, parentId: k, childId: w, targetPoint: b } = Ne(r);
        return un({ id: h, parentId: k, childId: w, ...u ? { targetPoint: b } : {} });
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
function No(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function tn(e, t, n) {
  return e && e.map((r) => No(r, t, n));
}
function Us(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function Rn(e, t, n, r) {
  if (Wt(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Qs(e, t, n, r);
  if (we(e)) {
    const N = Js(e, t, n), L = N.cards[N.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((x) => x.id === r && x.laneId === t);
    return l < 0 ? N : { ...N, cards: [...e.cards.slice(0, l), L, ...e.cards.slice(l)] };
  }
  const o = Gs(n.look), i = Xr(n), d = i || Dt(e);
  let u = _r(n.asNote);
  i || (u = { ...u, text: "" }), d.length > 80 && u?.text === void 0 && d.length <= 4e3 && (u = { ...u, text: d });
  const h = fn(e, n.id), k = h !== n.id && typeof n.id == "string" && $o.test(n.id) ? n.id : void 0, w = e.lanes.some((N) => N.station), b = e.weigh && !u?.text ? $l(d) : void 0, S = {
    id: h,
    label: Eo(b?.weight ? b.label : d),
    laneId: t,
    ...b?.weight ? { points: b.weight } : {},
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...k ? { noteId: k } : {},
    ...w ? { free: !0 } : {}
  }, $ = r === void 0 ? -1 : e.cards.findIndex((N) => N.id === r && N.laneId === t), I = $ < 0 ? [...e.cards, S] : [...e.cards.slice(0, $), S, ...e.cards.slice($)], C = n.lines === void 0 ? void 0 : Us(e, Ks(n.lines).map((N) => No(N, n.id, S.id)));
  return ce({ ...e, cards: I, ...C ? { lines: C } : {} });
}
function Ys(e, t, n, r) {
  const { label: o, points: i } = Md(typeof n.label == "string" ? n.label : ""), d = fn(e, n.id), u = d !== n.id && typeof n.id == "string" && $o.test(n.id) ? n.id : void 0, h = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, k = r === void 0 ? -1 : e.cards.findIndex((w) => w.id === r && w.laneId === t);
  return { ...e, cards: k < 0 ? [...e.cards, h] : [...e.cards.slice(0, k), h, ...e.cards.slice(k)] };
}
function Qs(e, t, n, r) {
  const o = Ys(e, t, n, r), i = fn(e, n.id), d = o.cards.find((h) => h.id === i);
  if (d.laneId === t) return ce(o);
  const u = Hn(o, d, t);
  return u ? ce(u) : null;
}
function Js(e, t, n) {
  const r = Xr(n), o = Ye(we(e)).fromNote(e, r, Dt(e, n.under), n);
  if (typeof o == "string") return o;
  const i = Xe(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, u = fn(e, n.id), h = u !== n.id && typeof n.id == "string" && $o.test(n.id) ? n.id : void 0, k = Gs(n.look), w = r ? _r(n.asNote) : { ..._r(n.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: u,
    ...h ? { noteId: h } : {},
    ...k ? { look: k } : {},
    ...w ? { asNote: w } : {}
  };
  const b = Ye(we(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && b.landNote ? b.landNote(i.workshop, u, n.day) : i.workshop;
}
function Xr(e) {
  return typeof e?.label == "string" ? To(e.label) : "";
}
function ls(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === Dt(e, t.parentId) || t.label === Dt(e)) ? "" : n !== void 0 && n !== "" && Eo(n) === t.label ? n : Wr(e, t);
}
function Zs(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = Rr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = we(e), r = Rr(t), o = n ? Ye(n).cardText(e, t) : e.rank ? se().rankCardText(e, t, t.label) : t.label;
  return r ? o + `
` + r : o;
}
function Wr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = we(e);
  return n ? Ye(n).noteText(e, t) : t.label;
}
function wo(e, t) {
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
    const r = n.allowedLaneIds.map((i) => e.lanes.find((d) => d.id === i).label), o = r.length > 1 ? r.slice(0, -1).join(", ") + " or " + r.at(-1) : r[0];
    return `${n.label} may only be in ${o}, so it stays a card.`;
  }
  return null;
}
function ds(e, t, n = Xs(e, t)) {
  if (wo(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((u) => u !== t) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => No(i, t, n));
  return ce({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function $d(e, t, n = Xs(e, t)) {
  const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => No(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function Xs(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? Ws(n) : t;
}
function pr(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function _n(e, t) {
  if (e.kind) return Ed;
  let n;
  try {
    n = un(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = Bs(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= cn ? `A workshop holds up to ${cn} lines.` : null;
}
const Ed = "Lines join the cards of a lane workshop to notes and to each other.";
function go(e, t) {
  return _n(e, t) !== null ? null : ce({ ...e, lines: Us(e, [un(t)]) });
}
function cs(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? ce({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function Vs(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${t}->${n}`;
  for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
  return un({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Pd(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function ea(e, t) {
  return ta(e, t, !1);
}
function At(e, t) {
  return ta(e, t, !0);
}
function ta(e, t, n) {
  const r = e.lanes.find((I) => I.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = Bt(e, t);
    return r.capacity ? I + (n ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = we(e);
  if (o) return Ye(o).caption(e, t);
  const i = Qd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.rank && se().rankLaneCaption(e, t, e.behaviour ? qe().laneLimit(e, t) : r.capacity, n);
  if (typeof d == "string") return d;
  const u = vl(e, t, n);
  if (u !== null) return u;
  const h = e.cards.filter((I) => I.laneId === t).length, k = e.behaviour ? qe().laneLimit(e, t) : r.capacity, w = gt(e, t), b = (I) => I + (I === 1 ? " card" : " cards");
  if (n) {
    const I = us(e, t) ? ", weighing " + xr(e, t) : "";
    return k !== void 0 && w !== h ? w + " of " + k + " · " + b(h - w) + I : (k !== void 0 ? h + " of " + k : b(h)) + I;
  }
  const S = k !== void 0 && w !== h ? w + " / " + k + " · +" + (h - w) : k !== void 0 ? h + " / " + k : String(h);
  if (!us(e, t)) return S;
  const $ = (e.weigh.for === t ? "+" : "−") + xr(e, t);
  return k !== void 0 ? S + " · " + $ : $;
}
const us = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function Nd(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || we(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? qe().laneLimit(e, t) : n.capacity;
  return r !== void 0 && gt(e, t) >= r;
}
const Be = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, st = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function na(e, t = Be, n = 28, r) {
  const { pitch: o, row: i, top: d } = t, u = !!e.lanes[0].station, h = e.lanes.map((b) => e.cards.filter((S) => S.laneId === b.id).length), k = d + Math.max(1, ...r ?? h) * i + 36, w = e.lanes.map((b, S) => ({
    x: u ? b.station.column * (o + n) : S * o,
    y: u ? b.station.row * k : 0
  }));
  return {
    points: w,
    width: Math.max(...w.map((b) => b.x)) + o,
    height: Math.max(...w.map((b, S) => b.y + d + (u ? Math.max(1, h[S]) : h[S] + 1) * i))
  };
}
function iu() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function Gn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function oa(e) {
  const t = ce(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function Rd(e, t) {
  const n = oa(e), r = Gn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), ce(n);
}
function _d(e, t, n) {
  const r = oa(e);
  return r.cards.push({
    id: Gn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), ce(r);
}
function su() {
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
function fs(e, t, n) {
  const r = ce(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((w) => w.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Qr) throw new Error("A map can have up to five stations.");
  const i = Ve(n?.label), d = Ve(n?.outcome, 160), u = Gn(r, "station");
  let h, k = 1 / 0;
  for (let w = 0; w < Co; w++)
    for (let b = 0; b < Co; b++) {
      if (r.lanes.some(($) => $.station.column === b && $.station.row === w)) continue;
      const S = Math.abs(o.station.column - b) + Math.abs(o.station.row - w);
      S < k && (k = S, h = { column: b, row: w });
    }
  if (!h) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...h, next: [], outcome: d, ...n.image === void 0 ? {} : { image: zs(n.image) } } }), r.presentationOrder?.push(u), r;
}
const au = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, zr = (e) => "caption-" + e, an = (e) => "column-" + e, hs = "rules-board";
function Kn(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function lu(e, t) {
  const n = Kn(t);
  return n ? n + ":" + e : e;
}
const ne = {
  lane: ln,
  card: wt,
  image: So,
  caption: zr,
  column: an,
  rules: hs,
  of(e) {
    const t = Kn(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(ln(r)),
      card: (r) => n(wt(r)),
      image: (r) => n(So(r)),
      caption: (r) => n(zr(r)),
      column: (r) => n(an(r)),
      rules: n(hs)
    };
  }
};
function ra(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function ia(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function mt(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function ps(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function ho(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((u, h) => u + Math.max(1, Math.ceil(h.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const sa = 152, jr = sa + 12, Wd = 12;
function zd(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function jd(e) {
  const t = e?.laneWidth;
  if (t === void 0) return Be.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function aa(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function Vr(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function qd(e, t, n, r = Vr(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - Be.height) : 0;
}
function at(e, t = {}) {
  const n = ce(e), { row: r, top: o } = Be, i = !!n.lanes[0].station, d = i ? Be.pitch : jd(t.layout), u = i ? 0 : aa(t.layout), h = Vr(n), k = n.lanes.map((N) => n.cards.filter((L) => L.laneId === N.id).length), w = (N) => Math.max(k[N], (Array.isArray(t.rows) ? t.rows[N] : t.rows) ?? 0), b = !!n.lanes[0].station, S = n.lanes.some((N) => N.station?.image), $ = zd(t.layout, n.lanes.length), I = (N) => !!t.layout?.lesson && n.quiz?.tray === n.lanes[N].id && w(N) === 0, C = [];
  if (b) {
    const { points: N } = na(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((L, l) => C.push({
      laneId: L.id,
      x: N[l].x,
      y: N[l].y + (S ? L.station.row * jr : 0),
      width: d,
      height: o + (L.station.image ? jr : 0) + Math.max(I(l) ? 0 : 1, w(l)) * r,
      column: L.station.column,
      row: L.station.row
    }));
  } else {
    let N = 0;
    for (let L = 0; L < n.lanes.length; L += $) {
      const l = n.lanes.slice(L, L + $), x = l.map((O, E) => L + E).filter((O) => !I(O)), A = x.length ? o + (Math.max(...x.map(w)) + 1) * r + Math.max(0, ...l.map((O) => qd(n, O.id, u, h))) : o + 12;
      l.forEach((O, E) => C.push({ laneId: O.id, x: E * d, y: N, width: d, height: I(L + E) ? o + 12 : A, column: E, row: L / $ })), N += A + Wd;
    }
  }
  return { places: C, width: Math.max(...C.map((N) => N.x + N.width)), height: Math.max(...C.map((N) => N.y + N.height)) };
}
function la(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? zt.fontSize) - 1), o = ea(e, t.laneId), i = (t.width ?? Be.pitch) - (Be.pitch - Be.width), d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: k, counter: w } = Ol(t.x, t.y, d, i, Bi(r), Dd(e, n, i));
    return { label: k, value: w };
  }
  const { label: u, counter: h } = As(t.x, t.y, d, i, Bi(r), Cl(e));
  return { label: u, value: h };
}
const Bd = Be.top - 6 - 4;
function Dd(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? zt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => Ll(d.label, r, o))));
  return i > 1 ? Math.min(Bd, Math.ceil(i * r * 1.3 + 10)) : Ot;
}
const Fd = 4;
function Hd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: d } = Be, u = t.origin ?? { x: 0, y: 0 }, h = !!e.lanes[0].station, { places: k } = at(e, t), w = t.style ?? {}, b = w.textColor ?? zt.fontColor, S = w.borderColor ?? zt.borderColor, $ = w.borderWidth ?? zt.borderWidth, I = w.cornerRadius ?? 0, C = w.fontSize ?? zt.fontSize, N = w.laneFontSize ?? C + 2, L = w.captionFontSize ?? Math.max(11, C - 1), l = h ? 0 : aa(t.layout), x = Vr(e), A = [], O = /* @__PURE__ */ new Map(), E = Object.fromEntries(Object.entries({
    backgroundColor: w.backgroundColor,
    textColor: w.textColor,
    fontFamily: w.fontFamily,
    borderColor: w.borderColor,
    borderWidth: w.borderWidth,
    cornerRadius: w.cornerRadius
  }).filter(([, P]) => P !== void 0));
  E.backgroundColor && !E.borderColor && (E.borderColor = xs(E.backgroundColor) ?? qi.borderColor);
  const D = (P) => {
    const _ = { options: {
      shapeHint: "rectangle",
      vectorPath: mt(P.width, P.height, I),
      foregroundColor: b,
      borderColor: S,
      borderWidth: $,
      ...w.fontFamily ? { fontFamily: w.fontFamily } : {},
      ...P
    }, relationships: { associations: [] } };
    return A.push(_), _;
  };
  if (e.lanes.forEach((P, _) => {
    const Z = k[_], te = u.x + Z.x, U = u.y + Z.y, z = P.station?.image, F = h ? n : Z.width, Re = h ? r : F - (n - r);
    D({
      id: an(P.id),
      text: "",
      name: P.label,
      xPos: te + 2,
      yPos: U,
      width: F - 4,
      height: Z.height,
      vectorPath: mt(F - 4, Z.height, I ? I + 2 : 0),
      backgroundColor: h ? "#fcf9ed" : ps(st[_ % st.length], 0.6),
      borderColor: h ? "#a8b5aa" : ps(st[_ % st.length], 0.1),
      borderWidth: 1,
      ...h ? { borderStyle: "dashed" } : {}
    });
    const $e = h ? null : la(e, Z, w), _e = $e?.label ?? { x: te + 8 - u.x, y: U + 6 - u.y, width: Re, height: 58 }, Ee = h && e.truth ? se().pipelineCaption(e, P.id) : "", H = !!w.lesson && !!Ee, Y = ir(Ee && !H ? P.label + `
` + Ee : P.label, N, _e.width - 16, _e.height - 8);
    D({
      id: ln(P.id),
      text: Y.text,
      name: P.label,
      xPos: u.x + _e.x,
      yPos: u.y + _e.y,
      width: _e.width,
      height: _e.height,
      backgroundColor: st[_ % st.length],
      fontSize: Y.fontSize
    });
    const Le = h ? H ? Ee : "" : ea(e, P.id), oe = Math.ceil(L * 1.3 * Fd + 12), le = H ? ho(Ee, L, n - 20, oe - 8) : L, fe = H ? { x: te + 2 - u.x, y: U + Z.height + 10 - u.y, width: n - 4, height: oe } : $e?.value ?? { x: te + 8 - u.x, y: U + 68 - u.y, width: Re, height: 22 };
    D({
      id: zr(P.id),
      text: Le,
      name: P.label,
      xPos: u.x + fe.x,
      yPos: u.y + fe.y,
      width: fe.width,
      height: fe.height,
      vectorPath: mt(fe.width, fe.height, h ? 0 : Math.round(fe.height / 2)),
      backgroundColor: h ? "transparent" : Nd(e, P.id) ? st[_ % st.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: le
    }), z && A.push({ options: {
      id: So(P.id),
      name: z.alt,
      text: "",
      xPos: te + 8,
      yPos: U + d,
      width: r,
      height: sa,
      shapeHint: "rectangle",
      image: z.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let dt = 0;
    e.cards.filter((Me) => Me.laneId === P.id).forEach((Me, Ae) => {
      const Pe = Zs(e, Me), $t = l > i && x.has(Me.id), Qe = h ? r - 20 : Re, et = h ? i - 6 : $t ? l : i, ge = dt;
      $t && (dt += l - i);
      const ye = h && !Me.free, De = !ye && !Me.look && !w.card && !w.plainCards ? { ...qi, ...E } : w.card, Fe = ye ? {} : { ...De, ...Me.look }, Ht = ye ? I : De?.cornerRadius ?? I, He = ye || Me.look ? void 0 : De?.effect;
      O.set(wt(Me.id), Ht), D({
        id: wt(Me.id),
        text: Pe,
        name: Me.label,
        xPos: te + (h ? 18 : 8),
        yPos: U + d + (z ? jr : 0) + Ae * o + ge,
        width: Qe,
        height: et,
        ...Ht !== I ? { vectorPath: mt(Qe, et, Ht) } : {},
        backgroundColor: ye ? "#ffda75" : Fe.backgroundColor ?? w.backgroundColor ?? zt.backgroundColor,
        ...Fe.textColor ? { foregroundColor: Fe.textColor } : {},
        ...Fe.fontFamily ? { fontFamily: Fe.fontFamily } : {},
        ...Fe.borderColor ? { borderColor: Fe.borderColor } : {},
        ...Fe.borderWidth !== void 0 ? { borderWidth: Fe.borderWidth } : {},
        ...He ? { filters: { vect: He } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...$t ? { textInset: { left: 0.025, right: 0.025, top: 18 / et, bottom: 12 / et } } : {},
        fontSize: ho(Pe, Fe.fontSize ?? C, Qe - 16, et - 8)
      });
    });
  }), e.appearance) for (const { options: P } of A) {
    const _ = Ga(e.appearance, P.id, {
      fill: P.backgroundColor,
      line: P.borderColor,
      lineWidth: P.borderWidth,
      fontSize: P.fontSize,
      height: P.height
    });
    if (_.height !== P.height && (P.vectorPath = mt(P.width, _.height, O.get(P.id) ?? w.card?.cornerRadius ?? I), _.fontSize = ho(String(P.text ?? ""), _.fontSize ?? C, P.width - 16, _.height - 8)), /^lane-/.test(P.id) && _.fontSize !== P.fontSize && _.fontSize) {
      const Z = ir(String(P.name ?? P.text ?? ""), _.fontSize, P.width - 16, P.height - 8);
      _.fontSize = Z.fontSize, P.text = Z.text;
    }
    Object.assign(
      P,
      { backgroundColor: _.fill, borderColor: _.line, borderWidth: _.lineWidth, fontSize: _.fontSize, height: _.height },
      _.weight && { fontWeight: _.weight },
      _.ink && { foregroundColor: _.ink }
    );
  }
  if (w.lesson) for (const { options: P } of A) {
    const _ = P.id;
    if (/^column-/.test(_) && e.quiz?.tray === _.slice(7) && !e.cards.some((te) => te.laneId === e.quiz.tray) && Object.assign(P, { borderStyle: "dashed", backgroundColor: "transparent" }), !/^(lane|caption)-/.test(_)) continue;
    if (h && /^caption-/.test(_)) {
      const te = Ti(e.appearance, "lane-" + _.slice(8), { fill: "transparent" });
      String(P.text ?? "").trim() && Object.assign(P, { backgroundColor: "transparent", borderWidth: 0, textYAlign: "top" }, te.ink && { foregroundColor: te.ink });
      continue;
    }
    const Z = Ti(e.appearance, _, { fill: P.backgroundColor, line: P.borderColor, lineWidth: P.borderWidth, fontSize: P.fontSize }, String(P.text ?? ""));
    if (h && /^lane-/.test(_)) Z.fontSize = P.fontSize;
    else if (/^lane-/.test(_) && Z.fontSize && Z.fontSize !== P.fontSize) {
      const te = ir(String(P.name ?? P.text ?? ""), Z.fontSize, P.width - 16, P.height - 8);
      Z.fontSize = te.fontSize, P.text = te.text;
    }
    Object.assign(
      P,
      { backgroundColor: Z.fill, borderColor: Z.line, borderWidth: Z.lineWidth, fontSize: Z.fontSize },
      Z.weight && { fontWeight: Z.weight },
      Z.ink && { foregroundColor: Z.ink },
      /^lane-/.test(_) && w.headerFontFamily && { fontFamily: w.headerFontFamily }
    );
  }
  if (h && e.truth?.t === "slots") {
    const P = se().pipelineMarks(e);
    for (const { options: _ } of A) {
      const Z = /^card-/.test(_.id) ? _.id.slice(5) : null;
      if (!Z || P[Z] === void 0) continue;
      const te = P[Z] ? Io.right : Io.wrong, U = te.icon + " " + String(_.text ?? "");
      Object.assign(_, {
        borderColor: te.borderColor,
        borderWidth: te.borderWidth,
        text: U,
        fontSize: ho(U, _.fontSize, _.width - 16, _.height - 8)
      });
    }
  }
  for (const { options: P } of A) /^caption-/.test(P.id) && !String(P.text ?? "").trim() && (P.backgroundColor = "transparent");
  const K = new Map(A.map((P) => [P.options.id, P]));
  for (const P of e.lanes)
    P.station && (K.get(an(P.id)).relationships.associations = P.station.next.map((_) => ({
      id: P.id + "-to-" + _,
      parentId: an(P.id),
      childId: an(_),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const P of e.cards)
      for (const _ of P.dependsOn ?? []) {
        const Z = wt(_), te = wt(P.id);
        K.get(Z).relationships.associations.push({
          id: `dependency-${_.length}-${_}-${P.id}`,
          parentId: Z,
          childId: te,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (ra(A, Kn(t.scope)), t.beside) {
    const P = new Set(t.beside), _ = new Set(A.map((U) => U.options.id)), Z = /* @__PURE__ */ new Map();
    for (const U of [..._]) {
      if (!P.has(U)) continue;
      const z = ia(U, (F) => P.has(F) || _.has(F));
      _.add(z), Z.set(U, z);
    }
    const te = (U) => Z.get(U) ?? U;
    for (const U of A) {
      U.options.id = te(U.options.id);
      for (const z of U.relationships.associations)
        z.parentId = te(z.parentId), z.childId = te(z.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: A };
}
function du(e, t, n = {}) {
  return e.behaviour ? qe().note(e, t, n) : null;
}
function Gd(e, t) {
  const n = ce(e), r = Kn(t?.scope);
  if (t?.native) return Hd(n, t);
  const { width: o, row: i, height: d, top: u } = Be, h = [];
  function k(I, C, N, L, l, x) {
    h.push({ options: {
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
  const { points: w } = na(n), b = 152, S = b + 12, $ = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, C) => {
    const N = w[C].x, L = w[C].y + ($ ? (I.station?.row ?? 0) * S : 0), l = I.station?.image, x = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Bt(n, I.id) + " / " + I.capacity + " points" : Bt(n, I.id) + " points") : I.label;
    k(ln(I.id), x, N, L, u - 12, st[C % st.length]), l && h.push({ options: {
      id: So(I.id),
      name: l.alt,
      text: "",
      xPos: N,
      yPos: L + u,
      width: o,
      height: b,
      shapeHint: "rectangle",
      image: l.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === I.id).forEach((A, O) => k(wt(A.id), Zs(n, A), N, L + u + (l ? S : 0) + O * i, d, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const C = h.find((N) => N.options.id === ln(I.id));
    C.relationships.associations = I.station.next.map((N) => ({ id: I.id + "-to-" + N, parentId: C.options.id, childId: ln(N), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), C.options.text = I.label + `
` + I.station.outcome, C.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(h.map((C) => [C.options.id, C]));
    for (const C of n.cards)
      for (const N of C.dependsOn ?? []) {
        const L = wt(N), l = wt(C.id);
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
  return ra(h, r), { options: { name: n.title }, shareId: "", nodes: h };
}
function Kd(e, t = {}, n) {
  const r = ce(e), o = t.narrow ? void 0 : t.width;
  if (we(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: h } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: h };
  }
  const { width: i, height: d } = at(r, {});
  return { width: Math.max(Qr * Be.pitch, i), height: d };
}
function Ud(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const u = i.find((h) => o < h.x + h.width + r && o + e.width > h.x - r && e.y < h.y + h.height + r && e.y + e.height > h.y - r);
    if (!u) break;
    o = n > 0 ? u.x + u.width + r : u.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const cu = {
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
}, qr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], ei = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function uu() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: qr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: qr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function fu() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...ei.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function Ft(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...ei.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => qr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function Yd(e, t, n) {
  const r = Ft(e), o = e.cards.find((d) => d.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const d = e.cards.find((u) => u.laneId === n);
    if (d) {
      if (!Oo(e, d).some((u) => u.id === "interviews")) return null;
      i = Nr(e, d.id, "interviews");
    }
  }
  return Oo(i, o).some((d) => d.id === n) ? Nr(i, t, n) : null;
}
function Qd(e, t) {
  if (Ft(e) !== "experiment-budget") return null;
  const n = ei.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  Zl as CHROME_CHIPS_MAX_SCALE,
  Bn as CHROME_MAX_SCALE,
  qi as DEFAULT_CARD_LOOK,
  zt as DEFAULT_NOTE_STYLE,
  Jl as DRAFT_TAG,
  Al as H,
  Ot as L,
  Fd as LESSON_CAPTION_LINES,
  Nc as PLAIN_CARD_FILL,
  gs as WORKSHOP_BOARD_KINDS,
  po as WorkshopReferenceError,
  Oc as a,
  fs as addWorkshopBranch,
  _d as addWorkshopCard,
  Rd as addWorkshopLane,
  ic as appearanceChips,
  rc as appearanceEditsBetween,
  Ha as appearanceKeys,
  Ga as appearanceLook,
  dn as appearancePalette,
  yo as appearanceQuadrants,
  bc as applyPlacements,
  Xe as applyWorkshopEdits,
  Qc as attachWorkshop,
  Oo as availableLanes,
  gl as axisAnswerCards,
  Jc as axisFraction,
  Cc as b,
  du as behaviourNote,
  xt as blend,
  Ji as boardBadgeShapes,
  Or as boardChromeBox,
  Xl as boardChromeLabel,
  Ts as boardChromeLayout,
  Qi as boardChromeShapes,
  Uc as boardChromeStyles,
  Gr as boardLegend,
  Lo as boardPalette,
  cd as businessBoardKinds,
  we as businessKind,
  qt as c,
  El as canHangPanel,
  xs as cardEdge,
  ei as channels,
  cl as checkWorkshopReplacement,
  be as chromeInk,
  Cr as chromeScaleAt,
  mo as chromeTagScaleAt,
  zn as contrast,
  Za as countWord,
  jl as createBoardLayer,
  fu as createBudgetWorkshop,
  uu as createInterviewWorkshop,
  iu as createLaneWorkshop,
  su as createWorkshopMap,
  Ct as d,
  Vc as decodeWorkshopFragment,
  Bc as describeFocusDarkroom,
  fc as describeWorkshopEdits,
  Rc as e,
  Xc as encodeWorkshopFragment,
  ir as f,
  ws as freeOfPaths,
  pc as g,
  Ic as gradeQuiz,
  Tc as gradeResponse,
  pe as h,
  tc as handoffSummary,
  zc as hangGalleryPanel,
  mc as i,
  cu as industrialWorkshop,
  qc as initialFocusDarkroom,
  qr as interviews,
  tl as isPipeline,
  nl as isRuleEdit,
  kr as j,
  nn as k,
  Cl as l,
  st as laneColors,
  hc as laterQuestionTypes,
  on as layerInk,
  el as learnModelLoaded,
  Pl as learnRuleLimits,
  Ti as lessonLook,
  jt as listed,
  io as listeningRoom,
  oc as listeningRoomCaption,
  mr as luminance,
  xc as m,
  Sc as markQuizResults,
  qn as maxCardWeight,
  Ds as maxWorkshopCards,
  cn as maxWorkshopLines,
  Te as mix,
  _c as moonGallery,
  Nr as moveWorkshopCard,
  uc as n,
  cc as named,
  Gn as nextWorkshopId,
  au as nightTransfer,
  jc as normalizeFocusDarkroom,
  nc as normalizeListeningRoom,
  Wc as normalizeMoonGallery,
  Xd as normalizeOfflineHandoff,
  br as o,
  Zd as offlineHandoff,
  Ri as pipelineLimits,
  Yd as planStartupMove,
  Xa as pointing,
  Cs as printFields,
  ml as quizAnswerRule,
  It as quizLimits,
  Io as quizMarkLook,
  ul as quizQuestionTypes,
  wc as quizResponseTags,
  Ac as quizScoreText,
  vc as quizStageBoard,
  Ml as r,
  gc as readAnswerQuestions,
  Fa as readAppearance,
  dd as readCallout,
  wl as readPlacements,
  pl as readQuiz,
  kc as readQuizKey,
  yc as readQuizKeyEntry,
  Mc as readResponse,
  Lc as readResponseKeyEntry,
  Fc as readRevealBody,
  bs as readTally,
  Ec as readTallyShow,
  Hc as readWriteBody,
  jn as readableOn,
  Yc as registerRuleControls,
  dc as registerRulebook,
  ac as registerWorkshopRules,
  Bt as releaseLoad,
  sc as releasePlan,
  rn as renderLayerShapes,
  ec as resolveHandoff,
  gd as resolveWorkshopSignals,
  fl as responseQuestionTypes,
  Dc as revealAfters,
  Di as revealRule,
  Gc as revealRuleSentence,
  Vd as reviewHandoff,
  mt as roundedBox,
  qe as rulebook,
  Qa as rulebookLoaded,
  R as said,
  Ft as startupExperienceKind,
  vs as tallyAnswered,
  $c as tallyAses,
  vl as tallyCaption,
  bl as tallyCounts,
  kl as tallyRule,
  Pc as tallyRuleSentence,
  yl as tallyShows,
  Br as unquoted,
  ce as validateWorkshop,
  ji as w,
  Ka as withAppearance,
  vo as workshopBoardKind,
  Kn as workshopBoardScope,
  Qd as workshopBudgetResult,
  Mt as workshopCandidate,
  ds as workshopCardAsNote,
  wo as workshopCardAsNoteRefusal,
  Eo as workshopCardLabelOf,
  $d as workshopCardLines,
  qs as workshopCardLookOf,
  Wr as workshopCardNoteText,
  ls as workshopCardNoteWords,
  Zs as workshopCardText,
  Ss as workshopCardWeight,
  fr as workshopDestinations,
  yr as workshopEditKinds,
  wr as workshopFinder,
  Ud as workshopFreeSpot,
  Ad as workshopFreshOverride,
  ou as workshopHardLimit,
  eu as workshopHasMarks,
  ss as workshopKeepsLink,
  Pr as workshopKeepsPicture,
  ea as workshopLaneCaption,
  Nd as workshopLaneFull,
  la as workshopLaneHeader,
  gt as workshopLaneHeld,
  nu as workshopLaneOverridden,
  at as workshopLanePlaces,
  At as workshopLaneSpoken,
  xr as workshopLaneWeight,
  Be as workshopLayout,
  Tl as workshopLean,
  _n as workshopLineRefusal,
  pr as workshopLinesOf,
  Ed as workshopLinesSentence,
  Dt as workshopNewCardName,
  Vs as workshopNewLine,
  ne as workshopNodeIds,
  Rn as workshopNoteCandidate,
  Ws as workshopNoteIdOf,
  Wt as workshopNoteRefusal,
  Fn as workshopOverrideCandidate,
  Rr as workshopOverrideLine,
  Sd as workshopOverrideMark,
  tu as workshopOverrideUndone,
  na as workshopPositions,
  Yr as workshopPresentationLanes,
  Zc as workshopPresentationScenes,
  il as workshopReferences,
  lt as workshopRefusal,
  tn as workshopRenamedLines,
  Kd as workshopReserve,
  _i as workshopRuleSchema,
  Ye as workshopRules,
  lc as workshopRulesLoaded,
  lu as workshopScopedId,
  xd as workshopShedMark,
  ru as workshopStampOverrides,
  ia as workshopStandInId,
  Od as workshopTakesLines,
  hr as workshopTakesNotes,
  Gd as workshopToSlate,
  $l as workshopWeightOf,
  go as workshopWithLine,
  Pd as workshopWithoutCardLines,
  cs as workshopWithoutLine,
  Kc as writeRuleSentence,
  co as writeRules,
  Fi as writtenText
};
