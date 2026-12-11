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
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: u } = e, f = (y) => typeof y == "string" && y.trim().length > 0 && y.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(y);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(u) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: u.trim() };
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
const ro = {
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
  return e < 0.32 ? t === ro.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === ro.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === ro.leftLabel && n === ro.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const ln = {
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
}, ko = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, Ga = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function Ua(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(Ga))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((d) => !["ink", "paper", "accent"].includes(d));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const d of ["ink", "paper", "accent"]) if (!_n(o[d])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, d] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof d != "string" || !ln[d]) throw new Error("Use a color such as " + Object.keys(ln).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function Ka(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(ko) : []];
}
const _n = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function Ct(e, t) {
  if (!_n(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Ne(e, t, n) {
  if (!_n(e) || !_n(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function mr(e) {
  if (!_n(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function bo(e, t) {
  const [n, r] = [mr(e), mr(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function vo(e, ...t) {
  return t.reduce((n, r) => bo(r, e) > bo(n, e) ? r : n, t[0]);
}
function Dr(e) {
  const t = mr(e.paper) < 0.18, n = t ? Ne(e.paper, e.ink, 0.06) : Ne(e.paper, e.accent, 0.05), r = t ? Ne(e.paper, e.ink, 0.15) : Ne(e.paper, e.accent, 0.15), o = t ? Ne(e.ink, "#ffffff", 0.35) : Ne(e.paper, "#ffffff", 0.75), i = (d) => {
    const u = vo(d, e.ink, e.paper);
    return bo(u, d) >= 4.5 ? u : vo(d, "#111111", "#ffffff");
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
function Ya(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, d] = r, u = { ...n };
  if (o.palette) {
    const y = Dr(o.palette);
    return i === "column" ? Object.assign(u, { fill: y.column, line: y.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(u, { fill: y.header, ink: y.headerInk, line: y.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(u, { fill: y.counter, ink: y.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(u, { ink: y.title }) : i === "card" && Object.assign(u, { fill: y.card, ink: y.cardInk, line: y.cardLine }), i === "lane" && o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3))), i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
  }
  const f = o.colors?.[d] && ln[o.colors[d]];
  return i === "column" ? (f ? (u.fill = Ct(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = Ct(f, -0.25)) : o.fill && (u.fill = Ct(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = Ct(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = Ct(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (u.fill = f), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = Ct(u.fill, -0.12), u.lineWidth = 2, u.line = Ct(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = Ct(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
function Ni(e, t, n, r = "") {
  const o = e?.palette, i = o && /^(lane|caption)-(.+)$/.exec(t);
  if (!i) return n;
  const d = Dr(o), [, u, f] = i, y = (x, ...S) => {
    const E = vo(x, ...S);
    return bo(E, x) >= 4.5 ? E : vo(x, "#111111", "#ffffff");
  };
  if (u === "lane")
    return {
      ...n,
      fill: "transparent",
      line: "transparent",
      lineWidth: 0,
      ink: y(d.column, o.ink, o.paper),
      weight: "bold",
      ...n.fontSize && { fontSize: Math.round(n.fontSize * 1.25) }
    };
  if (/^q-|^axis-|^owner-/.test(f) || !r.trim()) return n;
  const k = y(d.column, o.accent, o.ink);
  return { ...n, fill: "transparent", line: k, lineWidth: 1.5, ink: k, weight: "bold" };
}
const Ri = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function Ja(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const S of Object.keys(Ri)) {
    const E = o[S];
    E !== void 0 && (i.push(Ri[S][String(E)]), E === "normal" || E === !1 ? delete r[S] : r[S] = E);
  }
  const d = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, y = JSON.stringify(f ?? {}) !== u, k = { ...e, appearance: f };
  f || delete k.appearance;
  const x = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: k, changed: y, said: y ? "The board now has " + x + "." : "The board already has " + x + "." };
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
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, u, f, y, k) => ({ id: "look:" + d, label: u, on: f, said: y + ". " + u + " now.", edit: { kind: "set_appearance", ...k } }), i = Object.keys(ln);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((d) => {
      const u = e.lanes.find((k) => k.id === d)?.label ?? ko[d], f = n.colors?.[d], y = i[i.indexOf(f) + 1];
      return u && (e.nest?.layout !== "matrix" || ko[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? ln[f] : "#ffffff",
        sentence: u + ": " + (f ?? "own color"),
        said: u + " in " + (y ?? "its own color") + ". Now " + (f ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: d }, color: y ?? "none" }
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
function Fn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((x, S) => [x.id, S])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), d = /* @__PURE__ */ new Set([t.id]), u = [t];
  for (; u.length; ) {
    const x = u.pop();
    for (const S of e.cards) {
      if (d.has(S.id)) continue;
      const E = r.get(S.laneId);
      (i ? E > o && x.dependsOn?.includes(S.id) : E < o && S.dependsOn?.includes(x.id)) && (d.add(S.id), u.push(S));
    }
  }
  if (e.cards.filter((x) => d.has(x.id)).some((x) => x.allowedLaneIds && !x.allowedLaneIds.includes(n))) return null;
  const y = { ...e, cards: e.cards.map((x) => d.has(x.id) ? { ...x, laneId: n } : x) }, k = e.lanes[o].capacity;
  return k !== void 0 && Dt(y, n) > k ? null : y;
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
}, tr = Symbol.for("slateboxjs.workshops.registry@4"), ks = globalThis[tr] ?? (globalThis[tr] = { rules: /* @__PURE__ */ new Map(), rulebook: null, shapes: /* @__PURE__ */ new Map() });
ks.shapes;
const Wn = ks, Mo = Wn.rules, Za = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function ac(e) {
  Mo.set(e.kind, e);
}
function lc(e) {
  return typeof e == "string" && Mo.has(e);
}
function Ht(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? Mo.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Ze(e) {
  const t = Mo.get(e);
  if (!t) throw new Error(`The ${Za[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
function dc(e) {
  Wn.rulebook = e;
}
function Xa() {
  return Wn.rulebook !== null;
}
function Fe() {
  if (!Wn.rulebook) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return Wn.rulebook;
}
const N = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Bt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], _i = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Hr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Gr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), cc = (e) => Hr(Gr(e)), Va = [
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
], el = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Va.indexOf(e.toLowerCase()), tl = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function bs(e, t) {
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
const nr = "[^\\p{L}\\p{N}]", Wi = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + _i(t) + "(?:$|" + nr + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + nr + ")" + _i(t) + "(?:$|" + nr + ")", "u").test(e)
], zi = ["first", "second", "third", "fourth", "fifth"];
function nl(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + zi.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Hr(Gr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? zi.indexOf(o) : el(o) - 1;
  return e[i] ?? null;
}
function or(e, t, n, r, o) {
  const i = bs(t, n);
  if (i.some((u) => tl.test(u))) {
    const u = r && e.find((f) => f.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const f = e.find((y) => y.id === u.slice(1));
    if (f) return { item: f, rank: 0 };
  }
  for (const [u, f] of Wi.entries())
    for (const y of i) {
      const k = e.filter((x) => f(x.label.toLowerCase(), y.toLowerCase()));
      if (k.length === 1) return { item: k[0], rank: u };
      if (k.length > 1) return { several: k };
    }
  const d = o ? nl(e, t, n) : null;
  return d ? { item: d, rank: Wi.length } : {};
}
class po extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function wr(e, t, n, r, o = !1) {
  return { find: (f) => {
    const y = or(e, f, t, r, o);
    if (y.item) return y.item;
    const k = bs(f, t), x = k[k.length - 1];
    if (y.pointing) throw new po("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (y.several) {
      const E = [...new Set(y.several.map((I) => I.label))];
      throw new po(E.length === 1 ? y.several.length + " " + n + "s are called " + N(E[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + N(x) + ": " + Bt(E.slice(0, 6).map(N)) + ". Use the whole name.", "ambiguous", y.several.map((I) => I.id));
    }
    const S = e.map((E) => E.label);
    throw new po("There is no " + n + " called " + N(x) + " here." + (S.length && S.length <= 6 ? " The " + n + "s are " + Bt(S.map(N)) + "." : S.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((E) => E.id));
  }, attempt: (f) => or(e, f, t, r, o).item ?? null, rank: (f) => or(e, f, t, r, o).rank ?? 1 / 0 };
}
let xo = null;
function uc(e) {
  xo = e;
}
const ol = () => xo !== null;
function se() {
  if (!xo) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
  return xo;
}
const ji = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function rl(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function vs(e, t) {
  return !!t.free || rl(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const xs = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], st = [...xs], Vt = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], Is = xs.slice(5);
function Io(e) {
  if (e.lanes[0]?.station) return "map";
  const t = me(e);
  return t || (e.kind === "release-plan" ? "release-plan" : Gt(e) ?? "lanes");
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
}, gr = {
  "launch-plan": Q.launchLanes,
  pipeline: Q.pipelineLanes,
  budget: Q.budgetLanes,
  "hiring-plan": Q.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, Ce = (e, t) => Object.fromEntries(st.filter((n) => !e.includes(n)).map((n) => [n, t])), Oe = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), ue = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), Se = (e) => ({ type: "ref", of: "card", about: e }), rr = (e) => ({ map: e }), ht = Ce(["map"], Q.notMap), it = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), yr = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Oe(120, "The new name, 1 to 120 characters of plain text.") },
    boards: st,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: ue("The lane or step."), label: Oe(80, "The new name, 1 to 80 characters of plain text.") },
    boards: st,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: Se("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: st,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Oe(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": Q.releaseLanes, "customer-interviews": Q.keepsLanes, "experiment-budget": Q.keepsLanes, map: Q.mapAddLane, ...gr }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: ue("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": Q.releaseLanes, "customer-interviews": Q.keepsLanes, "experiment-budget": Q.keepsLanes, ...gr }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: ue("The lane or step it starts in."),
      label: Oe(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: it("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: it("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: it("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...Is],
    refusals: { "release-plan": Q.releaseCards, "customer-interviews": Q.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: Se("The card or token.") },
    boards: st,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: Se("The card or token."),
      lane: ue("Where it goes."),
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
    fields: { card: Se("The token.") },
    boards: ["map"],
    refusals: ht
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: ue("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: st.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": Q.launchLanes, budget: Q.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: Se("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Vt,
    refusals: { ...rr(Q.mapCardLanes), ...Ce([...Vt, "map"], Q.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: Se("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...Ce(["release-plan", "lanes"], Q.notPoints), map: Q.mapPoints }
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
    refusals: Ce(["lanes"], Q.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: Se("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...Ce(["release-plan"], Q.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: Se("The card."),
      lane: ue("The lane."),
      whenPresent: Oe(160, "What it says when the card is there."),
      whenAbsent: Oe(160, "What it says otherwise."),
      label: Oe(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Vt,
    refusals: { ...rr(Q.mapOutcome), ...Ce([...Vt, "map"], Q.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: Se("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Vt,
    refusals: { ...rr(Q.mapOutcome), ...Ce([...Vt, "map"], Q.businessCards) }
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
    fields: { lane: ue("The lane or step."), before: ue("Present it just before this one.", !0), after: ue("Present it just after this one.", !0) },
    boards: st,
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
    fields: { card: Se("The card the line starts at."), to: Se("The card it points to."), label: Oe(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: io()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: Se("One card."), to: Se("The other card.") },
    boards: ["lanes"],
    refusals: io()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: Se("The card."),
      note: Oe(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: Oe(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: io()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: Se("The card."), note: Oe(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: io()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: Se("The task."),
      duration: it("Its days, 1 to 60.", 60, 1, !0),
      lag: it("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], Q.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: Se("The task that waits."), waitsOn: Se("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], Q.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: Se("The task that waits."), waitsOn: Se("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], Q.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: it("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: Ce(["launch-plan"], Q.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: Se("The deal or line item."), amount: it("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: Ce(["pipeline", "budget"], Q.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: it("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: Ce(["pipeline"], Q.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: ue("The team giving."), to: ue("The team receiving."), amount: it("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: Ce(["budget"], Q.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: it("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: Ce(["budget"], Q.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: Ce(["lanes", "pipeline"], Q.noRules)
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
    refusals: Ce(["lanes", "pipeline"], Q.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Oe(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: Ce(["lanes", "pipeline"], Q.noRules) },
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
      emphasis: zt(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: zt(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: zt(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: zt(["normal", "large"], "Header text size."),
      fill: zt(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: zt(["normal", "compact"], "Card size."),
      lane: ue("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: zt([...Object.keys(ln), "none"], "With lane: its color, or none for its own.")
    },
    boards: st,
    refusals: {}
  }
];
function zt(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function io() {
  return { ...Ce(["lanes"], Q.businessLines), "release-plan": Q.lines, "customer-interviews": Q.lines, "experiment-budget": Q.lines, map: Q.lines };
}
const il = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", qi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
        kind: { enum: qi.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...qi.keys
      }, description: e.about };
  }
}
const As = (e) => "optional" in e && e.optional === !0;
function fc(e) {
  const t = e ? Io(de(e)) : void 0;
  return yr.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, d]) => !As(d)).map(([d]) => d)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, u]) => [d, al(u, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? Q.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const so = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function ll(e, t) {
  const n = !!e.lanes[0]?.station, r = wr(e.lanes, n ? so.step : so.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = wr(e.cards, n ? so.token : so.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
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
function Ao(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function Bi(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function oe(e, t, n = null, r) {
  try {
    return de(e);
  } catch (o) {
    throw new G(Ao(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function dl(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (As(o)) continue;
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
function cl(e, t, n, r, o) {
  const i = structuredClone(e), d = n === "map", u = n === "release-plan", f = ll(i, r), y = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function k(l, b, A, O, $ = null) {
    if (typeof A == "object") {
      const U = l.find((P) => P.id === A.id);
      if (!U) throw new G("That " + O + " is no longer on the workshop.", "gone", $);
      return U;
    }
    const F = l.find((U) => U.id === A);
    if (F) return F;
    try {
      return b.find(A);
    } catch (U) {
      if (!(U instanceof po)) throw U;
      const P = U.reason === "ambiguous" ? "ambiguous_reference" : U.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new G(U.message, P, $, void 0, U.candidates.length ? U.candidates : void 0);
    }
  }
  const x = (l, b = null) => k(i.lanes, f.lanes, l, "lane", b), S = (l, b = null) => k(i.cards, f.cards, l, "card", b), E = (l) => {
    try {
      return x(l);
    } catch {
      return null;
    }
  }, I = (l, b, A = {}, O = !0) => ({ board: l, said: b, changed: O, ...A }), C = (l) => kt(i, l), _ = (l) => d ? "The presentation opens with " + N(l[0].label) + "." : "The presentation now runs " + l.map((b) => N(b.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return Fe().edit(i, t, o, {
      lane: (l) => x(l),
      card: (l) => S(l),
      done: (l, b, A) => I(l, b, A),
      refuse: (l, b = {}) => {
        throw new G(l, b.code ?? "refused", b.laneId ?? null, b.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: l, tray: b, ...A } = t;
    if (b === void 0 && !Object.keys(A).length) throw new G("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (b === void 0 || A.questions === void 0)) throw new G("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const $ = { mode: A.mode ?? O?.mode ?? "practice", tray: b === void 0 ? O.tray : x(b).id, questions: A.questions ?? O.questions }, F = oe({ ...i, quiz: $ }, n), U = F.quiz.questions.length, P = JSON.stringify(F.quiz) !== JSON.stringify(O ?? null);
    return I(F, "The knowledge check has " + U + (U === 1 ? " question" : " questions") + ", " + (F.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, P);
  }
  if (t.kind === "set_appearance") {
    const { kind: l, lane: b, ...A } = t;
    if (!Object.keys(A).length) throw new G("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (b === void 0)) throw new G("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (b !== void 0) {
      const F = typeof b == "string" ? b.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", U = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(ko).find(([R, K]) => (typeof b == "object" ? b.id : F) === R || F === R.slice(2) || F === K.toLowerCase()) : void 0, P = U ? null : x(b);
      O = U ? { key: U[0], label: U[1] } : { key: P.id, label: P.label };
    }
    const $ = Ja(i, A, O);
    return I($.board, $.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, $.changed);
  }
  if (Is.includes(n)) {
    t.kind === "add_card" && Fi(t, n, x(t.lane).id);
    const l = {
      card: (A) => S(A),
      lane: (A) => x(A),
      refuse: (A, O = {}) => {
        throw new G(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (A, O = null, $) => oe(A, n, O, $),
      done: (A, O, $) => I(A, O, $),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, b = Ze(n).edit(i, t, l);
    if (b) return b;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const l = oe(i, n);
      return I(l, "Renamed the " + (d ? "map" : "workshop") + " to " + N(l.title) + ".");
    }
    case "rename_lane": {
      const l = x(t.lane), b = l.label;
      l.label = t.label;
      const A = oe(i, n, l.id);
      return I(A, "Renamed " + N(b) + " to " + N(A.lanes.find((O) => O.id === l.id).label) + ".", { laneId: l.id });
    }
    case "rename_card": {
      const l = S(t.card), b = l.label;
      l.label = t.label;
      const A = oe(i, n, l.laneId, l.id);
      return I(A, "Renamed " + N(b) + " to " + N(A.cards.find((O) => O.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new G("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new G("A lane can hold from 1 to 24 cards.", "refused");
      let l;
      try {
        l = _d(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (A) {
        throw new G(Ao(A.message, n), "refused");
      }
      const b = l.lanes[l.lanes.length - 1];
      return I(l, "Added the lane " + N(b.label) + ".", { laneId: b.id });
    }
    case "remove_lane": {
      const l = x(t.lane), b = i.cards.filter((A) => A.laneId === l.id);
      if (d) {
        if (b.length) throw new G(N(b[0].label) + " is at " + N(l.label) + ". Move it to another step first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new G("A map needs at least two steps.", "refused", l.id);
      } else {
        if (b.length) throw new G(N(l.label) + " holds " + b.length + (b.length === 1 ? " card" : " cards") + ". Move or remove " + (b.length === 1 ? "it" : "them") + " first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new G("A workshop needs at least two columns.", "refused", l.id);
      }
      i.lanes = i.lanes.filter((A) => A !== l);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== l.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== l.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== l.id));
      return ao(i, (A) => A.laneId === l.id), i.behaviour && (i.behaviour = Fe().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && Bi(i), I(oe(i, n), "Removed the " + y.lane + " " + N(l.label) + ".", { laneId: l.id });
    }
    case "add_card": {
      const l = x(t.lane);
      if (d) {
        if (t.allowedLanes !== void 0) throw new G(Q.mapCardLanes, "not_on_this_board", l.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
          const R = Dn(i, "card");
          i.cards.push({ id: R, label: $o(t.label?.trim() || Ht(i)), laneId: l.id, free: !0 });
          const K = oe(i, n, l.id);
          return I(K, "Added " + N(K.cards.find((te) => te.id === R).label) + " to " + N(l.label) + ".", { laneId: l.id, cardId: R });
        }
        let $ = t.label;
        if ($ === void 0) {
          let R = i.cards.length + 1;
          for (; i.cards.some((K) => K.label === "Token " + R); ) R++;
          $ = "Token " + R;
        }
        const F = new Set([...i.lanes, ...i.cards].map((R) => R.id));
        let U = 1;
        for (; F.has("token-" + U); ) U++;
        i.cards.push({ id: "token-" + U, label: $, laneId: l.id });
        const P = oe(i, n, l.id);
        return I(P, "Added " + N(P.cards[P.cards.length - 1].label) + " at " + N(l.label) + ".", { laneId: l.id, cardId: "token-" + U });
      }
      if (Fi(t, n, l.id), i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
      if (l.capacity !== void 0 && C(l.id) >= l.capacity)
        throw new G(N(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
      const b = t.allowedLanes && [...new Set(t.allowedLanes.map(($) => x($).id))];
      let A;
      try {
        A = Wd(i, l.id, { label: t.label?.trim() || Ht(i), ...b && { allowedLaneIds: b } });
      } catch ($) {
        throw new G(Ao($.message, n), "refused", l.id);
      }
      const O = A.cards[A.cards.length - 1];
      return I(A, "Added " + (O.label ? N(O.label) : "an empty card") + " to " + N(l.label) + ".", { laneId: l.id, cardId: O.id });
    }
    case "remove_card": {
      const l = S(t.card);
      if (d && !l.free && i.cards.filter((b) => !b.free).length === 1) throw new G("A map needs at least one token.", "refused", l.laneId, l.id);
      if (u && i.cards.length === 1) throw new G("A release plan needs at least one feature.", "refused", l.laneId, l.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new G("A launch plan needs at least one task.", "refused", l.laneId, l.id);
      if (i.behaviour?.rules.some((b) => b.kind === "write" && b.card === l.id))
        throw new G(N(l.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", l.laneId, l.id);
      i.cards = i.cards.filter((b) => b !== l);
      for (const b of i.cards)
        b.dependsOn?.includes(l.id) && (b.dependsOn = b.dependsOn.filter((A) => A !== l.id), b.dependsOn.length || delete b.dependsOn);
      return ao(i, (b) => b.cardId === l.id), I(oe(Nd(i, l.id), n, l.laneId), "Removed the " + y.card + " " + N(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "move_card": {
      const l = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : E(t.lane), b = S(t.card, l?.id ?? null), A = x(t.lane, b.laneId);
      return t.index !== void 0 && i.rank?.lane === A.id ? se().rankMove(e, b, A, t.index, N, () => L(b, A, t.override === !0), I) : L(b, A, t.override === !0);
    }
    case "advance_card": {
      const l = S(t.card), b = i.lanes.find((O) => O.id === l.laneId), A = b.station.next.map((O) => i.lanes.find(($) => $.id === O)).filter((O) => !!O);
      if (!A.length) throw new G(N(l.label) + " is at " + N(b.label) + ", and no path leads on from there.", "refused", b.id, l.id);
      if (A.length > 1)
        throw new G("From " + N(b.label) + " the path goes to " + A.map((O) => N(O.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + A[0].label + "”.", "refused", b.id, l.id);
      return L(l, A[0]);
    }
    case "set_lane_capacity": {
      const l = x(t.lane), b = i.behaviour && Fe().setLimit(i, l.id, t.capacity, o);
      if (typeof b == "string") throw new G(b, "refused", l.id);
      if (b) return I(b, N(l.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: l.id });
      const A = d ? "token" : u ? "point" : "card";
      if (t.capacity === null)
        return delete l.capacity, I(oe(i, n, l.id), d ? "Removed the limit at " + N(l.label) + "." : N(l.label) + " now holds any number of " + A + "s.", { laneId: l.id });
      const O = u ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new G((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", l.id);
      const $ = u ? i.cards.reduce((F, U) => F + (U.laneId === l.id ? U.points ?? 1 : 0), 0) : C(l.id);
      if ($ > t.capacity)
        throw new G(N(l.label) + " already holds " + $ + " " + A + ($ === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", l.id);
      return l.capacity = t.capacity, I(oe(i, n, l.id), N(l.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
    }
    case "set_card_lanes": {
      const l = S(t.card);
      if (t.lanes === null)
        return delete l.allowedLaneIds, I(oe(i, n, l.laneId, l.id), N(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
      const b = [...new Set(t.lanes.map((O) => x(O)))], A = i.lanes.find((O) => O.id === l.laneId);
      if (!b.includes(A)) throw new G(N(l.label) + " is in " + N(A.label) + " now. Include " + N(A.label) + ", or move the card first.", "refused", A.id, l.id);
      return l.allowedLaneIds = b.map((O) => O.id), I(oe(i, n, l.laneId, l.id), N(l.label) + " can now go only in " + Bt(b.map((O) => N(O.label))) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new G("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (Bi(i), I(oe(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new G("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const l = x(t.for), b = x(t.against);
      if (l === b) throw new G("Weigh two different columns against each other.", "refused", l.id);
      return i.weigh?.for === l.id && i.weigh.against === b.id ? I(i, N(l.label) + " is already weighed against " + N(b.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: b.id }, I(oe(i, n, l.id), "Weighing " + N(l.label) + " against " + N(b.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
    }
    case "set_card_points": {
      const l = S(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new G(Q.notPoints, "not_on_this_board", l.laneId, l.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > zn) throw new G("A card weighs from 1 to " + zn + ".", "refused", l.laneId, l.id);
        const b = Ts(l) === t.points && l.points !== void 0;
        return l.points = t.points, I(oe(i, n, l.laneId, l.id), N(l.label) + " now weighs " + t.points + ".", { laneId: l.laneId, cardId: l.id }, !b);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new G("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
      return l.points = t.points, I(oe(i, n, l.laneId, l.id), N(l.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
    }
    case "set_card_dependencies": {
      const l = S(t.card), b = [...new Set(t.dependsOn.map((O) => S(O)))], A = { laneId: l.laneId, cardId: l.id };
      if (t.mode === "remove") {
        const O = b.filter(($) => l.dependsOn?.includes($.id));
        if (!O.length) throw new G(N(l.label) + " does not depend on " + Bt(b.map(($) => N($.label))) + ".", "refused", l.laneId, l.id);
        return l.dependsOn = l.dependsOn.filter(($) => !O.some((F) => F.id === $)), l.dependsOn.length || delete l.dependsOn, I(oe(i, n, l.laneId, l.id), N(l.label) + " no longer depends on " + Bt(O.map(($) => N($.label))) + ".", A);
      }
      if (!b.length) {
        if (t.mode === "add") throw new G("Name the features " + N(l.label) + " depends on.", "refused", l.laneId, l.id);
        return delete l.dependsOn, I(oe(i, n, l.laneId, l.id), N(l.label) + " no longer depends on anything.", A);
      }
      if (b.includes(l)) throw new G("A feature can’t depend on itself.", "refused", l.laneId, l.id);
      return l.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? l.dependsOn ?? [] : [], ...b.map((O) => O.id)])], I(oe(i, n, l.laneId, l.id), N(l.label) + " now depends on " + Bt(b.map((O) => N(O.label))) + ".", A);
    }
    case "set_outcome": {
      const l = S(t.card), b = x(t.lane), A = i.signals ?? (i.signals = []), O = t.label, $ = O === void 0 ? A.filter((R) => R.cardId === l.id && R.laneId === b.id) : A.filter((R) => R.cardId === l.id && R.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && $.length > 1) throw new G("Two outcomes on this card have that name.", "refused", b.id, l.id);
      if (!$.length && A.length >= 24) throw new G("A workshop can have up to 24 outcomes. Remove one first.", "refused", b.id, l.id);
      let F = 1;
      for (; A.some((R) => R.id === "signal-" + F); ) F++;
      const P = { label: O ?? $[0]?.label ?? (l.label + " in " + b.label).slice(0, 80).trim(), cardId: l.id, laneId: b.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return $.length ? Object.assign($[0], P) : A.push({ id: "signal-" + F, ...P }), I(oe(i, n, b.id, l.id), "When " + N(l.label) + " is in " + N(b.label) + " the workshop says " + N(t.whenPresent) + ". Otherwise it says " + N(t.whenAbsent) + ".", { laneId: b.id, cardId: l.id });
    }
    case "remove_outcome": {
      const l = S(t.card), b = (i.signals ?? []).filter((A) => A.cardId === l.id);
      if (t.outcome === void 0) {
        if (!b.length) throw new G(N(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
        ao(i, (A) => A.cardId === l.id);
      } else {
        const A = k(b, wr(b, "outcomes?", "outcome"), t.outcome, "outcome", l.laneId);
        ao(i, (O) => O.id === A.id);
      }
      return I(oe(i, n, l.laneId, l.id), "Removed the outcome from " + N(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_presentation_order": {
      const l = t.lanes.map((b) => x(b));
      if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new G("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = l.map((b) => b.id), I(oe(i, n), _(l));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new G("Say before or after, not both.", "invalid_edit");
      const l = x(t.lane), b = t.before ?? t.after, A = b === void 0 ? void 0 : x(b);
      if (A && A.id === l.id) throw new G("Choose two different scenes.", "refused", l.id);
      const O = Zr(i).filter(($) => $.id !== l.id);
      return O.splice(A ? O.findIndex(($) => $.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = O.map(($) => $.id), I(oe(i, n, l.id), _(O), { laneId: l.id });
    }
    case "add_station": {
      const l = x(t.from);
      let b;
      try {
        b = ws(i, l.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new G(O.message, "refused", l.id);
      }
      const A = b.lanes[b.lanes.length - 1];
      return I(b, "Added a path from " + N(l.label) + " to " + N(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const l = x(t.before), b = t.from === void 0 ? void 0 : x(t.from), A = b ? [b] : i.lanes.filter((F) => F.station.next.includes(l.id));
      if (b && !b.station.next.includes(l.id))
        throw new G("There is no path from " + N(b.label) + " to " + N(l.label) + ". Try “Add " + t.label + " after " + b.label + "”.", "refused", b.id);
      if (!A.length) throw new G("Nothing leads to " + N(l.label) + " yet. Try “Add " + t.label + " after " + l.label + "”.", "refused", l.id);
      let O;
      try {
        O = ws(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (F) {
        throw new G(F.message, "refused", l.id);
      }
      const $ = O.lanes[O.lanes.length - 1];
      for (const F of O.lanes)
        A.some((U) => U.id === F.id) && (F.station.next = [...new Set(F.station.next.map((U) => U === l.id ? $.id : U))]);
      return $.station.next = [l.id], I(oe(O, n, $.id), "Added " + N($.label) + " before " + N(l.label) + ".", { laneId: $.id });
    }
    case "connect_stations": {
      const l = x(t.from), b = x(t.to);
      if (l.id === b.id) throw new G("Connect two different steps.", "refused", l.id);
      return l.station.next.includes(b.id) ? I(i, N(l.label) + " already leads to " + N(b.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(b.id), I(oe(i, n, l.id), "Connected " + N(l.label) + " to " + N(b.label) + ".", { laneId: l.id }));
    }
    case "disconnect_stations": {
      const l = x(t.from), b = x(t.to);
      if (!l.station.next.includes(b.id)) throw new G("There is no path between " + N(l.label) + " and " + N(b.label) + ".", "refused", l.id);
      return l.station.next = l.station.next.filter((A) => A !== b.id), I(oe(i, n, l.id), "Removed the path from " + N(l.label) + " to " + N(b.label) + ".", { laneId: l.id });
    }
    case "set_station_outcome": {
      const l = x(t.station);
      return l.station.outcome = t.outcome, I(oe(i, n, l.id), "Changed what happens at " + N(l.label) + ".", { laneId: l.id });
    }
    case "set_station_position": {
      const l = x(t.station);
      return Object.assign(l.station, { column: t.column, row: t.row }), I(oe(i, n, l.id), "Moved " + N(l.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: l.id });
    }
    case "set_station_image": {
      const l = x(t.station);
      return t.image === null ? (delete l.station.image, I(oe(i, n, l.id), "Removed the image at " + N(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: t.image.src, alt: t.image.alt }, I(oe(i, n, l.id), "Updated the image at " + N(l.label) + ".", { laneId: l.id }));
    }
    case "set_station_image_alt": {
      const l = x(t.station);
      if (!l.station.image) throw new G("Add a station image before changing its description.", "refused", l.id);
      return l.station.image.alt = t.alt, I(oe(i, n, l.id), "Updated the image description at " + N(l.label) + ".", { laneId: l.id });
    }
    case "connect_cards":
    case "connect_note": {
      const l = S(t.card);
      let b = l.id, A, O;
      if (t.kind === "connect_cards") {
        const R = S(t.to, l.laneId);
        if (R.id === l.id) throw new G("A line joins two different cards.", "refused", l.laneId, l.id);
        A = R.id, O = N(R.label);
      } else {
        const R = t.note.trim();
        if (i.cards.some((K) => K.id === R) || i.lanes.some((K) => K.id === R))
          throw new G("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
        A = R, O = "the note " + R, t.direction === "from_note" && ([b, A] = [A, b]);
      }
      const $ = ra(i, b, A, t.label ? { label: t.label } : {}), F = Rn(i, $);
      if (F) throw new G(F, "refused", l.laneId, l.id);
      const U = yo(i, $), P = b === l.id;
      return I(
        U,
        P ? "Drew a line from " + N(l.label) + " to " + O + "." : "Drew a line from " + O + " to " + N(l.label) + ".",
        { laneId: l.laneId, cardId: l.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const l = S(t.card), b = t.kind === "disconnect_cards" ? S(t.to, l.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? N(i.cards.find((F) => F.id === b).label) : "the note " + b, O = (F) => F.parentId === l.id && F.childId === b || F.parentId === b && F.childId === l.id, $ = i.lines ?? [];
      return $.some(O) ? (i.lines = $.filter((F) => !O(F)), I(oe(i, n, l.laneId, l.id), "Took away the line between " + N(l.label) + " and " + A + ".", { laneId: l.laneId, cardId: l.id })) : I(e, N(l.label) + " and " + A + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
    }
  }
  throw new G("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(l, b, A = !1) {
    const O = { laneId: b.id, cardId: l.id };
    if (l.laneId === b.id)
      return I(e, N(l.label) + " is already " + (d ? "at " : "in ") + N(b.label) + ".", O, !1);
    const $ = $t(e, l.id, b.id);
    if (!$) {
      const F = wt(e, l.id, b.id) ?? "That move is not available.", U = Bn(e, l.id, b.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && U) return I(oe(U, n, b.id, l.id), "Moved " + N(l.label) + " to " + N(b.label) + " anyway. " + F, O);
      const P = new G(F, "refused", b.id, l.id);
      throw U && (P.overridable = !0), P;
    }
    return I(oe($, n, b.id, l.id), "Moved " + N(l.label) + " to " + N(b.label) + ".", O);
  }
}
function Fi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new G(r === "amount" ? Q.notAmounts : Q.notTasks, "not_on_this_board", n);
}
function ao(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function et(e, t, n = {}) {
  const r = (x) => ({ refused: { index: 0, kind: null, laneId: null, ...x } });
  let o;
  try {
    o = de(e);
  } catch (x) {
    return r({ reason: "The workshop cannot be read: " + (x instanceof Error ? x.message : String(x)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], u = [], f = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [x, S] of t.entries()) {
    const E = S?.kind, I = yr.find(($) => $.kind === E);
    if (!S || typeof S != "object" || !I)
      return r({
        index: x,
        kind: typeof E == "string" ? E : null,
        code: "invalid_edit",
        reason: "There is no edit called " + N(String(E)) + ". The edits are " + Bt(yr.map(($) => $.kind)) + "."
      });
    const C = dl(S, I);
    if (C) return r({ index: x, kind: I.kind, code: "invalid_edit", reason: C });
    const _ = Io(o);
    if (!I.boards.includes(_))
      return r({ index: x, kind: I.kind, code: "not_on_this_board", reason: I.refusals[_] ?? "This workshop does not take " + I.kind + "." });
    const L = (S.kind === "move_card" || S.kind === "set_task" || S.kind === "nest_card" || S.kind === "place_tile") && S.override !== !0, l = ($, F) => {
      if (!L || $ !== "refused") return { reason: F };
      const U = et(o, [{ ...S, override: !0 }], n);
      return "refused" in U ? { reason: F } : { reason: U.report.overrides?.[0]?.sentence ?? F, overridable: !0 };
    };
    let b;
    try {
      b = cl(o, S, _, n.selection, f);
    } catch ($) {
      if (!($ instanceof G)) throw $;
      const F = $.overridable ? { reason: $.reason, overridable: !0 } : l($.code, $.reason);
      return r({
        index: x,
        kind: I.kind,
        ...F,
        code: $.code,
        laneId: $.laneId,
        ...$.cardId && { cardId: $.cardId },
        ...$.candidates && { candidates: $.candidates },
        ...$.limits && { limits: $.limits }
      });
    }
    const A = o.behaviour && !il(I.kind) && I.kind !== "set_appearance" ? Fe().check(o, b.board) : null;
    if (A && "refused" in A)
      return r({ index: x, kind: I.kind, ...l("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const O = hl(o, b.board);
    if (O) return r({ index: x, kind: I.kind, reason: O, code: "not_on_this_board", laneId: b.laneId ?? null });
    if (S.override === !0)
      for (const $ of b.board.cards)
        $.override && Sd(o, $) && u.push({ index: x, cardId: $.id, laneId: $.laneId, fromLaneId: $.override.from, sentence: $.override.sentence });
    o = b.board, d.push({
      index: x,
      kind: I.kind,
      said: b.said,
      changed: b.changed ?? !0,
      ...b.laneId && { laneId: b.laneId },
      ...b.cardId && { cardId: b.cardId }
    });
  }
  const y = new Map(i.cards.map((x) => [x.id, x.laneId])), k = o.cards.flatMap((x) => {
    const S = y.get(x.id);
    return S === void 0 || S === x.laneId ? [] : [{ cardId: x.id, fromLaneId: S, toLaneId: x.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: k, ...u.length && { overrides: u } } };
}
function ul(e, t) {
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
    const i = Ze(n).fixed?.(e, t);
    if (i) return i;
    const d = e.lanes.find((u) => {
      const f = t.lanes.find((y) => y.id === u.id);
      return u.floor !== f.floor || u.cap !== f.cap || u.capacity !== f.capacity;
    });
    if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? Q.launchLanes : n && Ze(n).fixed?.(e, t) || null;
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
  grid: "grid sheet",
  axis: "axis board"
};
function hl(e, t) {
  const n = de(e), r = Io(n);
  let o;
  try {
    o = de(t);
  } catch (f) {
    return Ao(f instanceof Error ? f.message : String(f), r);
  }
  const i = Io(o), d = (f, y) => f.lanes.length === y.lanes.length && f.lanes.every((k) => y.lanes.some((x) => x.id === k.id)), u = (f, y) => f.lanes.every((k, x) => y.lanes[x]?.id === k.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(n, o) ? Q.keepsCards : Q.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(n, o)) return Q.keepsOrder;
  if (me(n) && i === r && r !== "grid" && !(d(n, o) && u(n, o))) return gr[r];
  if (me(n) && i === r) {
    const f = ul(n, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(n, o)) return Q.releaseLanes;
    if (!u(n, o)) return Q.releaseOrder;
    if (o.cards.some((f) => !n.cards.some((y) => y.id === f.id))) return Q.releaseCards;
  }
  return r !== i ? "This board is a " + fl[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? Fe().replacement(n, o) : null;
}
const pl = ["single", "multi", "truefalse", "order", "match", "sort"], ml = ["place", "estimate", "rank", "tree", "slot"], hc = ["connect", "quadrant", "spot", "band", "route"], pc = (e) => pl.includes(e), mc = (e) => ml.includes(e), wc = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], Ot = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), wl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, fe = (e) => {
  throw new Error(e);
}, kr = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : fe(t), tn = (e, t) => typeof e == "string" && wl.test(e) ? e : fe(t);
function Di(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? fe(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? fe("Use plain text without control characters.") : e.trim();
}
const br = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && fe(n + " does not take " + r + ".");
};
function gl(e, t, n) {
  const r = kr(e, "A knowledge check’s questions are an object.");
  br(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && fe("A knowledge check is for practice or graded.");
  const o = tn(r.tray, "Name the column answer chips start in.");
  t.includes(o) || fe("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Ot.questions) && fe("A knowledge check has 1 to " + Ot.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = r.questions.map((f, y) => {
    const k = kr(f, "A question is an object.");
    br(k, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const x = tn(k.qid, "Question IDs are short alphanumeric slugs.");
    d.has(x) && fe("Each question has its own ID."), d.add(x);
    const S = Di(k.prompt, Ot.prompt, "Question " + (y + 1));
    (!Array.isArray(k.lanes) || k.lanes.length < 1 || k.lanes.length > Ot.columns) && fe("Question " + (y + 1) + " has 2 to " + Ot.columns + " columns to answer in.");
    const E = k.lanes.map((C) => tn(C, "Name a question’s columns by their IDs."));
    new Set(E).size !== E.length && fe("Question " + (y + 1) + " names each column once."), E.some((C) => !t.includes(C)) && fe("Question " + (y + 1) + " names a column that is not on the board."), E.includes(o) && fe("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: x, prompt: S, lanes: E, cards: [] };
    return k.labels !== void 0 && ((!Array.isArray(k.labels) || k.labels.length !== E.length) && fe("Question " + (y + 1) + " says what each of its columns says, one each."), I.labels = k.labels.map((C) => Di(C, Ot.label, "A choice"))), (!Array.isArray(k.cards) || k.cards.length < 1 || k.cards.length > Ot.sortCards) && fe("Question " + (y + 1) + " has 1 to " + Ot.sortCards + " answer chips."), I.cards = k.cards.map((C) => {
      const _ = tn(C, "Name a question’s answer chips by their IDs.");
      return n.includes(_) || fe("Question " + (y + 1) + " names an answer chip that is not on the board."), i.has(_) && fe("Each answer chip answers one question."), i.add(_), _;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: u };
}
const gc = (e, t) => se().readAnswerQuestions(e, t), yc = (e, t, n) => se().readQuizKeyEntry(e, t, n);
function yl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const kc = (e, t) => se().readQuizKey(e, t);
function kl(e, t) {
  const n = e.quiz ?? fe("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && fe("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = kr(o, "A placement is an object.");
    br(i, ["cardId", "laneId", "index"], "A placement");
    const d = tn(i.cardId, "A placement names a chip by its ID."), u = tn(i.laneId, "A placement names a column by its ID."), f = n.questions.find((k) => k.cards.includes(d)) ?? fe("That chip is not an answer on this board.");
    r.has(d) && fe("Place each chip once."), r.add(d), u !== n.tray && !f.lanes.includes(u) && fe("That chip answers question " + (n.questions.indexOf(f) + 1) + ": put it in one of its columns.");
    const y = i.index === void 0 ? 0 : i.index;
    return (typeof y != "number" || !Number.isInteger(y) || y < 0 || y > 24) && fe("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: u, index: y };
  });
}
function bc(e, t) {
  const n = kl(e, t), r = new Map(n.map((f) => [f.cardId, f])), o = e.cards.map((f) => r.has(f.id) ? { ...f, laneId: r.get(f.id).laneId } : { ...f }), i = (f, y) => r.has(f.id) ? r.get(f.id).index : 25 + y, d = o.map((f, y) => ({ card: f, i: y, r: i(f, y) })), u = e.lanes.flatMap((f) => d.filter((y) => y.card.laneId === f.id).sort((y, k) => y.r - k.r || y.i - k.i).map((y) => y.card));
  return { ...e, cards: u };
}
function vc(e, t) {
  const n = e.quiz ?? fe("This board is not a knowledge check."), r = n.questions.find((y) => y.qid === t) ?? fe("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((y) => o.has(y.id)).map((y) => {
    const k = r.lanes.indexOf(y.id);
    return k >= 0 && r.labels ? { ...y, label: r.labels[k] } : { ...y };
  }), d = new Set(r.cards), u = yl(e), f = e.behaviour && u ? { ...e.behaviour, rules: e.behaviour.rules.map((y) => y.id === u.id ? { ...y, questions: u.questions.filter((k) => k.qid === t) } : y) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((y) => d.has(y.id)).map((y) => ({ ...y })),
    quiz: { ...n, questions: [{ ...r }] },
    ...f && { behaviour: f }
  };
}
const xc = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Ic(e, t, n) {
  return se().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Ac(e) {
  return e.score + " of " + e.max;
}
const dn = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function bl(e) {
  const t = e.label ?? "";
  for (const n of [dn.right, dn.wrong])
    if (t.startsWith(n.icon + " ") && e.look?.borderColor === n.borderColor && e.look?.borderWidth === n.borderWidth) return t.slice(n.icon.length + 1);
  return t;
}
function Sc(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? dn.right : dn.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
const Cc = (e) => se().answerRuleSentence(e), Oc = (e, t, n) => se().answerRuleCheck(e, t, n);
function vl(e) {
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
const xl = ["after-answer", "always", "host"], Ec = ["counts", "distribution", "rank", "heat", "edges"];
function $c(e) {
  if (!xl.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function Ss(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return se().readDistribution(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: d, ...u } = n;
    return Ss(u, t);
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
function Il(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function Cs(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function Al(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Sl(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((x) => x.kind === "write" && x.on).map((x) => x.card) ?? []), o = e.cards.filter((x) => x.laneId === t);
  if (r.size && o.length && o.every((x) => r.has(x.id))) return n ? "Your answer" : "";
  const i = Il(e);
  if (!i || t === e.quiz?.tray) return null;
  const d = e.tally?.viewer === "host";
  if (i.show === "host" && !d) return null;
  if (i.show === "after-answer" && !d && !Cs(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: u, total: f } = Al(e), y = u[t] ?? 0, k = f ? Math.round(100 * y / f) : 0;
  return n ? k + " percent, " + y + " of " + f : k + "% · " + y;
}
const qt = Object.freeze({
  fontSize: 14,
  fontFamily: "Arial, sans-serif",
  fontColor: "#000000",
  borderColor: "#cccccc",
  borderWidth: 1,
  backgroundColor: "#f0f0f0"
}), ir = Object.freeze({
  text: Object.freeze({
    shape: "rectangle",
    width: 270,
    height: 40,
    style: Object.freeze({
      opacity: 0,
      borderOpacity: 0,
      textOpacity: 1,
      backgroundColor: "#ffffff",
      foregroundColor: "#000000",
      fontSize: 20
    })
  }),
  sticky: Object.freeze({
    shape: "roundedrectangle",
    width: 160,
    height: 68,
    style: Object.freeze({
      borderOpacity: 0,
      borderWidth: 0,
      effect: "postItNote",
      backgroundColor: "#fdeea6",
      foregroundColor: "#1b1f1d"
    })
  })
}), Cl = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), vr = (e) => {
  const [t, n, r] = e.map(Cl);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Ol = (e, t) => {
  const [n, r] = [vr(e), vr(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function Os(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; vr(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Ol(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const Hi = Object.freeze({
  backgroundColor: ir.sticky.style.backgroundColor,
  textColor: ir.sticky.style.foregroundColor,
  borderColor: Os(ir.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Nc = "#fffdf6", Ll = 48, Ft = 44, Tt = 4, Et = 40, Ur = 22, Ls = 84, Gi = (e) => Math.min(Ft, Math.max(Ur, Math.ceil(e * 1.45) + 14)), Kr = 98, Ml = 88, Tl = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function Ms(e, t, n, r = 228, o = Ur, i = !0) {
  if (!i) {
    const k = Math.min(r, n), x = t + Kr - Tt - o, S = { x: e + 8, y: t + 6, width: r, height: Math.max(Et, x - Tt - (t + 6)) }, E = { x: e + 8 + Math.round((r - k) / 2), y: x, width: k, height: o };
    return { label: S, counter: E, strip: { x: e + 8, y: S.y + Et + Tt, width: r, height: Ft } };
  }
  const d = { x: e + 8, y: t + 6, width: r - Ll, height: Et }, u = d.y + d.height + Tt, f = Math.min(Ls, n), y = { x: e + 8 + r - Ft - Tt - f, y: u + (Ft - o) / 2, width: f, height: o };
  return { label: d, counter: y, strip: { x: e + 8, y: u, width: r, height: Ft } };
}
function El(e, t, n, r = 228, o = Ur, i = Et) {
  const d = Math.min(Ls, n), u = Math.max(Et, Math.min(i, Kr - 6 - Tt)), f = { x: e + 8, y: t + 6, width: r - d - Tt, height: u }, y = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((Et - o) / 2)), width: d, height: o };
  return { label: f, counter: y, strip: { x: e + 8, y: f.y + Et + Tt, width: r, height: Ft } };
}
function $l(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function sr(e, t, n, r) {
  for (let y = t; y > 11; y--) {
    const k = Math.max(1, Math.floor(n / (y * 0.55)));
    if (e.split(`
`).reduce((S, E) => S + Math.max(1, Math.ceil(E.length / k)), 0) * y * 1.3 <= r) return { text: e, fontSize: y };
  }
  const o = Math.min(t, 11), d = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, d - 1)), f = u.lastIndexOf(" ");
  return { text: (f > d / 2 ? u.slice(0, f) : u).trimEnd() + "…", fontSize: o };
}
function Rc(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Pl(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), u = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...u && { caption: r(u) } };
  }) };
}
const zn = 5, Ts = (e) => e.points ?? 1;
function xr(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? Ts(r) : 0), 0);
}
function Nl(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (f) => ({ laneId: f, label: e.lanes.find((y) => y.id === f)?.label ?? f, weight: xr(e, f) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: u };
}
function Rl(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= zn ? { label: n[1].trim(), weight: r } : { label: t };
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
function _l(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function zc(e, t) {
  return _l(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const Es = ["firstPrint", "secondPrint", "thirdPrint"], $s = {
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
  const n = { ...$s, route: t.route };
  for (const r of Es) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function qc(e = new URLSearchParams()) {
  const t = { ...$s };
  for (const r of Es) {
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
const Fc = ["answer", "arrive", "all-placed", "host"], Wl = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), Dc = (e) => se().readRevealBody(e), Hc = (e, t) => se().readWriteBody(e, t), Gc = (e) => se().revealRuleSentence(e), Uc = (e, t) => se().writeRuleSentence(e, t);
function Ui(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function lo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function Ki(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, Wl.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function zl(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = Bl(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), ql(t), t;
}
function jl(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function ql(e) {
  return e && jl(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function ar(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function Tn(e) {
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
function Bl(e) {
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
const nn = {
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
}, Fl = "var(--slatebox-board-font, system-ui, sans-serif)", Ir = "http://www.w3.org/2000/svg", Yi = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function pt(e, t, n) {
  const r = document.createElementNS(Ir, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Yi(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Yi(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function lr(e, t, n) {
  n && (t.setAttribute("data-board-anim", n.kind), ol() && se().animateOnce(e, t, n));
}
function on(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const u = [];
  for (const f of t)
    if (f.t === "line") {
      const y = pt("line", {
        x1: f.x1,
        y1: f.y1,
        x2: f.x2,
        y2: f.y2,
        "stroke-width": f.width ?? 1,
        ...f.dash ? { "stroke-dasharray": f.dash } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { stroke: f.color });
      e.appendChild(y), lr(e, y, f.anim);
    } else if (f.t === "rect") {
      const y = pt("rect", {
        x: f.x,
        y: f.y,
        width: Math.max(0, f.w),
        height: Math.max(0, f.h),
        rx: f.rx ?? 0,
        ...f.opacity !== void 0 ? { opacity: f.opacity } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { fill: f.color });
      e.appendChild(y), lr(e, y, f.anim);
    } else if (f.t === "text") {
      const y = pt("text", {
        x: f.x,
        y: f.y,
        "font-size": f.size ?? 13,
        "text-anchor": f.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...f.bold ? { "font-weight": 600 } : {},
        ...f.role ? { "data-board-layer": f.role } : {},
        ...f.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: f.color, ...f.halo ? { stroke: f.halo } : {} });
      y.style.setProperty("font-family", f.font ?? Fl), f.lines && f.lines.length > 1 ? f.lines.forEach((k, x) => {
        const S = pt("tspan", { x: f.x, dy: x ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        S.textContent = x < f.lines.length - 1 ? k + " " : k, y.appendChild(S);
      }) : y.textContent = f.text, e.appendChild(y);
    } else {
      if (f.unlink && n) {
        const { cardId: k, waitsOn: x, label: S } = f.unlink, E = x + ">" + k, I = r?.armed === E, C = pt("path", {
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
        }, { stroke: I ? nn.refuse : "transparent" });
        let _ = !1;
        C.addEventListener("pointerdown", (L) => {
          L.stopPropagation(), _ = L.pointerType === "touch" || L.pointerType === "pen";
        }), C.addEventListener("click", (L) => {
          if (L.stopPropagation(), _ && r && r.armed !== E) {
            r.arm(E);
            return;
          }
          r?.arm(null), n(k, x);
        }), C.addEventListener("keydown", (L) => {
          L.key !== "Enter" && L.key !== " " || (L.preventDefault(), L.stopPropagation(), n(k, x));
        }), C.addEventListener("focus", () => {
          C.style.setProperty("stroke", nn.accept), C.setAttribute("opacity", "0.35");
        }), C.addEventListener("blur", () => {
          I || (C.style.setProperty("stroke", "transparent"), C.removeAttribute("opacity"));
        }), e.appendChild(C), u.push(C);
      } else if (f.pick && o) {
        const { key: k, label: x } = f.pick, S = pt("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": k,
          "data-board-pick": "",
          "aria-label": x,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        S.addEventListener("pointerdown", (E) => E.stopPropagation()), S.addEventListener("click", (E) => {
          E.stopPropagation(), o(k);
        }), S.addEventListener("keydown", (E) => {
          E.key !== "Enter" && E.key !== " " || (E.preventDefault(), E.stopPropagation(), o(k));
        }), S.addEventListener("focus", () => {
          S.style.setProperty("stroke", nn.accept), S.setAttribute("opacity", "0.35");
        }), S.addEventListener("blur", () => {
          S.style.setProperty("stroke", "transparent"), S.removeAttribute("opacity");
        }), e.appendChild(S), u.push(S);
      }
      const y = pt(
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
      if (e.appendChild(y), lr(e, y, f.anim), f.arrow) {
        const { x: k, y: x, angle: S } = f.arrow;
        e.appendChild(pt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${k} ${x}) rotate(${S})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const k = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, x = pt("text", {
          x: k.x,
          y: k.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: nn.refuse });
        x.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(x);
      }
    }
  d && u.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Ji(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function Dl(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(Ir, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(Ir, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && Ji(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let f = null, y;
  const k = {
    armed: null,
    arm(S) {
      clearTimeout(y), k.armed = S, S && (y = setTimeout(() => k.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && x.draw(...f);
    }
  }, x = {
    draw(S, E, I) {
      if (d || !r) return;
      f = [S, E, I];
      const { origin: C } = I, _ = t(E ?? S, I, S), L = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${C.x} ${C.y})`), A.toggleAttribute("data-workshop-focused", !!I.boardFocused);
      on(o, _.filter((A) => !L(A)), I.onUnlink, k, I.onPick), on(i, _.filter(L));
      const l = I.above && I.above.parentNode === r ? I.above : null, b = l ? l.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, b === o ? o.nextSibling : b), i.firstChild && (i.parentNode !== r || Ji(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, u?.disconnect(), clearTimeout(y), o.remove(), i.remove();
    }
  };
  return x;
}
let co = null, Ar = null;
function mo() {
  return co || (co = import("./dropCues-DzJp_Dgl.mjs").then((e) => Ar = e, (e) => {
    throw co = null, e;
  })), co;
}
function Hl(e) {
  let t = null, n = !1, r = null;
  return {
    now: () => t ?? (Ar && !n ? t = Ar.createCardCues(e) : null),
    /** Run `then` once the chunk has arrived (the latest asked for only; never after the board went). */
    whenReady(o) {
      const i = !r;
      r = o, i && mo().then(() => {
        const d = r;
        r = null, n || d?.();
      }, (d) => {
        r = null, console.warn("WORKSHOP: the drop cues could not load", d);
      });
    },
    clear() {
      r = null, t?.clear();
    },
    destroy() {
      n = !0, r = null, t?.destroy();
    }
  };
}
const Ie = {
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
}, uo = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, Gl = (e) => e.replace(/\.$/, ""), Ul = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Yr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return Kl(e);
  const t = [], n = Nl(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, u = (f) => t.push(d ? { ...f, warn: d } : f);
    if (i.kind === "bin" && i.lane) u({ icon: "bin", text: uo(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) u({ icon: "gate", text: uo(e, i.into) + " needs " + (i.needs ?? []).map((f) => Ul[f] ?? f).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, y) => [r[y], f]) });
      else {
        const f = i.from, y = i.to.filter((k) => Math.abs(r.indexOf(k) - r.indexOf(f)) === 1).map((k) => [f, k]);
        u({ icon: "oneway", text: uo(e, f) + " → " + i.to.map((k) => uo(e, k)).join(" or ") + " only", seams: y });
      }
  }
  return t;
}
function Kl(e) {
  if (!Xa()) return [];
  let t;
  try {
    t = Fe().lines(e);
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
const mt = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function Ps(e, t, n, r, o = 12) {
  const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (y, k, x) => `A${+k * i} ${+x * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (y, k, x) => `${+(t + +k * i).toFixed(1)},${+(n + +x * i).toFixed(1)}`), u = (f, y = 1.6) => ({ t: "path", d: d(f), color: r, width: y * i });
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
const Jr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function rn(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + mt(e.text, 13 * t, n) + 10 * t);
}
function $n(e, t, n, r, o = {}) {
  const i = 24 * r, d = 10 * r, u = n.icon ? 17 * r : 0, f = o.width ?? rn(n, r, o.bold), y = o.ink ?? Ie.chipInk, k = [{
    t: "path",
    d: Jr(e, t, f, i, i / 2),
    color: n.warn ? Ie.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? Ie.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && k.push(...Ps(n.icon, e + d, t + 6 * r, y, 12 * r));
  const x = o.width !== void 0 && !n.icon;
  return k.push({
    t: "text",
    x: x ? e + f / 2 : e + d + u,
    y: t + 16.5 * r,
    text: n.text,
    color: y,
    size: 13 * r,
    role: o.role ?? "legend",
    ...x && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), k;
}
const Jl = (e, t) => Math.round(24 * t + mt(e.toUpperCase(), 13 * t, !0) * 1.22);
function Qi(e, t, n, r, o = Ns) {
  return [
    { t: "path", d: Jr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...Ps(e, t - 6, n - 6, o.badgeInk)
  ];
}
const Ns = {
  title: Ie.title,
  chip: Ie.chip,
  chipInk: Ie.chipInk,
  kicker: Ie.focus,
  kickerInk: Ie.focusInk,
  badge: Ie.badge,
  badgeInk: Ie.badgeInk,
  badgeLine: Ie.badgeLine
};
function Sr(e) {
  const t = e.appearance?.palette;
  if (!t) return Ns;
  const n = Dr(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Zi = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function Cr(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), d = [];
  let u = "";
  for (const k of i) {
    const x = u ? u + " " + k : k;
    u && mt(x, t, o) > n ? (d.push(u), u = k) : u = x;
  }
  if (u && d.push(u), d.length <= r) return d;
  const f = d.slice(0, r);
  let y = f[r - 1];
  for (; y.length > 1 && mt(y + "…", t, o) > n; ) y = y.replace(/\s*\S+$/, "") || y.slice(0, -1);
  return f[r - 1] = y.replace(/[\s,.;:–-]+$/, "") + "…", f;
}
function Ql(e, t, n, r = 3) {
  let o = Cr(e, t, n, r);
  const i = o.length;
  if (i < 2 || o[i - 1].endsWith("…")) return o;
  for (let d = n - 8; d >= n / 2; d -= 8) {
    const u = Cr(e, t, d, r);
    if (u.length !== i || u[i - 1].endsWith("…")) break;
    o = u;
  }
  return o;
}
const Zl = "Preview · not added yet", Or = 24, jn = 6, Xl = 2.5, Lr = (e) => Math.round(Math.min(jn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, wo = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Rs(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(jn, Math.max(1, n.scale ?? 1)), d = i > Xl || n.lesson ? [] : Yr(e), u = n.lesson ? Or : 18, f = u * i, y = (n.lesson ? Or + 12 : 30) * i, k = (we, ce) => {
    const ne = (n.narrow && ce <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (mt(we, u * ce, !0) <= ne) return we;
    const he = Math.max(3, Math.floor(ne / (u * ce * 0.58)) - 1);
    return we.slice(0, he).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, x = e.callout, S = !x || !!x.text, E = Math.min(i, 1.6), I = 26 * E, C = Math.round(I * 1.24), _ = 1.15 * E, L = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, l = x ? Cr(x.text ?? e.title, I, L, 4) : [], b = k(e.title, i), O = !!n.lesson && S && !d.length && mt(e.title, f, !0) > t.width - 4 ? Ql(e.title, f, t.width - 4) : [b], $ = O.join(" "), F = Math.round(f * 1.2), U = (O.length - 1) * F, P = t.width, R = [], K = [S ? 2 + mt(k(e.title, 1), u, !0) + 14 : 2];
  n.narrow && d.length && (K[0] = 1 / 0, K.push(2));
  for (const we of d) {
    const ce = rn(we, 1);
    let ne = K.findIndex((he) => he + ce <= P);
    ne < 0 && (K.push(2), ne = K.length - 1), R.push({ x: K[ne], row: ne, item: we, width: ce }), K[ne] += ce + 6;
  }
  const te = r + t.width, J = R.flatMap((we) => {
    const ce = r + Math.round(we.x * i);
    let ne = we.item, he = rn(ne, i);
    if (ce + he > te) {
      let Le = ne.text;
      const Pe = (Xe) => ce + rn({ ...ne, text: Xe + "…" }, i) <= te;
      for (; Le.length > 1 && !Pe(Le); ) Le = Le.replace(/\s*\S+$/, "") === Le ? Le.slice(0, -1) : Le.replace(/\s*\S+$/, "") || Le.slice(0, -1);
      if (!Pe(Le)) return [];
      ne = { ...ne, text: Le.replace(/[\s,.;:–-]+$/, "") + "…" }, he = rn(ne, i);
    }
    return [{ x: ce, row: we.row, item: ne, width: he }];
  }), z = !S && !R.length ? 0 : Math.max(1, ...R.map((we) => we.row + 1)), D = o - 14 * i - z * y - U, _e = 24 * _, Me = x ? D - (z ? 6 * i : 0) - l.length * C - 10 * E - _e : D, We = x ? Jl(x.kicker, _) : 0, Ee = x ? r + 2 + Math.max(We, ...l.map((we) => mt(we, I, !0))) : r, H = !!(n.focused || n.draft), V = n.narrow ? 8 : 16, nt = H ? { x: r - V, y: Me - 18 * i, width: t.width + 2 * V, height: o + t.height + V - (Me - 18 * i) } : null, ke = Math.max(i, n.tagScale ?? i), be = nt ? nt.y - 12 * ke : Me, $e = Math.max(S ? r + 2 + Math.max(...O.map((we) => mt(we, f, !0))) : r, Ee);
  return {
    k: i,
    tagK: ke,
    legend: d,
    placed: J,
    rows: z,
    title: $,
    titleLines: O,
    titleLead: F,
    titleShown: S,
    titleY: D,
    titleSize: f,
    titleRight: $e,
    rowH: y,
    frame: nt,
    top: be,
    callout: x ? { kicker: x.kicker, y: Me, kickerK: _, kickerH: _e, kickerWidth: We, prompt: l, promptSize: I, promptLead: C, promptScale: E } : null
  };
}
function Mr(e, t, n = {}) {
  const r = Rs(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((k) => k.x + k.width)), d = o ? o.x : 0, u = r.top, f = Math.max(o ? o.x + o.width : t.width, i), y = o ? o.y + o.height : t.height;
  return { x: d, y: u, width: f - d, height: y - u };
}
function Xi(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleLines: u, titleLead: f, titleShown: y, titleY: k, titleSize: x, rowH: S, frame: E, callout: I } = Rs(e, t, n), C = !!n.lesson, _ = t.x ?? 0, L = Sr(e), l = [];
  if (E) {
    const b = Jr(E.x, E.y, E.width, E.height, 18);
    n.focused && l.push({ t: "path", d: b, color: Ie.focus, width: 12, strokeOpacity: 0.1, fill: Ie.focusTint, role: "focus-glow" }), l.push({
      t: "path",
      d: b,
      color: n.focused ? Ie.focus : Ie.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (I) {
    l.push(...$n(_ + 2, I.y, { text: I.kicker.toUpperCase() }, I.kickerK, { fill: L.kicker, ink: L.kickerInk, bold: !0, role: "board-callout-kicker", width: I.kickerWidth }));
    const b = I.y + I.kickerH + 10 * I.promptScale + I.promptSize * 0.92;
    l.push({
      t: "text",
      x: _ + 2,
      y: b,
      text: I.prompt.join(" "),
      lines: I.prompt,
      lineHeight: I.promptLead,
      color: L.title,
      size: I.promptSize,
      bold: !0,
      role: "board-callout",
      font: Zi
    });
  }
  y && l.push({
    t: "text",
    x: _ + 2,
    y: k + (C ? Or + 3 : 19) * r,
    text: d,
    color: L.title,
    size: x,
    bold: !0,
    role: "board-title",
    ...u.length > 1 && { lines: u, lineHeight: f },
    ...C && { font: Zi }
  });
  for (const b of i) l.push(...$n(b.x, k + b.row * S + 2 * r, b.item, r, { fill: L.chip, ink: L.chipInk }));
  if (E) {
    const b = E.y - 12 * o;
    if (n.focused) {
      const A = { text: "Editing" };
      l.push(...$n(E.x + 18, b, A, o, { fill: Ie.focus, ink: Ie.focusInk, bold: !0, role: "focus-tag" })), l.push(...$n(
        E.x + 18 + rn(A, o, !0) + 6 * o,
        b,
        { text: "Done" },
        o,
        { fill: Ie.halo, ink: Ie.focus, line: Ie.focus, bold: !0, role: "focus-done" }
      ));
    } else
      l.push(...$n(E.x + 18, b, { text: Zl }, o, { fill: Ie.previewFill, ink: Ie.previewInk, bold: !0, role: "draft-tag" }));
  }
  return l;
}
function Vi(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((d) => d.laneId === i);
  for (const i of Yr(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: u, strip: f } = Ms(d.x, d.y, 0);
      r.push(...Qi(i.icon, u.x + Ft / 2, f.y + f.height / 2, "badge-" + i.lane, Sr(e)));
    }
    for (const [u, f] of i.seams ?? []) {
      const y = o(u), k = o(f);
      !y || !k || y.row !== k.row || r.push(...Qi(i.icon, (y.x + y.width + k.x) / 2, y.y + Kr + Ml / 2, "seam-" + u + ">" + f, Sr(e)));
    }
  }
  return r;
}
function Vl(e) {
  const t = Yr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const Kc = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, es = "http://www.w3.org/2000/svg";
function ts(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function ed(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(es, "g") : null, r = typeof document < "u" ? document.createElementNS(es, "g") : null;
  for (const k of [n, r])
    k?.setAttribute("data-board-chrome", ""), k?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (k) => ({ layout: k.layout, focused: k.focused, draft: k.draft, scale: k.scale, tagScale: k.tagScale, narrow: k.narrow, places: k.places, room: k.room, ...k.lesson && { lesson: !0 } }), u = (k, x) => {
    const S = Mr(k.board, k.size, x);
    return { x: k.origin.x + S.x, y: k.origin.y + S.y, width: S.width, height: S.height };
  }, f = (k) => ({ ...d(k), focused: !1, draft: !1, scale: 1, tagScale: 1 }), y = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(k) {
      if (!i) return null;
      const x = Math.min(i.maxScale ?? jn, Lr(k));
      return u(i, { ...d(i), scale: x, tagScale: i.maxScale === 1 ? 1 : wo(k, !!(i.narrow && !i.draft), x) });
    },
    plainBox() {
      return i ? u(i, f(i)) : null;
    },
    paintPlain(k, x) {
      if (!i) return;
      const S = f(i);
      k.removeAttribute("data-workshop-focused"), on(k, Xi(i.board, { width: i.size.width, height: i.size.height }, S)), x && (x.removeAttribute("data-workshop-focused"), on(x, Vi(i.board, S)));
    }
  };
  return ts(e).add(y), {
    draw(k) {
      if (o || !t || !n || !r) return;
      i = k;
      const x = d(k);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${k.origin.x} ${k.origin.y})`), I.toggleAttribute("data-workshop-focused", !!k.focused), I.toggleAttribute("data-workshop-draft", !!k.draft), I.setAttribute("data-board-scope", k.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", Vl(k.board)), on(n, Xi(k.board, { width: k.size.width, height: k.size.height }, x)), on(r, Vi(k.board, x));
      const S = n.querySelector('[data-board-layer="focus-done-box"]');
      if (S && k.onDone) {
        const I = k.onDone;
        S.setAttribute("role", "button"), S.setAttribute("tabindex", "0"), S.setAttribute("aria-label", "Done changing " + k.board.title), S.setAttribute("pointer-events", "all"), S.setAttribute("cursor", "pointer"), S.addEventListener("pointerdown", (C) => C.stopPropagation()), S.addEventListener("click", (C) => {
          C.stopPropagation(), I();
        }), S.addEventListener("keydown", (C) => {
          const _ = C.key;
          _ !== "Enter" && _ !== " " || (C.preventDefault(), C.stopPropagation(), I());
        });
      }
      const E = k.under && k.under.parentNode === t ? k.under : null;
      E ? n.nextSibling !== E && t.insertBefore(n, E) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const k = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], x = k.length ? k : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let S = !1;
      for (const E of x)
        typeof E.animate == "function" && (E.style.setProperty("transform-box", "fill-box"), E.style.setProperty("transform-origin", "left center"), E.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), S = !0);
      return S;
    },
    destroy() {
      o = !0, ts(e).delete(y), n?.remove(), r?.remove();
    }
  };
}
const Tr = "handle-_link-", Er = "handle-_route-", qn = 40, _s = 44;
function dr(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(qn, Math.ceil(_s / t)));
}
function Ws(e) {
  if (e.startsWith(Tr)) return { kind: "link", from: e.slice(Tr.length) };
  if (e.startsWith(Er)) {
    const [t, n] = e.slice(Er.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const zs = (e) => !!e.lanes[0]?.station, Pt = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Qr(e) {
  const { places: t } = lt(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function ns(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, y = Math.min(u, f), k = Math.hypot(i, d) || 1;
  return { x: r + i * y + i / k * n, y: o + d * y + d / k * n };
}
function js(e) {
  if (!zs(e)) return [];
  const t = Qr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = t.get(i);
        if (!d) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, y = ns(o, f, -8), k = ns(d, u, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: y.x, y1: y.y, x2: k.x, y2: k.y });
      }
  }
  return n;
}
function td(e, t) {
  for (const [n, r] of Qr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function qs(e, t, n = qn) {
  if (!zs(e)) return [];
  const r = Qr(e), o = n / qn, i = (u, f, y, k, x) => ({ options: {
    id: u,
    name: k,
    text: x ? "+" : "",
    xPos: t.x + f - n / 2,
    yPos: t.y + y - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: gt(n, n, n / 2),
    backgroundColor: x ? "#2f5fd0" : "#fffef8",
    foregroundColor: x ? "#ffffff" : "#2f5fd0",
    borderColor: x ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const u of e.lanes) {
    const f = r.get(u.id);
    f && d.push(i(Tr + u.id, f.x + f.width, f.y + f.height, "Draw a path from " + u.label, !0));
  }
  for (const u of js(e))
    d.push(i(Er + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + Pt(e, u.from) + " to " + Pt(e, u.to), !1));
  return d;
}
function nd(e, t) {
  const n = Ws(t);
  return n ? n.kind === "link" ? `Draw a path from ${Pt(e, n.from)}: drag it onto another step.` : `End of the path from ${Pt(e, n.from)} to ${Pt(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function od(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((d) => d.id === t.from);
  if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Pt(e, n)}.` };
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
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? qn, i = Math.max(24, o * _s / qn);
  for (const d of js(e)) {
    const u = Pt(e, d.from) + " to " + Pt(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, y = !r && t.picked === d.key;
    n.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: y ? nn.accept : "transparent", width: y ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + u + (y ? ", selected" : "") } });
  }
  if (t.clamp) {
    const d = qs(e, { x: 0, y: 0 }, o).find((y) => y.options.id === t.clamp.name)?.options, u = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: u, y: f, text: t.clamp.text, color: nn.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let Bs = null;
const $r = /* @__PURE__ */ new Set();
function Yc(e) {
  Bs = e;
  for (const t of $r) t();
}
const os = "#1f7a5c", rs = "#5b9a85", cr = "#c2410c", sd = "#a8761b", ad = {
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
}, is = { canMove: !1, canSelect: !1 }, ur = "A card's line joins notes and cards on its own board.", Pn = /* @__PURE__ */ new WeakMap();
function ld(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function Jc(e, t, n = {}) {
  const r = Hn(n.scope);
  let o = de(t);
  const i = n.kit, d = (s) => !!me(s) && !i;
  if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? Dl(e, id) : void 0), f = n.chrome === !1 ? null : ed(e);
  let y = 1, k = 1, x = null, S = null, E = /* @__PURE__ */ new Set(), I = null, C = null;
  const _ = !!n.draft, L = !!n.still, l = Number(n.chromeMaxScale), b = L ? 1 : Math.min(jn, Math.max(1, Number.isFinite(l) ? l : jn));
  let A = !!n.readOnly || _ || L;
  const O = !!n.answering, $ = !!n.lesson, F = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)) || o.kind === "axis" && vl(o).includes(s);
  let U = n.release ?? null, P = n.earlier ?? null;
  const R = (s) => O && !!i?.cardOfPart && F(i.cardOfPart(o, s) ?? ""), K = (s) => O && lo(o).has(s), te = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let J = A || d(o), z = !1;
  const D = /* @__PURE__ */ new Map(), _e = /* @__PURE__ */ new Map(), Me = /* @__PURE__ */ new Map(), We = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map();
  let H = null, V = null, nt = null, ke = null, be = null;
  const $e = /* @__PURE__ */ new Map(), we = /* @__PURE__ */ new Map(), ce = /* @__PURE__ */ new Map();
  let ne = null, he = null;
  function Le(s, a) {
    he && clearTimeout(he.timer), he = { name: s, reason: a, timer: setTimeout(() => {
      he = null, z || Y(C ?? o);
    }, 3e3) };
  }
  let Pe = Promise.resolve(), Xe = null, ge = ls(n.layout, $), ve = ge;
  const hn = { ...n.style, ...$ && { lesson: !0 } };
  let He = /* @__PURE__ */ new Map(), Ge = /* @__PURE__ */ new Set(), Ut = null, Ue = !1, Gn = n.controls ?? "off", Nt = null, Ro = null;
  const ri = () => Xt();
  $r.add(ri);
  let pn = dr(1), Un = null, Kt = null, ot = null, Kn = !1;
  const ze = /* @__PURE__ */ new Map();
  ft(o);
  const ee = n.origin ? { x: n.origin.x, y: n.origin.y } : dd(e), Yn = r ? r + ":" : "", Ke = (s) => Ee.get(s) ?? (Yn ? s.startsWith(Yn) ? s.slice(Yn.length) : null : s), ii = (s) => ye(s)?.kind === "column" && !/^column-q-/.test(Ke(s) ?? ""), ye = (s) => {
    const a = Ke(s);
    return a === null ? null : ld(a);
  };
  function pe(s) {
    const a = We.get(s);
    if (a) return a;
    const c = Yn + s;
    if (D.has(c) && !Ee.has(c) || !e.nodes.one?.(c)) return c;
    const h = ca(c, (m) => !!e.nodes.one?.(m) || Ee.has(m));
    return We.set(s, h), Ee.set(h, s), console.warn(`WORKSHOP: the slate already has a note named "${c}". It stays the slate's own; the workshop draws its note as "${h}".`), h;
  }
  function mn(s, a = 1) {
    let c = [];
    try {
      c = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", h);
    }
    return c.length ? Yd(s, c, a) : { x: s.x, y: s.y };
  }
  function pa(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", p);
    }
    const { width: c, height: h } = i ? i.places(o, ge) : ft(o);
    let m = 1 / 0;
    for (const p of a)
      [p.x, p.y, p.width, p.height].every(Number.isFinite) && p.x >= ee.x + c && p.y < ee.y + h && p.y + p.height > ee.y && (m = Math.min(m, p.x - 32 - ee.x));
    return Number.isFinite(m) ? { ...s, maxWidth: m } : s;
  }
  function ma(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (c) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", c);
    }
    return a.some((c) => [c.x, c.y, c.width, c.height].every(Number.isFinite) && s.x < c.x + c.width && s.x + s.width > c.x && s.y < c.y + c.height && s.y + s.height > c.y);
  }
  function wa(s, a) {
    const c = [...Pn.get(e) ?? []].filter((g) => g !== jo);
    if (!c.length) return null;
    const { id: h, note: m } = Si(s, a), p = { id: h, options: m }, w = pr(o, s).some((g) => o.cards.some((v) => v.id !== s && (v.id === g.parentId || v.id === g.childId)));
    for (const g of c) {
      let v = null;
      try {
        v = g.verdict(p, a);
      } catch (M) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", M);
      }
      if (v) return { board: g, ...v, reason: w ? ur : v.reason };
    }
    return null;
  }
  function ga(s, a, c, h) {
    const { added: m, answer: p } = Vn(a, c, "", !0), w = mn(c), g = () => {
      if (!m || e.nodes.one(m.id) !== m) return;
      let v;
      try {
        v = s.take(m, h, w);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const M = Math.round(w.x), T = Math.round(w.y);
      m.position?.(M, T, () => e.updateSelectionResizeRotate?.(), void 0, En() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [ar({ ...m.options, x: M, y: T })] });
    };
    !p || typeof p.then != "function" ? g() : p.then((v) => {
      v === !0 && !z && g();
    }, () => {
    });
  }
  const bt = Hl({ slate: e, kit: i, origin: ee, owned: D, drawn: _e, noteId: pe, notesOf: Xo }), _o = (s) => {
    const a = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    !a || !D.has(a) || ye(a)?.kind !== "card" || (e.element?.removeEventListener?.("pointerover", _o), mo().catch(() => {
    }));
  };
  e.element?.addEventListener?.("pointerover", _o);
  let re = null, je = null, Rt = null;
  function wn(s) {
    return !o.cards.find((c) => c.id === s) || z || J || C || O && !F(s) || O && K(s) ? !1 : O || !rt();
  }
  function Jn(s, a) {
    if (!wn(s)) return;
    const h = D.get(pe(ae.card(s)))?.options ?? {}, m = { x: (h.width ?? 0) / 2, y: (h.height ?? 0) / 2 };
    let p = null;
    try {
      p = (i?.chooser ?? n.chooseCandidate)?.(o, s, m, ge) ?? null;
    } catch (g) {
      console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", g);
    }
    const w = re?.cardId === s;
    if (re = { cardId: s, via: a, grab: m, evaluate: p }, je = null, Yt(), a === "tap" && !w) {
      const g = o.cards.find((v) => v.id === s);
      e.announce?.(`${ie(g)} picked up. Tap a lit place to move it there; tap it again or press Escape to put it down.`);
    }
  }
  function vt(s = !1) {
    if (!re) return;
    const a = o.cards.find((c) => c.id === re.cardId);
    re = null, je = null, Yt(), s && a && e.announce?.(`${ie(a)} put down. It stays where it was.`);
  }
  function Yt() {
    if (z) return;
    re && !wn(re.cardId) && (re = null, je = null);
    const s = H?.cardId ?? V?.cardId ?? re?.cardId ?? null;
    if (!s || I || ke) {
      bt.clear();
      return;
    }
    const a = bt.now();
    if (!a) {
      bt.whenReady(Yt);
      return;
    }
    a.paint({ board: o, layout: ve, cardId: s, held: H, staged: V, armed: re, aim: je, point: H ? gn : je?.point ?? null, zoom: to() });
  }
  function si(s, a, c) {
    const h = bt.now();
    if (!h) return !1;
    const m = h.targets(s, o, ve);
    return h.at(m, a) === h.at(m, c);
  }
  let gn = null;
  function ya(s, a) {
    const c = D.get(pe(ae.card(s)));
    if (!c || !re || !wn(s))
      return vt(), !1;
    const { grab: h, evaluate: m } = re;
    H = { cardId: s, evaluate: m, grab: h, outcome: { kind: "home" } };
    const p = Zn(s, a, m);
    if (p.kind === "outside" || p.kind === "home")
      return H = null, vt(), !1;
    re = null, je = null;
    try {
      Ye.onEnd(c, a, { clientX: 0, clientY: 0, pointerType: "mouse" });
    } finally {
      H = null;
    }
    return Y(o), !0;
  }
  let yn = 0;
  const ai = (s) => {
    if (!re || H || I || s.buttons || s.pointerType === "touch" || typeof e.clientToWorld != "function") return;
    const a = { x: s.clientX, y: s.clientY };
    yn || (yn = requestAnimationFrame(() => {
      if (yn = 0, !re || H || z) return;
      const c = e.clientToWorld(a);
      if (je && Math.hypot(je.point.x - c.x, je.point.y - c.y) < 3) return;
      const h = ka(re.cardId, c);
      if (je && as(je.outcome, h) && si(re.cardId, je.point, c)) {
        je.point = c;
        return;
      }
      je = { point: c, outcome: h }, Yt();
    }));
  };
  function ka(s, a) {
    const c = H;
    H = { cardId: s, evaluate: re.evaluate, grab: re.grab, outcome: { kind: "home" } };
    try {
      return Zn(s, a, re.evaluate);
    } finally {
      H = c;
    }
  }
  const li = (s) => {
    const a = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id"), c = a && D.has(a) ? ye(a) : null;
    c?.kind === "card" && mo().catch(() => {
    }), c?.kind === "card" && (!re || re.cardId !== c.key) && !H && Jn(c.key, "key");
  }, di = (s) => {
    if (re?.via !== "key") return;
    const a = s.relatedTarget?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    a && D.has(a) && ye(a)?.kind === "card" || vt();
  };
  let Wo = null;
  const ci = (s) => {
    if (s.key !== "Escape" || re?.via !== "tap" || V || H || Wo === s) return;
    const a = s.target, c = e.element?.ownerDocument?.body;
    a && a !== c && a !== c?.parentNode && !e.element?.contains?.(a) || vt(!0);
  };
  e.element?.addEventListener?.("pointermove", ai), e.element?.addEventListener?.("focusin", li), e.element?.addEventListener?.("focusout", di), e.element?.ownerDocument?.addEventListener?.("keydown", ci);
  const Ye = {
    governs(s) {
      if (D.get(s.id) !== s) return null;
      const a = ye(s.id)?.kind;
      return a === "card" && O && K(ye(s.id).key) ? { canMove: !1, canEditText: !J && !C, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !J && F(ye(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !J, canEditText: !J && !C && o.kind !== "release-plan", canConnect: In() } : a === "lane" ? { canMove: !1, canEditText: !J && !C && !O } : a === "handle" && O ? R(Ke(s.id)) ? { canMove: !J && !C, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : is : a === "handle" ? { canMove: !J && !C && !O, canEditText: !1, ...!ge.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ge.narrow && { edgePan: !1 } } : is;
    },
    onStart(s, a) {
      const c = ye(s.id), h = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (c.kind === "handle") {
        const w = J || C ? null : i ? i.handleDrag(o, Ke(s.id), h, ge) : Da(Ke(s.id));
        return w ? (Ae(), It(), he && (clearTimeout(he.timer), he = null), I = { name: Ke(s.id), follow: w, last: null }, !0) : !1;
      }
      const m = c.key;
      if (J || C || !o.cards.some((w) => w.id === m) || O && !F(m)) return !1;
      Ae(), It();
      let p = null;
      try {
        p = (i?.chooser ?? n.chooseCandidate)?.(o, m, h, ge) ?? null;
      } catch (w) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", w);
      }
      return re = null, je = null, gn = a, H = { cardId: m, evaluate: p, grab: h, outcome: { kind: "home" } }, Y(o, { skip: m }), !0;
    },
    onMove(s, a) {
      if (I) {
        I.last = I.follow(ut(a)), Y(I.last.next, { grip: I.name, layout: pa(I.last.layout) }), Z(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!H) return;
      const c = gn;
      gn = a;
      const h = Zn(H.cardId, a, H.evaluate);
      if (as(h, H.outcome)) {
        c && H && bt.now() && !si(H.cardId, c, a) && Yt();
        return;
      }
      H.outcome = h;
      const m = h.kind === "candidate" ? h.next : null;
      Y(m ?? o, { skip: H.cardId }), Z(n.onPreview, m);
    },
    onEnd(s, a) {
      if (I) {
        const { follow: w, name: g } = I, v = w(ut(a));
        if (I = null, Z(n.onPreview, null), v.refusal) {
          Le(g, v.refusal), Y(o), e.announce?.(v.refusal), Z(n.onRefuse, { laneId: null, reason: v.refusal });
          const T = v.override && ss(v.override.edit);
          T && Cn(T, o.cards.find((W) => W.id === T)?.laneId ?? "", v.refusal, v.override);
        } else oo(v.next, {}) || Y(o);
        const M = Vo(o, Ke(s.id));
        return M ? { accept: !0, settle: M } : { accept: !1 };
      }
      if (!H) return { accept: !1 };
      const { cardId: c, evaluate: h } = H, m = Zn(c, a, h), p = o.cards.find((w) => w.id === c);
      if (H = null, gn = null, Z(n.onPreview, null), m.kind === "candidate" && i) {
        if (!oo(m.next, { cardId: c, laneId: m.laneId }, c))
          return Y(o, { skip: c }), { accept: !1 };
        m.said && (Le("card-" + c, m.said), e.announce?.(m.said));
        const w = Vo(o, Ke(s.id));
        return w ? { accept: !0, settle: w } : { accept: !0 };
      }
      if (m.kind === "candidate") {
        o = m.next, Y(o, { skip: c });
        const w = o.lanes.find((M) => M.id === m.laneId);
        e.announce?.(`${ie(p)} moved to ${w.label}. ${Lt(o, w.id)}.`);
        const g = o.rank?.lane === m.laneId ? { index: se().rankOrder(o).indexOf(c) } : {};
        Z(n.onChange, Qe(o), { cardId: c, laneId: m.laneId, ...g });
        const v = Vo(o, Ke(s.id));
        return v ? { accept: !0, settle: v } : { accept: !0 };
      }
      if (m.kind === "refused") {
        const w = m.override ? m.override.to ?? i?.overrideWords?.(o, m.override.edit) : void 0;
        Wa(ie(p), { cardId: c, laneId: m.laneId, reason: m.reason }, w ?? (i && m.laneId === p.laneId ? "there" : void 0));
        const g = s?.id;
        g && setTimeout(() => {
          z || e.effect?.(g, "shake");
        }, 200), m.near && Le("card-" + c, m.reason), i ? m.override && Cn(c, m.laneId, m.reason, m.override) : m.near || Cn(c, m.laneId, m.reason);
      } else if (m.kind === "outside" && hr() && !rt() && !O) {
        const w = go(o, c);
        if (!w) {
          const g = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = wa(c, a);
          if (v?.reason)
            return Y(o, { skip: c }), v.board.flash(v.laneId, v.reason), e.announce?.(`${ie(p)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), Z(n.onRefuse, { cardId: c, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return ga(v.board, c, g, a), { accept: !0 };
          const M = ma(g);
          return Vn(c, M ? mn(g) : g, M ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        Y(o, { skip: c }), e.announce?.(w), Z(n.onRefuse, { cardId: c, laneId: null, reason: w });
      } else
        Y(o, { skip: c }), m.kind === "outside" && (e.announce?.(`${ie(p)} was not dropped on a lane. It stays where it was.`), Z(n.onRefuse, { cardId: c, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, Z(n.onPreview, null), Y(o);
        return;
      }
      const a = H && o.cards.find((c) => c.id === H.cardId);
      H = null, Z(n.onPreview, null), Y(o, { skip: ye(s.id)?.key }), a && e.announce?.(`Move cancelled. ${ie(a)} stays where it was.`);
    },
    placeholderOf(s) {
      const a = ye(s.id);
      return a?.kind !== "card" || !K(a.key) || te.get(a.key) ? null : eo(a.key, !0) || null;
    },
    onTextCommit(s, a, c) {
      const h = ye(s.id);
      if (h?.kind === "card" && K(h.key)) {
        if (J || C) return !1;
        const B = lo(o).get(h.key), q = Ki(B, a === eo(h.key, !0) ? "" : a), le = te.get(h.key) ?? "";
        return q === le ? (Y(o), !1) : (q ? te.set(h.key, q) : te.delete(h.key), e.announce?.(q ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), Z(n.onChange, Qe(o), { cardId: h.key, write: { cardId: h.key, text: q } }), Y(o), eo(h.key));
      }
      if (!h || J || C || O) return !1;
      const m = h.kind === "card" ? Wr(o.cards.find((B) => B.id === h.key) ?? {}) : null;
      m && (a = a.split(`
`).filter((B) => B.trim() !== m).join(`
`));
      let p = a.replace(/\s+/g, " ").trim();
      const w = h.kind === "card" ? lo(o).get(h.key) : void 0;
      w && (p = Ki({ ...w, private: !1 }, p));
      const g = h.kind === "lane" ? o.lanes.find((B) => B.id === h.key)?.label : void 0;
      g && p.endsWith("…") && g !== p && g.startsWith(p.slice(0, -1).trimEnd()) && (p = g);
      const v = [], M = me(o), T = M && h.kind === "card" ? Ze(M).renamed(o, h.key, p) : null;
      T && (p = T.label, v.push(...T.edits));
      const W = h.kind === "lane" ? { laneId: h.key, label: p } : { cardId: h.key, label: p };
      v.unshift(h.kind === "lane" ? { kind: "rename_lane", lane: { id: h.key }, label: p } : { kind: "rename_card", card: { id: h.key }, label: p });
      const X = et(o, v);
      if ("refused" in X) {
        const { reason: B } = X.refused;
        return e.announce?.(`${c} keeps its name. ${B}`), Z(n.onRefuse, { ...h.kind === "lane" ? { laneId: h.key } : { cardId: h.key }, rename: W, reason: B }), !1;
      }
      if (JSON.stringify(X.workshop) === JSON.stringify(o))
        return Y(o), !1;
      const j = h.kind === "card";
      return j && e.beginHostStep?.(), o = X.workshop, h.kind === "card" && we.set(h.key, p), j && e.endHostStep?.(), Y(o), e.announce?.(T ? X.report.edits.map((B) => B.said).join(" ") : `${c} renamed to ${p}.`), Z(n.onChange, Qe(o), { rename: W, ...i ? { edits: v } : {} }), T ? !1 : p;
    },
    onKeyDown(s, a) {
      const c = ye(s.id);
      if (J || C || H || I || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (ke && (ke.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== ke.key) && yi(), ke && a.key === "Escape")
        return a.preventDefault(), yi(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (ke && a.key === "Enter") {
        a.preventDefault();
        const w = ke.choices[ke.at];
        return ke = null, Z(n.onPreview, null), o = w.next, Y(o), e.announce?.(w.done), Z(n.onChange, Qe(o), { ...c?.kind === "card" ? { cardId: c.key } : {}, edits: w.edits }), !0;
      }
      const h = i?.keyChoices?.(o, Ke(s.id), a.key);
      if (h) {
        a.preventDefault();
        const w = [], g = [];
        for (const T of typeof h == "string" ? [] : h) {
          const W = et(o, T.edits);
          "refused" in W ? g.push(`${T.said}: ${W.refused.reason}`) : w.push({ ...T, next: W.workshop, done: W.report.edits.map((X) => X.said).join(" ") });
        }
        if (!w.length)
          return e.announce?.(typeof h == "string" ? h : g.join(" ")), !0;
        const v = ke && ke.node === s.id ? (ke.at + 1) % w.length : 0;
        ke = { node: s.id, key: a.key.toLowerCase(), choices: w, at: v }, Y(w[v].next), Z(n.onPreview, w[v].next);
        const M = w.length > 1 ? ` (${v + 1} of ${w.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${w[v].said}${M} Enter to make it, Escape to cancel.`), !0;
      }
      const m = i?.keyEdit?.(o, Ke(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (m) {
        a.preventDefault();
        const w = et(o, m);
        if ("refused" in w) {
          e.announce?.(w.refused.reason), Z(n.onRefuse, { laneId: w.refused.laneId, ...c?.kind === "card" ? { cardId: c.key } : {}, reason: w.refused.reason });
          const g = m.length === 1 && w.refused.overridable ? ss(m[0]) : null;
          g && Cn(g, o.cards.find((v) => v.id === g)?.laneId ?? "", w.refused.reason, { edit: m[0] });
        } else oo(w.workshop, c?.kind === "card" ? { cardId: c.key } : {});
        return !0;
      }
      if (c?.kind !== "card") return !1;
      const p = o.cards.find((w) => w.id === c.key);
      if (!p) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), gi(p.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && o.rank?.lane === p.laneId && !wi()) {
        a.preventDefault();
        const w = se().rankStep(o, p.id, a.key === "ArrowUp" ? -1 : 1);
        return w.board && (o = w.board, Y(o), Z(n.onChange, Qe(o), { cardId: p.id, laneId: p.laneId, index: w.at })), e.announce?.(ie(p) + w.said), !0;
      }
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && wi())
        return a.preventDefault(), gi(p.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (V?.cardId !== p.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: w, next: g, spot: v } = V;
        if (V = null, w === null)
          return Z(n.onPreview, null), Vn(p.id, v), !0;
        const M = o;
        o = g, Y(o), xt(w), Z(n.onPreview, null);
        const T = o.lanes.find((W) => W.id === w);
        return e.announce?.(`${ie(p)} moved to ${T.label}. ${Lt(o, w)}.`), Z(n.onChange, Qe(o), { cardId: p.id, laneId: w, ...i ? { edits: i.editsBetween(M, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), It(), e.announce?.(`Move cancelled. ${ie(p)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => D.get(a.id) === a).map((a) => a.id);
      Kn = s.length === 1, D.clear(), _e.clear(), Me.clear(), ze.clear(), We.clear(), Ee.clear(), H = null, V = null, Y(C ?? o, { animate: !1 }), s.length === 1 && (Pe = Pe.then(() => {
        Kn = !1;
        const a = D.get(s[0]);
        if (!z && a && !(e.getSelectedNodes?.() ?? []).length) {
          const c = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
        }
        Jt();
      }));
    }
  }, ba = Ye.onKeyDown;
  Ye.onKeyDown = (s, a) => {
    const c = ye(s?.id);
    if (a.key === "Escape" && re?.via === "tap" && !V && !H && !ke && !I && c?.kind === "card" && c.key === re.cardId)
      return Wo = a, vt(!0), !0;
    const h = ba.call(Ye, s, a);
    return h && a.key === "Escape" && (Wo = a), h;
  }, Ye.onFreeMove = (s, a) => {
    if (!kn() || s.options?.isComment) return qo();
    const c = bn(a), h = vn(s), m = xn(s), p = o.lanes.filter((v) => !m && jt(o, v.id, h) === null).map((v) => v.id), w = c && i?.noteUnder?.(o, ut(a), ge);
    w && (h.under = w), Zo(h, a);
    const g = c ? m ?? jt(o, c, h) : null;
    be && be.noteId === s.id && be.laneId === c && be.refusal === g || (be = { noteId: s.id, laneId: c, refusal: g, open: p }, dt());
  }, Ye.onFreeDrop = (s, a, c) => {
    if (qo(), !kn() || s.options?.isComment) return;
    const h = bn(a);
    if (!h) return;
    const m = vn(s), p = i?.noteUnder?.(o, ut(a), ge);
    p && (m.under = p), Qo(m, a), Zo(m, a);
    const w = o.lanes.find((v) => v.id === h), g = xn(s) ?? jt(o, h, m);
    return g ? (Ae(!1), ne = { laneId: h, reason: g, timer: setTimeout(() => Ae(), 1500) }, dt(), e.announce?.(`${Bo(m.label)} can't go in ${w.label}. ${g}`), Z(n.onRefuse, { noteId: s.id, laneId: h, reason: g }), "refused") : (Ho([{ node: s, offer: m, from: c }], h), "taken");
  }, Ye.onFreeGroupDrop = (s, a, c) => {
    if (qo(), !kn() || s.some((g) => g.options?.isComment)) return;
    const h = bn(a);
    if (!h) return;
    const m = o.lanes.find((g) => g.id === h), p = s.map((g) => ({ node: g, offer: Qo(vn(g), a) })), w = Oa(p, h);
    if (w) {
      Ae(!1), ne = { laneId: h, reason: w, timer: setTimeout(() => Ae(), 1500) }, dt(), e.announce?.(`${ki(p.map((g) => Bo(g.offer.label)))} can't go in ${m.label}. ${w}`);
      for (const { node: g } of p) Z(n.onRefuse, { noteId: g.id, laneId: h, reason: w });
      return "refused";
    }
    return Ho(p.map((g, v) => ({ ...g, from: c?.[v] })), h), "taken";
  }, Ye.onFreeTextCommit = (s) => {
    if (!kn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, c = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, h = bn(c);
    if (!h) return;
    const m = Qo(vn(s), c), p = o.lanes.find((W) => W.id === h), w = xn(s) ?? jt(o, h, m);
    if (!w) {
      Ho([{ node: s, offer: m }], h);
      return;
    }
    Ae(!1), ne = { laneId: h, reason: w, timer: setTimeout(() => Ae(), 1500) }, dt(), e.announce?.(`${Bo(m.label)} can't go in ${p.label}. ${w} It is beside the board.`), Z(n.onRefuse, { noteId: s.id, laneId: h, reason: w });
    const { width: g } = ft(o), v = mn({ x: ee.x + g + 32, y: a.y ?? ee.y, width: a.width ?? 0, height: a.height ?? 0 }), M = Math.round(v.x), T = Math.round(v.y);
    s.position(M, T, () => e.updateSelectionResizeRotate?.(), void 0, En() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [ar({ ...s.options, x: M, y: T })] });
  }, Ye.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...$e], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ye.onUndoRestore = (s, a) => {
    if (z) return;
    const c = new Map((s?.cards ?? []).map((p) => [p.id, p])), h = new Map(s?.pairs ?? []), m = (p) => $e.get(p) ?? h.get(p) ?? p;
    for (const p of a.added) {
      const w = m(p), g = o.cards.find((M) => M.id === w);
      if (!g || c.has(w)) continue;
      o = de({ ...o, cards: o.cards.filter((M) => M !== g), lines: en(o.lines, w, p) }), Y(o);
      const v = Z(n.onChange, Qe(o), { cardId: w, cardToNote: { noteId: p }, via: "undo" });
      e.holdTrade?.(p, v), fr(v);
    }
    for (const p of a.removed) {
      const w = m(p), g = c.get(w);
      if (!g || o.cards.some((q) => q.id === w)) continue;
      const v = (s?.lines ?? []).filter((q) => q.parentId === w || q.childId === w), M = jr(o, g), T = {
        id: w,
        label: M,
        ...g.look ? { look: g.look } : {},
        ...g.asNote ? { asNote: g.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [g.laneId, ...o.lanes.map((q) => q.id)].find((q) => Nn(o, q, T));
      if (!W) {
        e.announce?.(`${ie(g)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = Na(Nn(o, W, T), w, s?.cards ?? []), w !== p && $e.set(p, w), Y(o);
      const X = o.cards.findIndex((q) => q.id === w), j = o.cards.slice(X + 1).find((q) => q.laneId === W)?.id, B = Z(n.onChange, Qe(o), { cardId: w, laneId: W, noteToCard: {
        noteId: p,
        label: M,
        ...g.look ? { look: g.look } : {},
        ...g.asNote ? { asNote: g.asNote } : {},
        ...j ? { before: j } : {},
        ...v.length ? { lines: en(v, w, p) } : {}
      }, via: "undo" });
      e.holdTrade?.(p, B), fr(B);
    }
    for (const p of c.values()) {
      const w = o.cards.find((M) => M.id === p.id);
      if (!w || w.label === p.label || we.get(p.id) !== w.label) continue;
      const g = [{ kind: "rename_card", card: { id: p.id }, label: p.label }], v = et(o, g);
      "refused" in v || (o = v.workshop, we.set(p.id, p.label), Y(o), e.announce?.(`${ie(w)} is called ${ie(p)} again.`), Z(n.onChange, Qe(o), { rename: { cardId: p.id, label: p.label }, ...i ? { edits: g } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && Pa(s.lines);
  };
  let zo = !1;
  Ye.onNodeAdded = (s) => {
    z || D.get(s.id) === s || (Ui(o)?.notes?.includes(s.id) && (ct.delete(s.id), queueMicrotask(() => {
      z || Promise.resolve(s.ready).then(() => {
        z || Go(On ?? o);
      }, () => {
      });
    })), !zo && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (zo = !0, queueMicrotask(() => {
      zo = !1, z || dt();
    })));
  }, Ye.onLine = (s, a) => {
    z || queueMicrotask(() => {
      z || Ea(s, a);
    });
  };
  const va = e.setDragPolicy(Ye), jo = {
    verdict(s, a) {
      if (!kn()) return null;
      const c = bn(a);
      if (!c) return null;
      const h = vn(s), m = i?.noteUnder?.(o, ut(a), ge);
      return m && (h.under = m), Zo(h, a), { laneId: c, laneLabel: o.lanes.find((p) => p.id === c).label, reason: xn(s) ?? jt(o, c, h) };
    },
    take: (s, a, c) => Ye.onFreeDrop?.(s, a, c),
    flash(s, a) {
      z || !o.lanes.some((c) => c.id === s) || (Ae(!1), ne = { laneId: s, reason: a, timer: setTimeout(() => Ae(), 1500) }, dt());
    }
  };
  Pn.has(e) || Pn.set(e, /* @__PURE__ */ new Set()), Pn.get(e).add(jo);
  const xa = !!(n.onSelect || u || n.onRuleEdit), Ia = e.onSelectionChange?.(() => {
    if (re && !Rt) {
      const s = e.getSelectedNodes?.() ?? [];
      s.length && !s.some((a) => a?.id === pe(ae.card(re.cardId))) && vt();
    }
    xa && (Jt(), $i(), Gn === "selected" && Xt());
  });
  let Qn = null;
  const ui = (s) => {
    const c = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, h = c && D.has(c) ? Ti(c) : null;
    h !== Qn && (Qn = h, $i());
  };
  u && e.element?.addEventListener?.("pointerover", ui);
  const fi = (s) => {
    if (Rt = null, s && !z && (typeof s.button != "number" || s.button === 0)) {
      const p = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, w = p && D.has(p) ? ye(p) : null;
      Rt = {
        pointerId: s.pointerId,
        x: s.clientX,
        y: s.clientY,
        world: typeof e.clientToWorld == "function" ? e.clientToWorld({ x: s.clientX, y: s.clientY }) : null,
        card: w?.kind === "card" ? w.key : null,
        part: !!(w && w.kind !== "card" && w.kind !== "column"),
        armed: re?.cardId ?? null,
        via: re?.via ?? null
      }, Rt.card && mo().catch(() => {
      });
    }
    if (V && It(), S && !s?.target?.closest?.("[data-board-pick]") && (S = null, qe && At(qe), queueMicrotask(Jt)), Kt = null, ot && (clearTimeout(ot), ot = null), !s || z || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((p) => pe(ae.lane(p.id))));
    if ((e.getSelectedNodes?.() ?? []).some((p) => !a.has(p?.id))) return;
    const c = o.lanes.flatMap((p) => [ae.caption(p.id), ae.column(p.id)]).map((p) => D.get(pe(p))).filter(Boolean), h = c.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), c, { padding: 0 }) : null, m = h ? ye(h.id) : null;
    m && (Kt = { pointerId: s.pointerId, laneId: m.key, x: s.clientX, y: s.clientY });
  }, hi = (s) => {
    const a = Rt;
    if (Rt = null, a && s.pointerId === a.pointerId && Math.hypot(s.clientX - a.x, s.clientY - a.y) <= 6 && !H && !I && !z && mi(a)) {
      Kt = null, ot && (clearTimeout(ot), ot = null);
      return;
    }
    const c = Kt;
    Kt = null, !(!c || s.pointerId !== c.pointerId || Math.hypot(s.clientX - c.x, s.clientY - c.y) > 6) && (ot = setTimeout(() => {
      if (ot = null, z || H || I || !o.lanes.some((m) => m.id === c.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const h = D.get(pe(ae.lane(c.laneId)));
      h && e.selectNodes?.([h]);
    }, 350));
  }, pi = () => {
    Kt = null, Rt = null;
  };
  function mi(s) {
    const a = s.armed && re?.cardId === s.armed ? s.armed : null;
    if (a && s.card === a)
      return s.via === "tap" ? (vt(!0), !0) : (Jn(a, "tap"), !0);
    if (a && s.world) {
      const c = bt.now();
      if (!c)
        return bt.whenReady(() => {
          re?.cardId === a && mi(s);
        }), !0;
      const h = c.at(c.targets(a, o, ve), s.world);
      if (s.card && h?.name !== ae.card(s.card) && wn(s.card))
        return Jn(s.card, "tap"), !0;
      if (s.part)
        return vt(), !1;
      const m = D.get(pe(ae.card(a)));
      return ya(a, s.world) ? (m && setTimeout(() => {
        if (z || D.get(m.id) !== m) return;
        const p = () => e.selectNodes?.([m]);
        typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(p) : p();
      }, 0), !0) : !1;
    }
    return s.card && wn(s.card) && Jn(s.card, "tap"), !1;
  }
  e.element?.addEventListener?.("pointerdown", fi, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", hi, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", pi, !0), qa(), Y(o, { animate: !1 });
  function Zn(s, a, c) {
    const h = o.cards.find((T) => T.id === s);
    if (!h) return { kind: "outside" };
    if (i) {
      const T = ut(a), W = i.refusalAt(o, s, H?.grab ?? { x: 0, y: 0 }, T, ge);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: X, height: j } = ft(o), B = T.y >= 0 && T.y <= j;
      if (W?.override && B && (T.x < -40 || T.x > X + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (T.x < -40 || T.y < -40 || T.x > X + 40 || T.y > j + 40) return { kind: "outside" };
      let q = o;
      try {
        q = c?.(T) ?? o;
      } catch (le) {
        console.warn("WORKSHOP: the board kit's chooser threw", le);
      }
      return JSON.stringify(q) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: q.cards.find((le) => le.id === s)?.laneId ?? h.laneId, next: q, ...W && { said: W.reason } };
    }
    const m = o.lanes.map((T) => D.get(pe(ae.column(T.id)))).filter(Boolean), p = e.hitTestNodes(a, m, { padding: 6 }), w = p ? ye(p.id).key : null;
    if (!w) return { kind: "outside" };
    if (o.rank?.lane === w) {
      const T = Aa(s, w, a);
      if (w === h.laneId) return T === o ? { kind: "home" } : { kind: "candidate", laneId: w, next: T };
      if (T) return { kind: "candidate", laneId: w, next: T };
    }
    if (w === h.laneId) return { kind: "home" };
    const g = $t(o, s, w);
    if (!g) return { kind: "refused", laneId: w, reason: wt(o, s, w) ?? "That move is not available." };
    if (!c) return { kind: "candidate", laneId: w, next: g };
    let v = null;
    try {
      v = c({ x: a.x - ee.x, y: a.y - ee.y });
    } catch (T) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", T), { kind: "candidate", laneId: w, next: g };
    }
    const M = v?.cards.find((T) => T.id === s)?.laneId;
    return !v || !M || M === h.laneId ? { kind: "home" } : { kind: "candidate", laneId: M, next: v };
  }
  function Aa(s, a, c) {
    const h = o.cards.find((p) => p.id === s).laneId === a ? o : $t(o, s, a), m = h && lt(o, { layout: ge, rows: Uo() }).places.find((p) => p.laneId === a);
    return m ? se().rankDropped(o, h, s, ut(c).y - m.y - De.top - De.height / 2, De.row) : h;
  }
  function wi() {
    return i ? !1 : new Set(lt(o, { layout: ge }).places.map((s) => s.row)).size > 1;
  }
  function gi(s, a, c = !1) {
    const h = o.cards.find((j) => j.id === s), m = cs(o, s), p = V?.cardId === s && V.laneId === null ? V.side : void 0;
    if (p !== void 0) {
      if (c || a === p) return;
      const j = p > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (It(), j.id === h.laneId) {
        xt(j.id, C ?? o), e.announce?.(`${ie(h)} is back in ${j.label}.`);
        return;
      }
      if (m.includes(j)) {
        const q = $t(o, s, j.id);
        V = { cardId: s, laneId: j.id, next: q }, Y(q), xt(j.id, q), Z(n.onPreview, q), e.announce?.(`${ie(h)} to ${j.label}: ${Lt(q, j.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = wt(o, s, j.id) ?? "That move is not available.";
      Ae(), ne = { laneId: j.id, reason: B, timer: setTimeout(() => Ae(), 1500) }, Y(C ?? o), xt(j.id, C ?? o), e.announce?.(`${ie(h)} can't move to ${j.label}. ${B}`), Z(n.onRefuse, { cardId: s, laneId: j.id, reason: B });
      return;
    }
    const w = V?.cardId === s ? V.laneId : h.laneId;
    let g;
    if (c) {
      const { places: j } = lt(o, { layout: ge }), B = j.find((q) => q.laneId === w);
      g = j.filter((q) => q.column === B.column && (q.row - B.row) * a > 0).sort((q, le) => (q.row - le.row) * a).map((q) => o.lanes.find((le) => le.id === q.laneId));
    } else {
      const j = o.lanes.findIndex((B) => B.id === w);
      g = a > 0 ? o.lanes.slice(j + 1) : o.lanes.slice(0, j).reverse();
    }
    const v = g[0] && !m.includes(g[0]) ? g[0] : null, M = v !== null && nt?.cardId === s && nt.laneId === v.id;
    if (nt = null, v && !M) {
      const j = wt(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !J && !C && !rt() && !O && (i ? !("refused" in et(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : Bn(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        Ae(), It(), ne = { laneId: v.id, reason: j, timer: setTimeout(() => Ae(), 1500) }, Y(C ?? o), xt(v.id, C ?? o), e.announce?.(`${ie(h)} can't move to ${v.label} by this board's rules. ${j} Move it anyway? Cancel, then press the arrow again to pass over it.`), nt = { cardId: s, laneId: v.id }, Cn(s, v.id, j, B);
        return;
      }
    }
    const T = g.find((j) => m.includes(j)), W = v && T ? `${ie(h)} can't go in ${v.label}: ${wt(o, s, v.id) ?? "that move is not available."} ` : "";
    if (Ae(), !T) {
      const j = g[0];
      if (!j) {
        if (!c && hr()) {
          const q = go(o, s);
          if (q) {
            e.announce?.(q), Z(n.onRefuse, { cardId: s, laneId: null, reason: q });
            return;
          }
          Sa(h, a);
          return;
        }
        e.announce?.(`${ie(h)} has no lane to move to on that side.`);
        return;
      }
      const B = wt(o, s, j.id) ?? "That move is not available.";
      ne = { laneId: j.id, reason: B, timer: setTimeout(() => Ae(), 1500) }, Y(V?.next ?? C ?? o), xt(j.id, V?.next ?? C ?? o), e.announce?.(`${ie(h)} can't move to ${j.label}. ${B}`), Z(n.onRefuse, { cardId: s, laneId: j.id, reason: B });
      return;
    }
    if (T.id === h.laneId) {
      It(), xt(T.id, C ?? o), e.announce?.(`${ie(h)} is back in ${T.label}.`);
      return;
    }
    const X = $t(o, s, T.id);
    V = { cardId: s, laneId: T.id, next: X }, Y(X), xt(T.id, X), Z(n.onPreview, X), e.announce?.(`${W}${ie(h)} to ${T.label}: ${Lt(X, T.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function xt(s, a = o) {
    const c = i ? Ba(a, ae.column(s)) : lt(a, { layout: ge, rows: Uo() }).places.find((v) => v.laneId === s), h = e.canvas?.viewbox?.();
    if (!c || !h || !(h.width > 0) || !(h.height > 0)) return;
    const m = 16, p = (v, M, T, W) => M + m * 2 >= W || v - m < T ? v - m - T : v + M + m > T + W ? v + M + m - (T + W) : 0, w = p(ee.x + c.x, c.width, h.x, h.width), g = p(ee.y + c.y, c.height, h.y, h.height);
    (w || g) && e.panBy?.({ x: w, y: g });
  }
  function Jt() {
    if (!n.onSelect || Kn) return;
    const s = z ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && D.get(s[0].id) === s[0] ? ye(s[0].id) : null;
    S && s.some((w) => !E.has(w.id)) && (S = null, qe && At(qe));
    const [c, h] = S ? S.split(">") : [], m = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : c && h && !a ? { path: { from: c, to: h } } : null, p = m ? JSON.stringify(m) : null;
    p !== Ut && (Ut = p, Z(n.onSelect, m));
  }
  function yi() {
    ke && (ke = null, Y(o), Z(n.onPreview, null));
  }
  function It() {
    V && (V = null, Z(n.onPreview, null), Y(C ?? o));
  }
  function Sa(s, a) {
    const { width: c } = ft(o), h = D.get(pe(ae.card(s.id)))?.options, m = h?.width ?? 228, p = mn({
      x: a > 0 ? ee.x + c + 32 : ee.x - m - 32,
      y: h?.y ?? ee.y,
      width: m,
      height: h?.height ?? 76
    }, a), w = hs(o, s.id);
    V = { cardId: s.id, laneId: null, side: a, spot: p, next: o }, Y(o), Z(n.onPreview, w), e.announce?.(`${ie(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function rt() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function kn() {
    return !z && !J && !C && !H && !rt() && !O && hr();
  }
  function qo() {
    be && (be = null, z || dt());
  }
  function bn(s) {
    const a = o.lanes.map((h) => D.get(pe(ae.column(h.id)))).filter(Boolean), c = e.hitTestNodes(s, a, { padding: 6 });
    return c ? ye(c.id)?.key ?? null : null;
  }
  function vn(s) {
    const a = s.options ?? {}, c = Gs({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), h = String(a.text ?? ""), m = h.replace(/\s+/g, " ").trim(), p = {};
    h.trim() !== m && h.length <= 4e3 && (p.text = h.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (p.shape = a.shape);
    for (const g of ["width", "height"]) Number.isFinite(a[g]) && a[g] >= 10 && a[g] <= 4e3 && (p[g] = Math.round(a[g]));
    if (Rr(a.image)) {
      p.image = { src: a.image };
      for (const [g, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (p.image[g] = a[v]);
    }
    a.link?.data && ds({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (p.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const w = Ca(s);
    return { id: s.id, label: m, ...c ? { look: c } : {}, ...Object.keys(p).length ? { asNote: p } : {}, ...w.length ? { lines: w } : {} };
  }
  function Ca(s) {
    const a = /* @__PURE__ */ new Map(), c = (h) => typeof h == "string" && !!D.get(h) && D.get(h) === e.nodes.one(h);
    for (const h of s.relationships?.getAssociations?.() ?? [])
      (h.targetPoint || !c(h.childId)) && a.set(h.id, An(h));
    for (const h of e.nodes?.allNodes ?? [])
      if (!(h === s || c(h.id)))
        for (const m of h.relationships?.getAssociations?.() ?? [])
          m.childId === s.id && !m.targetPoint && a.set(m.id, An(m));
    for (const h of pr(o, s.id)) a.set(h.id, h);
    return [...a.values()];
  }
  function ki(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Oa(s, a) {
    for (const { node: p } of s) {
      const w = xn(p);
      if (w) return w;
    }
    const c = o.lanes.find((p) => p.id === a), h = kt(o, a);
    if (c.capacity !== void 0 && !c.station && h + s.length > c.capacity) {
      const p = c.capacity - h;
      return p > 0 ? `It has room for ${p} more ${p === 1 ? "card" : "cards"}.` : `It already holds ${h} of ${c.capacity} ${c.capacity === 1 ? "card" : "cards"}.`;
    }
    let m = o;
    for (const { offer: p } of s) {
      const w = jt(m, a, p);
      if (w) return w;
      m = Nn(m, a, p);
    }
    return null;
  }
  function xn(s) {
    if (s.options?.image && !Rr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !ds({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : La(s) ? ur : null;
  }
  function Qt(s) {
    return !!s && D.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function La(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && Qt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !Qt(a))) {
        for (const c of a.relationships?.getAssociations?.() ?? []) if (c.childId === s.id && !c.targetPoint) return !0;
      }
    return !1;
  }
  const Bo = (s) => s || "This note", ie = (s) => bl(s) || "The empty card", bi = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : ad[a] ?? "shape";
  }, Fo = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, vi = (s) => {
    const a = s.flatMap((c) => {
      const h = bi(c.asNote?.shape);
      return h ? [{ card: c, word: h }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: c } = a[0];
      return c === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Fo(c)}: drag it off the board to get its ${c} back.`;
    }
    return " " + a.map(({ card: c, word: h }) => h === "shape" ? `${ie(c)} had its own shape` : `${ie(c)} was ${Fo(h)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Ma = (s) => {
    const a = bi(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${Fo(a)} again.` : "";
  };
  function In() {
    return !z && !J && !C && !rt() && !O && Ld(o);
  }
  function An(s) {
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
  function xi(s, a) {
    const c = { ...s };
    return c.showParentArrow = a.showChildArrow ?? !0, c.showChildArrow = a.showParentArrow ?? !1, delete c.sourceAnchor, delete c.targetAnchor, a.targetAnchor && (c.sourceAnchor = a.targetAnchor), a.sourceAnchor && (c.targetAnchor = a.sourceAnchor), c;
  }
  function Ii(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (D.get(s.id) === s) {
      const a = ye(s.id);
      return a?.kind === "card" && o.cards.some((c) => c.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || Qt(s) ? null : s.id;
  }
  function Do(s, a) {
    if (s.cards.some((h) => h.id === a)) {
      const h = D.get(pe(ae.card(a)));
      return h?.relationships && h.svgGroup ? h : null;
    }
    const c = e.nodes.one(a);
    return c && D.get(a) !== c && !Qt(c) && c.svgGroup ? c : null;
  }
  function Ai(s) {
    const a = [];
    for (const c of s) {
      const h = e.nodes.one(c.parentId);
      if (!h?.relationships || D.get(h.id) === h || h.relationships.hasAssociationId?.(c.id)) continue;
      if (c.targetPoint) {
        const w = h.relationships.addFloatingAssociation(c.targetPoint, Tn(c));
        a.push({ type: "addRelationship", data: { ...w } });
        continue;
      }
      const m = e.nodes.one(c.childId);
      if (!m || D.get(m.id) === m) continue;
      const p = h.relationships.addAssociation(m, Tn(c));
      a.push({ type: "addRelationship", data: { ...p } });
    }
    return a;
  }
  function Ta(s) {
    const a = /* @__PURE__ */ new Set();
    for (const c of s.lines ?? []) {
      if (c.targetPoint) {
        const W = Do(s, c.parentId);
        if (!W || D.get(W.id) !== W) continue;
        const X = { ...c, parentId: W.id }, j = JSON.stringify(X);
        a.add(c.id);
        const B = ze.get(c.id);
        if (B && B.key === j && B.holder === W && !B.other && W.relationships.hasAssociationId?.(c.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(c.id), W.relationships.addFloatingAssociation(c.targetPoint, Tn(X)), ze.set(c.id, { holder: W, other: null, swapped: !1, key: j });
        continue;
      }
      const h = Do(s, c.parentId), m = Do(s, c.childId);
      if (!h || !m || h === m) continue;
      const p = D.get(h.id) !== h, w = p ? m : h, g = p ? h : m, v = p ? xi({ ...c, parentId: w.id, childId: g.id }, c) : { ...c, parentId: w.id, childId: g.id }, M = JSON.stringify(v);
      a.add(c.id);
      const T = ze.get(c.id);
      T && T.key === M && T.holder === w && T.other === g && w.relationships.hasAssociationId?.(c.id) || (T && e.nodes.one(T.holder.id) === T.holder && T.holder.relationships?.removeAssociation?.(c.id), w.relationships.addAssociation(g, Tn(v)), ze.set(c.id, { holder: w, other: g, swapped: p, key: M }));
    }
    for (const [c, h] of [...ze])
      a.has(c) || (e.nodes.one(h.holder.id) === h.holder && h.holder.relationships?.hasAssociationId?.(c) && h.holder.relationships.removeAssociation(c), ze.delete(c));
  }
  function Xn(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, c = s.id ?? s.childId;
    !a?.relationships || !c || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(c) || !s.id) && a.relationships.removeAssociation(c);
    });
  }
  let Sn = null;
  function Ea(s, a) {
    if (s === "addRelationship") {
      if (ze.get(a?.id)?.holder.id === a?.parentId) return;
      const c = !!a?.targetPoint, h = e.nodes.one(a?.parentId), m = c ? null : e.nodes.one(a?.childId), p = Ii(h), w = c ? null : Ii(m);
      if (Qt(h)) return;
      const g = Sn?.lineId === a?.id ? o.lines?.find((X) => X.id === a?.id) : void 0;
      g && (Sn = null);
      const v = (X) => {
        Xn(a), g && Y(C ?? o), e.announce?.(X), Z(n.onRefuse, { reason: X, laneId: null });
      };
      if (!In()) {
        Xn(a), g && Y(C ?? o);
        return;
      }
      if (Qt(m)) return v(ur);
      if (!p || !w && !c) return v(g ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const M = c ? String(a.childId) : w;
      if (g) {
        const X = o.cards.some((le) => le.id === p), j = !c && o.cards.some((le) => le.id === w);
        if (!X && !j) return _t({ remove: g.id });
        const B = { ...An(a), id: g.id, parentId: p, childId: M }, q = Rn(o, B);
        if (q) return v(q);
        Xn(a), _t({ set: B });
        return;
      }
      const T = ra(o, p, M, An(a)), W = Rn(o, T);
      if (W) return v(W);
      Xn(a), _t({ set: T });
      return;
    }
    if (s === "removeRelationship") {
      const c = [...ze].find(([m, p]) => (m === a?.id || !a?.id && p.other?.id === a?.childId) && p.holder.id === a?.parentId)?.[0];
      if (!c) return;
      const h = ze.get(c);
      if (ze.delete(c), e.nodes.one(h.holder.id) !== h.holder || h.other && e.nodes.one(h.other.id) !== h.other || !In())
        return In() || z ? void 0 : Y(C ?? o);
      Sn = { lineId: c }, queueMicrotask(() => {
        z || Sn?.lineId !== c || (Sn = null, _t({ remove: c }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const c of Array.isArray(a) ? a : [a]) {
        const h = [...ze].find(([T, W]) => T === c?.associationId && W.holder.id === c?.id);
        if (!h) continue;
        const [m, p] = h, w = o.lines?.find((T) => T.id === m), g = p.holder.relationships?.getAssociations?.().find((T) => T.id === m);
        if (!w || !g) continue;
        if (!In()) {
          Y(C ?? o);
          continue;
        }
        const v = An(g), M = p.swapped ? xi({ ...v, id: w.id, parentId: w.parentId, childId: w.childId }, v) : { ...v, id: w.id, parentId: w.parentId, childId: w.childId };
        JSON.stringify($a(M)) !== JSON.stringify(w) && (ze.set(m, { ...p, key: "" }), _t({ set: M }));
      }
  }
  function $a(s) {
    return yo({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function _t(s) {
    const a = o.lines?.find((g) => g.id === ("set" in s ? s.set.id : s.remove)), c = "set" in s ? yo(o, s.set) : ps(o, s.remove);
    if (!c || c === o) return;
    e.beginHostStep?.(), o = c, e.endHostStep?.(), Y(C ?? o);
    const h = "set" in s ? s.set : a, m = [h.parentId, h.childId].map((g) => o.cards.find((v) => v.id === g)?.label ?? e.nodes.one(g)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), p = (g) => m[g] || (g === 1 && h.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${p(0)} to ${p(1)} changed.` : h.targetPoint ? `${p(0)} has a line to a point on the canvas.` : `${p(0)} is joined to ${p(1)}.` : `The line from ${p(0)} to ${p(1)} was taken away.`);
    const w = Z(n.onChange, Qe(o), { line: s });
    fr(w, () => {
      if (z || o !== c) return;
      const g = a ? yo(o, a) : "set" in s ? ps(o, s.set.id) : null;
      g && (o = g, Y(C ?? o));
    });
  }
  function Pa(s) {
    const a = new Map(s.map((h) => [h.id, h])), c = new Map((o.lines ?? []).map((h) => [h.id, h]));
    for (const h of c.keys()) a.has(h) || _t({ remove: h });
    for (const [h, m] of a)
      JSON.stringify(c.get(h)) !== JSON.stringify(m) && Rn(o, m) === null && _t({ set: m });
  }
  function Ho(s, a) {
    let c = o;
    const h = /* @__PURE__ */ new Map(), m = s.map(({ node: v, offer: M, from: T }) => {
      let W = M.lines;
      for (const [B, q] of h) W = en(W, B, q);
      c = Nn(c, a, { ...M, ...W ? { lines: W } : {} });
      const X = c.cards[c.cards.length - 1];
      X.id !== v.id && h.set(v.id, X.id);
      const j = { ...v.options ?? {}, ...T ? { x: T.x, y: T.y } : {} };
      return { node: v, card: X, kept: j, lines: en(W ?? [], v.id, X.id), under: M.under, day: M.day };
    });
    e.beginHostStep?.(), o = c;
    let p = o;
    for (const { node: v, card: M } of m)
      M.id !== v.id && $e.set(v.id, M.id), ce.set(pe(ae.card(M.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Zt(() => e.removeNode(v.id));
    e.endHostStep?.(), Y(o), Ra(pe(ae.card(m[0].card.id)));
    const w = m.length === 1 && fs(o, m[0].card) === "" && m[0].card.label ? m[0].card : null;
    w && _a(pe(ae.card(w.id)), w.label);
    const g = o.lanes.find((v) => v.id === a);
    e.announce?.(m.length === 1 ? `${ie(m[0].card)} is now a card in ${g.label}. ${Lt(o, a)}.${vi([m[0].card])}` : `${ki(m.map(({ card: v }) => ie(v)))} are now cards in ${g.label}. ${Lt(o, a)}.${vi(m.map(({ card: v }) => v))}`);
    for (const { node: v, card: M, kept: T, lines: W, under: X, day: j } of m) {
      const B = { cardId: M.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: jr(o, M),
        ...X && { under: X },
        ...j !== void 0 && { day: j },
        ...M.look ? { look: M.look } : {},
        ...M.asNote ? { asNote: M.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, q = () => {
        o !== p || !o.cards.some((Te) => Te.id === M.id) || (o = de({ ...o, cards: o.cards.filter((Te) => Te.id !== M.id), lines: en(o.lines, M.id, v.id) }), p = o, Y(o));
      }, le = Z(n.onChange, Qe(o), B);
      e.holdTrade?.(v.id, le), Ci(le, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!z) {
          if (q(), !e.nodes.one(T.id)) {
            e.beginHostStep?.();
            const Te = Zt(() => e.addNode({ ...T }));
            Te && (Te.announcedByCreator = !0), e.endHostStep?.();
            const Be = en(W, M.id, v.id).filter((xe) => !o.cards.some((St) => St.id === xe.parentId || St.id === xe.childId));
            Te?.ready?.then?.(() => {
              z || Zt(() => Ai(Be));
            });
          }
          e.announce?.(`${ie(M)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        z || (q(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${ie(M)} on the board first.`));
      });
    }
  }
  function Si(s, a) {
    const c = o.cards.find((T) => T.id === s), h = _e.get(pe(ae.card(s))) ?? {}, m = Fs(c), p = e.nodes.one(m) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : m, w = (hn.cornerRadius ?? 0) > 0, g = c.asNote, v = fs(o, c), M = {
      id: p,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: g?.width ?? h.width ?? 228,
      height: g?.height ?? h.height ?? 76,
      text: v,
      shape: g?.shape ?? (w ? "roundedrectangle" : "rectangle"),
      backgroundColor: c.look?.backgroundColor ?? h.backgroundColor,
      fontColor: c.look?.textColor ?? h.foregroundColor,
      fontSize: c.look?.fontSize ?? h.fontSize,
      borderColor: c.look?.borderColor ?? h.borderColor,
      borderWidth: c.look?.borderWidth ?? h.borderWidth,
      ...c.look?.fontFamily ?? h.fontFamily ? { fontFamily: c.look?.fontFamily ?? h.fontFamily } : {}
    };
    g?.image && Object.assign(M, {
      image: g.image.src,
      ...g.image.width ? { imageOrigWidth: g.image.width } : {},
      ...g.image.height ? { imageOrigHeight: g.image.height } : {}
    }), g?.link && (M.link = { ...g.link });
    for (const T of Object.keys(M)) M[T] === void 0 && delete M[T];
    return { id: p, note: M };
  }
  function Vn(s, a, c = "", h = !1) {
    const m = o.cards.find((xe) => xe.id === s), p = o.lanes.find((xe) => xe.id === m.laneId), w = o.cards.findIndex((xe) => xe.id === s), g = o.cards.slice(w + 1).find((xe) => xe.laneId === m.laneId)?.id, { id: v, note: M } = Si(s, a), T = m.asNote, W = pr(o, s), { leave: X } = $d(o, s, v), j = hs(o, s, v);
    e.beginHostStep?.(), o = j;
    const B = o;
    v !== s ? $e.set(v, s) : $e.delete(v);
    const q = Zt(() => e.addNode(M));
    q && (q.announcedByCreator = !0), e.endHostStep?.(), Y(o);
    const le = Promise.resolve(q?.ready).then(() => z || !q || e.nodes.one(v) !== q ? [] : Zt(() => Ai(X))).catch(() => []);
    q?.ready?.then?.(() => {
      if (z || e.nodes.one(v) !== q) return;
      const xe = () => e.selectNodes?.([q]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(xe) : xe();
    }), h || e.announce?.(`${ie(m)} is now a note on the canvas.${c} ${p.label}: ${Lt(o, p.id)}.${Ma(T?.shape)}`);
    const Te = () => {
      e.nodes.one(v) === q && (e.beginHostStep?.(), Zt(() => e.removeNode(v)), e.endHostStep?.());
    }, Be = Z(n.onChange, Qe(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, Be), Ci(Be, () => {
      le.then((xe) => {
        q && e.nodes.one(v) === q && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: ar(q.options) } }, ...xe]);
      });
    }, () => {
      if (!z) {
        if (Te(), o === B && !o.cards.some((xe) => xe.id === s)) {
          const xe = {
            id: s,
            label: m.label,
            ...m.look ? { look: m.look } : {},
            ...m.asNote ? { asNote: m.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, St = Nn(o, m.laneId, xe, g);
          St && (o = St, Y(o));
        }
        e.announce?.(`${ie(m)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      z || (Te(), e.keepTrade?.(v), e.announce?.(`Someone else took ${ie(m)} off the lanes first.`));
    }), { added: q, answer: Be };
  }
  function Na(s, a, c) {
    const h = c.map((v) => v.id), m = h.indexOf(a), p = s.cards.find((v) => v.id === a);
    if (m < 0 || !p) return s;
    const w = s.cards.filter((v) => v !== p), g = w.findIndex((v) => h.indexOf(v.id) > m);
    return w.splice(g < 0 ? w.length : g, 0, p), de({ ...s, cards: w });
  }
  function Ra(s) {
    Pe = Pe.then(() => {
      const a = D.get(s);
      if (z || !a) return;
      const c = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
    });
  }
  function _a(s, a) {
    Pe = Pe.then(() => {
      const c = D.get(s);
      z || J || O || !c?.editor?.startInline || c.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Zt(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function Ci(s, a, c, h) {
    if (!s || typeof s.then != "function") return a();
    const m = s.then((p) => {
      p === !0 ? a() : p === !1 ? c() : p === "taken" && h();
    }, () => c());
    e.holdUntil?.(m);
  }
  function Cn(s, a, c, h) {
    if (!n.confirmOverride || J || C || rt() || O) return;
    const m = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, p = (j, B) => {
      if (!h) {
        const le = Bn(j, s, a, B);
        return le && { next: le };
      }
      const q = et(j, [{ ...h.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in q ? null : { next: q.workshop, said: q.report.edits.map((le) => le.said).join(" ") };
    }, w = p(o, m);
    if (!w) return;
    const g = o.cards.find((j) => j.id === s), v = o.lanes.find((j) => j.id === a);
    if (!g) return;
    const M = w.next.cards.find((j) => j.id === s)?.override?.sentence ?? c, T = h?.to ?? (h && i?.overrideWords?.(o, h.edit));
    let W;
    const X = { cardId: s, laneId: a, card: g.label, lane: v?.label ?? "", reason: M, ...T && { to: T } };
    try {
      W = n.confirmOverride(X);
    } catch (j) {
      console.error("WORKSHOP: confirmOverride threw", j);
      return;
    }
    Promise.resolve(W).then((j) => {
      if (j !== !0 || z || J || C || rt()) return;
      const B = o.cards.find((Te) => Te.id === s), q = B && p(o, { by: Z(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !q) {
        e.announce?.(`${B ? ie(B) : "That card"} can't be moved ${T ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = q.next, Y(o), e.announce?.(q.said ?? `${ie(B)} moved to ${v?.label ?? ""} anyway. ${M}`);
      const le = o.cards.find((Te) => Te.id === s)?.laneId ?? a;
      Z(n.onChange, Qe(o), { cardId: s, laneId: le, override: !0, reason: M, ...h && { edits: [{ ...h.edit, override: !0 }] } });
    }, () => {
    });
  }
  function Wa(s, a, c) {
    Ae(!1), ne = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => Ae(), 1500) }, Y(o, { skip: a.cardId });
    const h = o.lanes.find((m) => m.id === a.laneId);
    e.announce?.(`${s} can't move ${c ?? "to " + (h?.label ?? "that lane")}. ${a.reason}`), Z(n.onRefuse, a);
  }
  function Ae(s = !0) {
    ne && (clearTimeout(ne.timer), ne = null, s && !z && dt());
  }
  function dt() {
    Y(H && H.outcome.kind === "candidate" ? H.outcome.next : V?.next ?? C ?? o, { skip: H?.cardId });
  }
  function eo(s, a = !1) {
    const c = o.cards.find((h) => h.id === s)?.label ?? "";
    return a ? c : te.get(s) || c;
  }
  const ct = /* @__PURE__ */ new Map();
  function Go(s) {
    const a = Ui(s), c = new Set(z ? [] : a?.notes ?? []), h = O || J, m = a && a.after !== "answer" || s.kind === "axis" ? se().revealDue(s, a?.after, !!U) : Cs(s), p = [];
    for (const g of /* @__PURE__ */ new Set([...ct.keys(), ...c])) {
      const v = e.nodes?.one?.(g);
      if (!v) {
        c.has(g) || ct.delete(g);
        continue;
      }
      const M = c.has(g) ? h ? m ? 1 : 0 : 0.55 : 1, T = ct.get(g) ?? 1;
      M !== T && (v.setNoteOpacity?.(M, { duration: T === 0 && M === 1 && !En() ? 420 : 0 }), T === 0 && M === 1 && p.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", c.has(g)), c.has(g) ? ct.set(g, M) : ct.delete(g);
    }
    const w = p.filter(Boolean).join(" ");
    w && e.announce?.("Revealed: " + w);
  }
  function Oi(s) {
    const a = Xo(s, Uo()), c = new Map(a.map((w) => [w.options.id, w.options]));
    if (O) for (const w of lo(s).keys()) {
      const g = c.get(ae.card(w));
      if (!g) continue;
      const v = te.get(w);
      if (g.text = eo(w), g.textYAlign = v ? "top" : "middle", g.textXAlign = v ? "left" : "center", !v) {
        g.textOpacity = 0.62;
        continue;
      }
      delete g.textOpacity;
      const M = s.cards.find((Je) => Je.id === w), T = s.cards.filter((Je) => Je.laneId === M?.laneId), W = Math.max(13, Math.min(Number(g.fontSize) || 15, ve.writeCardHeight ? 20 : 15)), X = Number(g.width) || 0, j = Number(g.height) || 0, B = Math.max(1, Math.floor((X - 24) / (W * 0.47))), q = v.split(/\s+/).reduce((Je, Mn) => {
        const er = Je[Je.length - 1];
        return er && (er + " " + Mn).length <= B ? Je[Je.length - 1] = er + " " + Mn : Je.push(Mn), Je;
      }, []).reduce((Je, Mn) => Je + Math.max(1, Math.ceil(Mn.length / B)), 0), le = Math.ceil(q * W * 1.3 + 24);
      if (g.fontSize = W, le <= j || T[T.length - 1]?.id !== w) continue;
      const Te = (Je) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(Je ?? ""))?.[1] ?? 0);
      g.height = le, g.vectorPath && (g.vectorPath = gt(X, le, Te(g.vectorPath)));
      const Be = M && c.get(ae.column(M.laneId));
      if (!Be) continue;
      const xe = Number(g.yPos) + le + 10, St = Number(Be.yPos);
      xe > St + Number(Be.height) && (Be.height = xe - St, Be.vectorPath && (Be.vectorPath = gt(Number(Be.width), Be.height, Te(Be.vectorPath))));
    }
    const h = (w, g, v, M = !1) => {
      const T = c.get(ae.column(w));
      T && (T.borderColor = g, T.borderWidth = v, delete T.borderStyle);
      const W = M && c.get(ae.lane(w));
      W && (W.borderColor = g, W.borderWidth = v);
    }, m = H?.cardId ?? V?.cardId;
    He = /* @__PURE__ */ new Map();
    const p = !i?.dropTargets;
    if (m) {
      const w = o.cards.find((M) => M.id === m)?.laneId, g = cs(o, m);
      if (!i || i.laneCues)
        for (const M of g) M.id !== w && (h(M.id, rs, 2), He.set(M.id, "open"));
      if (i?.laneCues) {
        for (const M of o.lanes) if (!g.includes(M)) {
          const T = c.get(ae.column(M.id));
          T && (T.backgroundColor = "#e9e8e2"), He.set(M.id, "closed");
        }
      }
      const v = H ? H.outcome : V?.laneId ? { kind: "candidate", laneId: V.laneId } : null;
      v?.kind === "candidate" && (p && h(v.laneId, os, 3, !0), He.set(v.laneId, "over")), v?.kind === "refused" && (p && h(v.laneId, cr, 3), He.set(v.laneId, "refused"));
    }
    if (be && !m) {
      for (const w of be.open) w !== be.laneId && (h(w, rs, 2), He.set(w, "open"));
      be.laneId && !be.refusal && (h(be.laneId, os, 3, !0), He.set(be.laneId, "over")), be.laneId && be.refusal && (h(be.laneId, cr, 3), He.set(be.laneId, "refused"));
    }
    if (V?.laneId === null && V.spot) {
      const w = c.get(ae.card(V.cardId));
      w && (w.xPos = V.spot.x, w.yPos = V.spot.y);
    }
    if (ne) {
      He.set(ne.laneId, "refused"), h(ne.laneId, cr, 3, !0);
      const w = c.get(ae.caption(ne.laneId));
      if (w && (w.text = ne.reason, w.foregroundColor = "#b42318", !i)) {
        const g = c.get(ae.column(ne.laneId));
        g && (w.xPos = g.xPos + 6, w.width = g.width - 12, w.height = 30, w.vectorPath = gt(w.width, 30, 0), w.backgroundColor = "transparent");
      }
    }
    if (Ge = /* @__PURE__ */ new Set(), C && s === C) {
      const w = (v, M) => JSON.stringify(v) === JSON.stringify(M), g = (v) => {
        const M = c.get(v);
        M && (M.borderStyle = "dashed", M.borderColor = sd, M.borderWidth = 2, Ge.add(pe(v)));
      };
      for (const v of s.cards) w(v, o.cards.find((M) => M.id === v.id)) || g(ae.card(v.id));
      for (const v of s.lanes) w(v, o.lanes.find((M) => M.id === v.id)) || g(ae.lane(v.id));
    }
    for (const w of a) {
      w.options.id = pe(w.options.id);
      for (const g of w.relationships.associations)
        g.parentId = pe(g.parentId), g.childId = pe(g.childId);
    }
    return a;
  }
  function Uo() {
    return H || V ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function Li(s, a) {
    const c = s?.svgGroup?.node;
    if (!c || typeof document > "u") return;
    let h = [...c.children].find((m) => m.hasAttribute("data-sb-hit"));
    if (!a.hitBox) {
      h?.remove();
      return;
    }
    h || (h = document.createElementNS("http://www.w3.org/2000/svg", "rect"), h.setAttribute("data-sb-hit", ""), h.setAttribute("fill", "transparent"), h.setAttribute("pointer-events", "all"), c.insertBefore(h, c.firstChild)), h.setAttribute("width", String(a.width)), h.setAttribute("height", String(a.height));
  }
  function Y(s, a = {}) {
    if (z) return;
    ve = a.layout ?? ge, Xe = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const c = Oi(s), h = [];
    let m = !1;
    for (const { options: w } of c) {
      const g = w.id;
      if (D.has(g)) continue;
      const v = ce.get(g);
      ce.delete(g);
      const M = v && a.animate !== !1 && !En() ? { ...w, xPos: v.x, yPos: v.y } : w, T = e.nodes.add(zl(M));
      D.set(g, T), _e.set(g, { ...M }), T.ready && h.push(T.ready.then(() => {
        if (D.get(g) !== T) return;
        T.applyGovernance?.(), Li(T, w), ii(g) && (T.svgGroup?.back?.(), m = !0), ye(g)?.kind === "handle" && T.svgGroup?.front?.();
        const W = Pi(Xe?.model ?? s, g);
        W && T.svgGroup?.node?.setAttribute("aria-label", W);
      }).catch(() => {
      }));
    }
    const p = Xe;
    Pe = Promise.all([Pe, ...h]).then(() => {
      m && !z && (e.keepFramesBehind?.({ list: !1 }), e.keepLinesUnderNotes?.()), !(z || Xe !== p) && za(Oi(p.model), p);
    }).catch((w) => console.warn("WORKSHOP: could not draw the workshop", w));
  }
  function za(s, a) {
    const c = new Set(s.map((m) => m.options.id)), h = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [p, w] of [...D]) {
        if (c.has(p)) continue;
        for (const [v, M] of [...Me])
          M.parentId !== p && M.childId !== p || (M.parent.relationships?.removeAssociation(v), Me.delete(v));
        e.deselectNode?.(w), w.editor?.cancelInline?.(), D.delete(p), _e.delete(p);
        const g = Ee.get(p);
        g && (Ee.delete(p), We.delete(g)), e.nodes.remove(p);
      }
      for (const { options: p } of s) {
        const w = p.id, g = D.get(w);
        if (!g?.svgGroup) continue;
        const v = _e.get(w) ?? {}, M = g.editor?.isInlineEditing?.();
        (p.fontSize !== v.fontSize || p.foregroundColor !== v.foregroundColor || p.fontWeight !== v.fontWeight || p.textOpacity !== v.textOpacity || p.textYAlign !== v.textYAlign || p.textXAlign !== v.textXAlign) && (g.options.fontSize = p.fontSize, g.options.fontColor = p.foregroundColor, g.options.fontWeight = p.fontWeight, p.textOpacity !== v.textOpacity && (g.options.textOpacity = p.textOpacity ?? 1), p.textYAlign !== v.textYAlign && (g.options.textYAlign = p.textYAlign), p.textXAlign !== v.textXAlign && (g.options.textXAlign = p.textXAlign ?? "center"), g.applyTextStyle?.()), (p.width !== v.width || p.height !== v.height || p.vectorPath && p.vectorPath !== v.vectorPath) && (p.vectorPath ? (g.options.width = p.width, g.options.height = p.height, g.setShape?.(g.options.shape, p.vectorPath), ii(w) && g.toBack?.(!1)) : g.setSize?.(p.width, p.height)), p.text !== v.text && !M && g.setText?.(p.text), p.backgroundColor !== v.backgroundColor && g.setColors?.(p.backgroundColor), (p.borderColor !== v.borderColor || p.borderWidth !== v.borderWidth || p.borderStyle !== v.borderStyle) && (g.options.borderColor = p.borderColor, g.options.borderWidth = p.borderWidth, g.options.borderStyle = p.borderStyle, g.applyBorder?.());
        const T = p.xPos !== v.xPos || p.yPos !== v.yPos || Math.abs((g.options.x ?? 0) - p.xPos) > 0.5 || Math.abs((g.options.y ?? 0) - p.yPos) > 0.5;
        if (w !== (a.skip && pe(ae.card(a.skip))) && w !== (a.grip && pe(a.grip)) && T) {
          const j = a.animate && !En() ? 180 : 0, B = h.includes(g) ? () => {
            !z && D.get(w) === g && (e.getSelectedNodes?.() ?? []).includes(g) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && j && h.length === 1 && g.resizeRotate?.disable?.(), g.position(p.xPos, p.yPos, B, void 0, j);
        }
        const W = Pi(a.model, w);
        W && g.svgGroup.node.getAttribute("aria-label") !== W && g.svgGroup.node.setAttribute("aria-label", W), Ge.has(w) ? g.svgGroup.node.setAttribute("data-workshop-proposed", "") : g.svgGroup.node.removeAttribute("data-workshop-proposed"), g.svgGroup.node.toggleAttribute?.("data-workshop-focused", Ue), g.svgGroup.node.toggleAttribute?.("data-workshop-draft", _);
        const X = ye(w);
        if (X?.kind === "column") {
          const j = He.get(X.key);
          j ? g.svgGroup.node.setAttribute("data-workshop-drop", j) : g.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        X?.kind === "handle" && g.svgGroup.front?.(), Li(g, p), _e.set(w, { ...p });
      }
      const m = /* @__PURE__ */ new Map();
      for (const p of s) for (const w of p.relationships.associations) m.set(w.id, w);
      for (const [p, w] of [...Me])
        m.has(p) && D.get(w.parentId) === w.parent && D.get(w.childId) === w.child || (w.parent.relationships?.removeAssociation(p), Me.delete(p));
      for (const [p, w] of m) {
        if (Me.has(p)) continue;
        const g = D.get(w.parentId), v = D.get(w.childId);
        !g?.relationships || !v?.svgGroup || (g.relationships.addAssociation(v, Tn(w)), Me.set(p, { parentId: w.parentId, childId: w.childId, parent: g, child: v }));
      }
      Ta(a.model);
    }), At(a.model), Yt(), On = a.model, Yo(), Go(a.model), e.notifyNodeChanged?.();
  }
  let On = null;
  function Ln() {
    return !!ve.narrow || ve.lanesPerRow === 1;
  }
  function Ko() {
    let s;
    try {
      s = Kd(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: ve, focused: Ue, draft: _, scale: y, tagScale: k, narrow: Ln(), room: s, ...$ && { lesson: $ } };
  }
  function Mi() {
    if (b === 1) return [1, 1];
    const s = to(), a = Math.min(b, Lr(s));
    return [a, Math.round(wo(s, Ln() && !_, a) * 20) / 20];
  }
  function Yo() {
    if (!f || z) return;
    [y, k] = Mi();
    const s = On ?? o, a = i ? i.places(s, ve) : lt(s, { layout: ve }), c = i || s.lanes[0]?.station ? void 0 : a.places;
    let h = null;
    for (const w of D.values()) {
      const g = w.svgGroup?.node;
      g?.parentNode && (!h || g.compareDocumentPosition(h) & 4) && (h = g);
    }
    f.draw({
      board: s,
      scope: r,
      origin: ee,
      size: { width: a.width, height: a.height },
      ...Ko(),
      places: c,
      under: h,
      maxScale: b,
      ...n.onFocusDone && { onDone: () => Z(n.onFocusDone) }
    });
    const m = i ? Pl(a.parts, a.width, a.height).places : void 0;
    Ro = { places: c?.map((w) => ({ ...w, ...ha(s, w, hn) })) ?? m, width: a.width, height: a.height }, Xt();
  }
  function ja() {
    return (z ? [] : e.getSelectedNodes?.() ?? []).some((a) => D.get(a.id) === a);
  }
  function Xt() {
    const s = Bs, a = On ?? o;
    if (!!!(s && Ro && !z && !J && !_ && !L && !C && !O && Gn !== "off" && (Gn === "always" || Ue || ja()))) {
      Nt?.remove(), Nt = null;
      return;
    }
    let h;
    try {
      h = s.controls(a, Ro, { scale: Math.min(2, y), finger: Ln() });
    } catch {
      h = [];
    }
    Nt ? Nt.update(h, ee) : Nt = s.draw(e, r ?? "main", h, {
      origin: ee,
      announce: (m) => e.announce?.(m),
      onRuleEdit: (m, p) => {
        if (z || J || !n.onRuleEdit) return !1;
        const w = Z(n.onRuleEdit, m, p);
        return w instanceof Promise ? w.then(Boolean, () => !1) : !!w;
      }
    });
  }
  function qa() {
    const s = e.canvas?.node, a = Mi;
    if ([y, k] = a(), b === 1 || !f || !s || typeof MutationObserver > "u") return;
    let c = null;
    const h = new MutationObserver(() => {
      c && clearTimeout(c), c = setTimeout(() => {
        c = null;
        const [m, p] = a();
        z || m === y && p === k || (y = m, k = p, Yo());
      }, 120);
    });
    h.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), x = () => {
      h.disconnect(), c && clearTimeout(c);
    };
  }
  let qe = null;
  function Ti(s) {
    const a = ye(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Ke(s)) ?? null : null;
  }
  function Ei() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (H) return H.cardId;
    if (Qn) return Qn;
    const s = z ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && D.get(s[0].id) === s[0] ? Ti(s[0].id) : null;
  }
  let Jo = null;
  function $i() {
    z || !u || !qe || Ei() !== Jo && At(qe);
  }
  function At(s) {
    if (u) {
      qe = s, Jo = Ei();
      const a = o.lanes.map((m) => D.get(pe(ae.column(m.id)))?.svgGroup?.node).reduce((m, p) => p && (!m || m.compareDocumentPosition(p) & 4) ? p : m, null), c = e.canvas?.viewbox?.(), h = c && [c.x, c.y, c.width, c.height].every(Number.isFinite) ? { x: c.x - ee.x, y: c.y - ee.y, width: c.width, height: c.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: ee,
        layout: ve,
        above: a,
        view: h,
        announce: (m) => e.announce?.(m),
        focus: Jo,
        boardFocused: Ue,
        picked: S,
        onPick: Ha,
        gripSize: pn,
        release: U,
        earlier: P,
        answering: O,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : H?.outcome.kind === "candidate" && H.outcome.said ? { name: "card-" + H.cardId, text: H.outcome.said } : !I && he ? { name: he.name, text: he.reason } : null,
        refused: !!I?.last?.refusal || !I && !!he,
        onUnlink: (m, p) => {
          if (J || C || H || I || rt()) return;
          const w = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: p }, to: { id: m } } : { kind: "unlink_tasks", card: { id: m }, waitsOn: { id: p } }, g = et(o, [w]);
          "refused" in g ? e.announce?.(g.refused.reason) : oo(g.workshop, o.lanes[0]?.station ? { laneId: p } : { cardId: m });
        }
      });
    }
  }
  function ut(s) {
    return { x: s.x - ee.x, y: s.y - ee.y };
  }
  function Qo(s, a) {
    const c = i?.noteDay?.(o, ut(a), ve);
    return typeof c == "number" && Number.isFinite(c) && (s.day = c), s;
  }
  function Zo(s, a) {
    const c = i?.noteCell?.(o, ut(a), ve);
    return c ? s.cell = c : delete s.cell, s;
  }
  function ft(s) {
    return i ? i.places(s, ve) : { ...lt(s, { layout: ge }), parts: [] };
  }
  function Ba(s, a) {
    const c = i.places(s, ve).parts.find((h) => h.name === a);
    return c ? { x: c.x, y: c.y, width: c.width, height: c.height } : void 0;
  }
  function to() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function Fa() {
    Un?.(), Un = null, pn = dr(to());
    const s = e.canvas?.node;
    if (!no() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const c = () => {
      if (a = null, z || !no()) return;
      if (I || H) {
        a = setTimeout(c, 250);
        return;
      }
      const m = dr(to());
      Math.abs(m - pn) < 2 || (pn = m, Y(C ?? o));
    }, h = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(c, 200);
    });
    h.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), Un = () => {
      h.disconnect(), a && clearTimeout(a);
    };
  }
  function no() {
    return !i && !!o.lanes[0]?.station && Ue && !J && !C && !rt();
  }
  function Da(s) {
    const a = Ws(s);
    if (!a || !no()) return null;
    const c = o;
    return (h) => {
      const m = td(c, h), p = od(c, a, a.kind === "link" && m === a.from ? null : m);
      return p.next ? { next: p.next } : { next: c, clampedReason: p.refusal, refusal: p.refusal };
    };
  }
  function Ha(s) {
    if (z || Ue) return;
    const a = e.getSelectedNodes?.() ?? [];
    E = new Set(a.map((p) => p.id)), S = s, a.length && e.clearSelection?.(), qe && At(qe), Jt();
    const [c, h] = s.split(">"), m = (p) => o.lanes.find((w) => w.id === p)?.label ?? p;
    e.announce?.(`Path from ${m(c)} to ${m(h)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function Xo(s, a) {
    if (!i) {
      const c = Ud(s, { native: !0, origin: ee, rows: a, layout: ge, style: hn }).nodes;
      return no() ? [...c, ...qs(o, ee, pn)] : c;
    }
    return i.notes(s, ve, ee, hn);
  }
  function oo(s, a, c) {
    const h = i ? i.editsBetween(o, s) : rd(o, s);
    if (!h.length) return !1;
    const m = et(o, h);
    return "refused" in m ? (e.announce?.(m.refused.reason), Z(n.onRefuse, { ...a, laneId: m.refused.laneId, reason: m.refused.reason }), !1) : (o = m.workshop, Y(o, { skip: c }), e.announce?.(m.report.edits.map((p) => p.said).join(" ")), Z(n.onChange, Qe(o), { ...a, edits: h }), !0);
  }
  function Pi(s, a) {
    const c = ye(a);
    if (c?.kind === "lane" || c?.kind === "caption") {
      if (c.kind === "caption" && s.lanes.some((m) => m.station)) return null;
      const h = s.lanes.find((m) => m.id === c.key);
      return h ? `${h.label}, ${Lt(s, h.id)}` : null;
    }
    if (c?.kind === "card") {
      const h = s.cards.find((w) => w.id === c.key), m = h && i?.cardName?.(s, h.id);
      if (m) return m;
      const p = h && s.lanes.find((w) => w.id === h.laneId);
      return h && p ? `${h.label || "Empty card"}, in ${p.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return c?.kind === "handle" ? i ? i.label?.(s, Ke(a)) ?? null : nd(s, Ke(a)) : null;
  }
  function Vo(s, a) {
    const c = Xo(s).find((h) => h.options.id === a)?.options;
    return c ? { x: c.xPos, y: c.yPos } : null;
  }
  function Wt() {
    (H || I) && e.cancelGovernedDrag?.("host"), H = null, I = null, V && (V = null, Z(n.onPreview, null)), Ae(!1);
  }
  return {
    toCanvas(s) {
      if (z || J || rt() || O) return "This workshop is view-only here.";
      if (!o.cards.some((p) => p.id === s)) return "That card is no longer on the board.";
      const a = go(o, s);
      if (a) return a;
      V && It(), C && (Wt(), C = null, Y(o), e.refreshGovernance?.());
      const { width: c } = ft(o), h = D.get(pe(ae.card(s)))?.options, m = o.cards.find((p) => p.id === s);
      return Vn(s, mn({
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
      return { ...ge };
    },
    get bounds() {
      const { width: s, height: a } = ft(o);
      return { x: ee.x, y: ee.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = ft(o);
      if (!f) return { x: ee.x, y: ee.y, width: s, height: a };
      const c = Mr(o, { width: s, height: a }, { ...Ko(), scale: 1, tagScale: wo(1, Ln() && !_) });
      return { x: ee.x + c.x, y: ee.y + c.y, width: c.width, height: c.height };
    },
    frameAt(s) {
      const { width: a, height: c } = ft(o);
      if (!f) return { x: ee.x, y: ee.y, width: a, height: c };
      const h = Math.min(b, Lr(s)), m = Mr(o, { width: a, height: c }, { ...Ko(), scale: h, tagScale: b === 1 ? 1 : Math.round(wo(s, Ln() && !_, h) * 20) / 20 });
      return { x: ee.x + m.x, y: ee.y + m.y, width: m.width, height: m.height };
    },
    get focused() {
      return Ue;
    },
    setRelease(s) {
      z || (U = s ?? null, Go(On ?? o), qe && At(qe));
    },
    setEarlier(s) {
      z || (P = s ?? null, qe && At(qe));
    },
    setFocused(s) {
      if (z) return;
      const a = Ue;
      Ue = !!s;
      for (const c of D.values()) c.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Ue);
      a !== Ue && (S && (S = null, queueMicrotask(Jt)), !i && o.lanes[0]?.station ? (Wt(), Fa(), Y(C ?? o)) : qe && At(qe), Yo());
    },
    pulse() {
      return !z && !!f?.pulse();
    },
    get written() {
      return Object.fromEntries(te);
    },
    setControls(s) {
      z || (Gn = s === "always" || s === "selected" ? s : "off", Xt());
    },
    setLayout(s) {
      if (z) throw new Error("This workshop has been detached.");
      const a = ls(s, $);
      i ? i.places(o, a) : lt(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(ge) && (Wt(), ge = a, Y(C ?? o));
    },
    whenDrawn: () => Pe,
    update(s) {
      if (z) throw new Error("This workshop has been detached.");
      const a = de(s);
      Wt(), o = a;
      const c = J;
      J = A || d(o), Y(C ?? o), J !== c && e.refreshGovernance?.();
    },
    preview(s) {
      if (z) throw new Error("This workshop has been detached.");
      const a = s ? de(s) : null;
      Wt(), C = a, Xt(), Y(C ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const c = o.lanes.find((h) => h.id === s);
      z || !c || (Ae(!1), ne = { laneId: s, reason: a, timer: setTimeout(() => Ae(), 1500) }, dt(), e.announce?.(`${c.label}: ${a}`));
    },
    setReadOnly(s) {
      A = !!s;
      const a = A || d(o);
      z || J === a || (Wt(), J = a, Xt(), Y(C ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!z) {
        Wt(), z = !0, Pn.get(e)?.delete(jo), Un?.(), x?.(), f?.destroy(), $r.delete(ri), Nt?.remove(), Nt = null, he && clearTimeout(he.timer), e.element?.removeEventListener?.("pointerdown", fi, !0), e.element?.removeEventListener?.("pointermove", ai), e.element?.removeEventListener?.("focusin", li), e.element?.removeEventListener?.("focusout", di), e.element?.ownerDocument?.removeEventListener?.("keydown", ci), yn && cancelAnimationFrame(yn), re = null, bt.destroy(), e.element?.removeEventListener?.("pointerover", _o), ot && clearTimeout(ot), e.element?.ownerDocument?.removeEventListener?.("pointerup", hi, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", pi, !0), Ia?.();
        for (const [s, a] of ct) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of ct.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        ct.clear(), u && e.element?.removeEventListener?.("pointerover", ui), e.withPolicyAuthority(() => {
          for (const [s, a] of ze) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of Me) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of D)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), Me.clear(), ze.clear(), D.clear(), _e.clear(), We.clear(), Ee.clear(), va(), u?.destroy(), Kn = !1, Jt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function Qe(e) {
  if (!e.tally && !e.truth) return e;
  const { tally: t, truth: n, ...r } = e;
  return r;
}
function Z(e, ...t) {
  try {
    return e?.(...t);
  } catch (n) {
    console.error("WORKSHOP: a host callback threw", n);
    return;
  }
}
function fr(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function ss(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function as(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function ls(e, t = !1) {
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
const ud = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Qc = (e, t) => se().axisFraction(e, t);
function me(e) {
  return ud.includes(e.kind) ? e.kind : void 0;
}
function Re(e) {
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
  const t = To(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function To(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function fo(e) {
  const t = me(e);
  return t ? Ze(t).cards[0] : Ks;
}
const Eo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function Pr(e) {
  if (typeof e != "string" || !Eo.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function Fs(e) {
  return e.noteId ?? e.id;
}
function $o(e) {
  const t = To(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function Ds(e) {
  const t = Re(e);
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
const Hs = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, hd = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function Nr(e) {
  const t = Re(e), n = {}, r = (i) => {
    if (typeof i != "string" || !Hs.test(i)) throw new Error("Use a color such as #f0f0f0 for a card.");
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
function Gs(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        Nr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return Nr(t);
}
function Rr(e) {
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
function ds(e) {
  try {
    return !!So({ link: e });
  } catch {
    return !1;
  }
}
function So(e) {
  const t = Re(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Re(t.image);
    if (!Rr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = Re(t.link), o = r.data;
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
const cn = 96, pd = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, md = ["solid", "dashed", "dotted"], wd = 1e7;
function un(e) {
  const t = Re(e);
  if (typeof t.id != "string" || !pd.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: Pr(t.parentId), childId: Pr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const u = t[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > d) throw new Error("A line's look is out of range.");
      n[o] = u;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !Hs.test(t.lineColor)) throw new Error("Use a color such as #666666 for a line.");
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
    const o = Re(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= wd;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const d = Re(i), u = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!u(d.x) || !u(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: d.x, y: d.y };
  }
  return n;
}
function gd(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(un).map((r) => Us(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (Mt(n.map((r) => r.id), "line ID"), n.length > cn) throw new Error(`A workshop holds up to ${cn} lines.`);
  return n;
}
function Us(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function Mt(e, t) {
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
const an = (e) => "lane-" + e, yt = (e) => "card-" + e, Co = (e) => "image-" + e;
function Zc(e, t = {}) {
  const n = yd(e), r = ae.of(t.scope);
  return Zr(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = n.filter((f) => f.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...u, ...i.map((f) => r.card(f.id))] };
  });
}
const Xr = 5, Ks = 24, Oo = 3;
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
function de(e) {
  const t = Re(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !me(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = me(t), o = r ? Ze(r) : void 0, i = { id: Ve }, d = tt(t.title, 120), u = t.quiz !== void 0 && t.quiz !== null, f = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), y = u && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (f ? 1 : 2) || t.lanes.length > (y ? ji.slots + 1 : Xr + (u ? 1 : 0)))
    throw new Error(u ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const k = o?.cards ?? [Ks, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > k[0]) throw new Error(k[1]);
  const x = t.lanes.map((L) => {
    const l = Re(L), b = { id: Ve(l.id), label: tt(l.label) };
    if (l.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (l.capacity !== void 0) {
      const A = n ? 576 : 24;
      if (typeof l.capacity != "number" || !Number.isInteger(l.capacity) || l.capacity < 1 || l.capacity > A)
        throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
      b.capacity = l.capacity;
    }
    if (o?.readLane?.(l, b, i), l.station !== void 0) {
      const A = Re(l.station), O = y ? ji.columns : Oo, $ = (U, P = Oo) => {
        if (typeof U != "number" || !Number.isInteger(U) || U < 0 || U >= P)
          throw new Error("Use map coordinates from 0 to " + (P - 1) + ".");
        return U;
      };
      if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const F = A.next.map(Ve);
      Mt(F, "onward stop"), b.station = { column: $(A.column, O), row: $(A.row), next: F, outcome: tt(A.outcome, 160) }, A.image !== void 0 && (b.station.image = Ds(A.image));
    }
    return b;
  }), S = x.map((L) => L.id);
  Mt(S, "lane ID");
  const E = t.weigh === void 0 ? void 0 : vd(t.weigh, S, !!(n || r || t.experience !== void 0 || x.some((L) => L.station)));
  if (r && x.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || x.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (x.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (x.some((L) => L.station)) {
    if (!x.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    Mt(x.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of x)
      if (L.station.next.some((l) => l === L.id || !S.includes(l))) throw new Error("Connect each stop to another station on this map.");
  }
  const I = t.cards.map((L) => {
    const l = Re(L), b = { id: Ve(l.id), label: r ? tt(l.label) : fd(l.label), laneId: Ve(l.laneId) };
    if (!S.includes(b.laneId)) throw new Error("Card refers to an unknown lane.");
    if (l.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      b.override = kd(l.override, S, b.laneId);
    }
    if (l.allowedLaneIds !== void 0) {
      if (!Array.isArray(l.allowedLaneIds) || l.allowedLaneIds.length > x.length) throw new Error("Invalid allowed lanes.");
      if (b.allowedLaneIds = l.allowedLaneIds.map(Ve), Mt(b.allowedLaneIds, "allowed lane"), !b.allowedLaneIds.includes(b.laneId) && !b.override || !b.allowedLaneIds.every((A) => S.includes(A)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (l.look !== void 0) {
      const A = Nr(l.look);
      A && (b.look = A);
    }
    if (l.asNote !== void 0) {
      const A = So(l.asNote);
      A && (b.asNote = A);
    }
    if (l.noteId !== void 0 && l.noteId !== b.id && (b.noteId = Pr(l.noteId)), l.free !== void 0) {
      if (l.free !== !0 || !x.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
      b.free = !0;
    }
    if (o?.readCard(l, b, i), !r && t.rank !== void 0 && t.rank !== null && l.order !== void 0 && (b.order = se().readRankKey(l.order)), E && l.points !== void 0 && (b.points = xd(l.points)), n) {
      if (typeof l.points != "number" || !Number.isInteger(l.points) || l.points < 1 || l.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (b.points = l.points, l.dependsOn !== void 0) {
        if (!Array.isArray(l.dependsOn) || l.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        b.dependsOn = l.dependsOn.map(Ve), Mt(b.dependsOn, "dependency");
      }
    }
    return b;
  });
  Mt(I.map((L) => L.id), "card ID");
  const C = { version: 1, title: d, lanes: x, cards: I };
  if (E && (C.weigh = E), t.experience !== void 0) {
    const L = Re(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    C.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    C.signals = t.signals.map((L) => {
      const l = Re(L), b = Ve(l.cardId), A = Ve(l.laneId);
      if (!I.some((O) => O.id === b) || !S.includes(A))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ve(l.id),
        label: tt(l.label),
        cardId: b,
        laneId: A,
        whenPresent: tt(l.whenPresent, 160),
        whenAbsent: tt(l.whenAbsent, 160)
      };
    }), Mt(C.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = gd(t.lines, new Set(I.map((l) => l.id)));
    L.length && (C.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    C.presentationOrder = Zr({ lanes: x, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    C.quiz = gl(t.quiz, S, I.map((l) => l.id));
  }
  if (t.rank !== void 0 && t.rank !== null && (C.rank = se().readRank(t.rank, S, C.quiz?.tray, !!(n || r || t.experience !== void 0 || x.some((L) => L.station)))), C.quiz?.questions.some((L) => L.lanes.length < 2) && !C.rank && r !== "nest")
    throw new Error("Question " + (C.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (C.truth = se().readTruth(t.truth, C)), t.tally !== void 0 && t.tally !== null) {
    const L = C.rank && t.tally.as === "rank";
    C.tally = L ? se().readRankTally(t.tally, I.map((l) => l.id)) : Ss(t.tally, S);
  }
  const _ = cd(t.callout);
  if (_ && (C.callout = _), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    C.behaviour = Fe().validate(t.behaviour, { ...C, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = Ua(t.appearance, Ka({ lanes: x, kind: t.kind, nest: t.nest }));
    L && (C.appearance = L);
  }
  if (C.rank?.top !== void 0 && se().checkRankTop(C), n)
    return C.kind = "release-plan", Qa(C), C;
  if (r && o) {
    C.kind = r, o.readBoard(t, C, i);
    const L = o.validate(C);
    if (L) throw new Error(L);
    return C;
  }
  for (const L of x)
    if (kt({ cards: I.filter((l) => !l.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return C;
}
function kt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function vd(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Re(e), o = (d) => {
    const u = Ve(d);
    if (!t.includes(u)) throw new Error("A board weighs two of its own columns.");
    return u;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function xd(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > zn) throw new Error("A card weighs from 1 to " + zn + ".");
  return e;
}
const Ys = 65536;
function Xc(e) {
  const t = JSON.stringify(de(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > Ys) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function Vc(e) {
  if (e.length > Ys) throw new Error("This workshop is too large to open from a link.");
  const t = new URLSearchParams(e.slice(1)), n = t.get("model");
  if (!e.startsWith("#") || !n || Array.from(t.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return de(r);
}
function Vr(e, t, n) {
  const r = me(e);
  return r ? Ze(r).planMove(e, t, n) : void 0;
}
function Lo(e, t) {
  if (me(e)) return e.lanes.filter((r) => Vr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Fn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && vs(e, t) ? e.lanes.filter((r) => r.id === t.laneId || kt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && kt(e, r.id) < (r.capacity ?? 1 / 0));
}
function _r(e, t, n) {
  const r = e.cards.find((d) => d.id === t), o = Vr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const d = Fn(e, r, n);
    if (!d) throw new Error("Move is unavailable.");
    return d;
  }
  if (!r || !Lo(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((d) => d === r ? Po({ ...r, laneId: n }) : d) };
  return e.rank?.lane === n ? se().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? se().rankRemove(i, t, n) : i;
}
function Id(e, t, n) {
  if (!t.cards.find((u) => u.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((u) => u.id === n ? Po(u) : u) };
  let i = !1;
  try {
    de(o);
  } catch {
    i = !0;
  }
  const d = me(e);
  return !i && d && (i = Ze(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in Fe().check(e, o)), i ? t : o;
}
function Po(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function $t(e, t, n) {
  const r = ei(e, t, n);
  if (!r || r === e) return r;
  const o = Id(e, r, t);
  return e.behaviour && "refused" in Fe().check(e, o) ? null : o;
}
function Ad(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function eu(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Sd(e, t) {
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
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || $t(e, t, n) || Bn(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : wt(e, t, n) ?? "That move is not available.";
}
function Js(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Cd(e, t, n, r) {
  return { ...Js(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function Bn(e, t, n, r) {
  const o = e.cards.find((y) => y.id === t);
  if (!o || o.laneId === n || !e.lanes.some((y) => y.id === n) || !Ad(e) || $t(e, t, n)) return null;
  const i = wt(e, t, n) ?? "That move is not available.", d = ei(e, t, n), u = d && d !== e ? d : me(e) ? { ...e, cards: [...e.cards.filter((y) => y.id !== t), o] } : e, f = Cd(o, i, r);
  try {
    return de({ ...u, cards: u.cards.map((y) => y.id === t ? { ...Po(y), laneId: n, override: f } : y) });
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
    const f = d.laneId !== i.laneId, y = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !y) return d.override ? { ...u, override: d.override } : u;
    if (!i.override) return u;
    if (f && !y) {
      const I = Bn(e, i.id, i.laneId, n)?.cards.find((C) => C.id === i.id)?.override;
      return I ? { ...u, override: I } : u;
    }
    const k = e.kind === "launch-plan" || e.kind === "hiring-plan", x = me(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : k ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!x.length) return u;
    const S = et(e, x, { actor: { by: Js(n).by, via: "chat" }, now: n.at }), E = "refused" in S ? void 0 : S.workshop.cards.find((I) => I.id === i.id);
    return E?.override && E.laneId === i.laneId && (E.lag ?? 0) === (i.lag ?? 0) && E.duration === i.duration && (E.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: E.override } : u;
  });
  return { ...t, cards: o };
}
const Od = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Wr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Od[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function ei(e, t, n) {
  const r = e.cards.find((d) => d.id === t);
  if (!r || !e.lanes.some((d) => d.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Fn(e, r, n);
  const o = Vr(e, t, n);
  if (o !== void 0) return o;
  const i = Jd(e, t, n);
  return i || (n === "prototype" && Gt(e) === "customer-interviews" ? null : Lo(e, r).some((d) => d.id === n) ? _r(e, t, n) : null);
}
function cs(e, t) {
  return e.lanes.filter((n) => $t(e, t, n.id) !== null);
}
function wt(e, t, n) {
  const r = ei(e, t, n);
  if (r !== null) {
    const x = r === e || !e.behaviour ? null : Fe().check(e, r);
    return x && "refused" in x ? x.refused.sentence : null;
  }
  const o = e.cards.find((x) => x.id === t), i = e.lanes.find((x) => x.id === n);
  if (!o || !i) return "That move is not available.";
  const d = me(e), u = d && Ze(d).refusal;
  if (u) return u(e, t, n);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const x = Dt(e, n), S = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, E = Fn(S, o, n);
    return E ? `Needs ${Dt(E, n) - x} points. It already holds ${x} of ${i.capacity} points.` : f;
  }
  const y = e.lanes.find((x) => x.id === o.laneId);
  if (y?.station && !vs(e, o) && !y.station.next.includes(n)) return `${i.label} can't be reached from ${y.label}.`;
  const k = kt(e, n);
  if (i.capacity !== void 0 && k >= i.capacity && !(y?.station && o.free)) {
    const x = y?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${k} of ${i.capacity} ${x}.`;
  }
  return f;
}
function hr(e) {
  return !0;
}
function Ld(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !Gt(e);
}
function Md(e) {
  const t = Gt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Td(e) {
  const t = To(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Ed = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function fn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Ed.test(t) && !n.has(t) ? t : Dn(e, "card");
}
function jt(e, t, n) {
  const r = e.lanes.find((u) => u.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Md(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= fo(e) ? `This board is at its size limit of ${fo(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : ea(e, t, n) ? null : wt(Vs(e, t, n), fn(e, n.id), t);
  if (me(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = ta(e, t, n);
    return typeof u == "string" ? u : us(e, u);
  }
  if (e.cards.length >= fo(e)) return `This board is at its size limit of ${fo(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = kt(e, t);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const u = Zs(n.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((y) => y.id));
    if ((e.lines?.length ?? 0) + u.filter((y) => !f.has(y.id)).length > cn)
      return `A workshop holds up to ${cn} lines.`;
  }
  return us(e, { ...e, cards: [...e.cards, { id: fn(e, n.id), label: $o(ti(n) || Ht(e)), laneId: t }] });
}
function us(e, t) {
  if (!e.behaviour) return null;
  const n = Fe().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function Qs(e) {
  try {
    return e && typeof e == "object" ? Gs(e) : void 0;
  } catch {
    return;
  }
}
function zr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      So({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? So(t) : void 0;
}
function Zs(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = un(r);
    } catch {
      const i = (u) => {
        const { id: f, parentId: y, childId: k, targetPoint: x } = Re(r);
        return un({ id: f, parentId: y, childId: k, ...u ? { targetPoint: x } : {} });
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
function en(e, t, n) {
  return e && e.map((r) => No(r, t, n));
}
function Xs(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function Nn(e, t, n, r) {
  if (jt(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return ea(e, t, n, r);
  if (me(e)) {
    const _ = ta(e, t, n), L = _.cards[_.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((b) => b.id === r && b.laneId === t);
    return l < 0 ? _ : { ..._, cards: [...e.cards.slice(0, l), L, ...e.cards.slice(l)] };
  }
  const o = Qs(n.look), i = ti(n), d = i || Ht(e);
  let u = zr(n.asNote);
  i || (u = { ...u, text: "" }), d.length > 80 && u?.text === void 0 && d.length <= 4e3 && (u = { ...u, text: d });
  const f = fn(e, n.id), y = f !== n.id && typeof n.id == "string" && Eo.test(n.id) ? n.id : void 0, k = e.lanes.some((_) => _.station), x = e.weigh && !u?.text ? Rl(d) : void 0, S = {
    id: f,
    label: $o(x?.weight ? x.label : d),
    laneId: t,
    ...x?.weight ? { points: x.weight } : {},
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...y ? { noteId: y } : {},
    ...k ? { free: !0 } : {}
  }, E = r === void 0 ? -1 : e.cards.findIndex((_) => _.id === r && _.laneId === t), I = E < 0 ? [...e.cards, S] : [...e.cards.slice(0, E), S, ...e.cards.slice(E)], C = n.lines === void 0 ? void 0 : Xs(e, Zs(n.lines).map((_) => No(_, n.id, S.id)));
  return de({ ...e, cards: I, ...C ? { lines: C } : {} });
}
function Vs(e, t, n, r) {
  const { label: o, points: i } = Td(typeof n.label == "string" ? n.label : ""), d = fn(e, n.id), u = d !== n.id && typeof n.id == "string" && Eo.test(n.id) ? n.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, y = r === void 0 ? -1 : e.cards.findIndex((k) => k.id === r && k.laneId === t);
  return { ...e, cards: y < 0 ? [...e.cards, f] : [...e.cards.slice(0, y), f, ...e.cards.slice(y)] };
}
function ea(e, t, n, r) {
  const o = Vs(e, t, n, r), i = fn(e, n.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === t) return de(o);
  const u = Fn(o, d, t);
  return u ? de(u) : null;
}
function ta(e, t, n) {
  const r = ti(n), o = Ze(me(e)).fromNote(e, r, Ht(e, n.under), n);
  if (typeof o == "string") return o;
  const i = et(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, u = fn(e, n.id), f = u !== n.id && typeof n.id == "string" && Eo.test(n.id) ? n.id : void 0, y = Qs(n.look), k = r ? zr(n.asNote) : { ...zr(n.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: u,
    ...f ? { noteId: f } : {},
    ...y ? { look: y } : {},
    ...k ? { asNote: k } : {}
  };
  const x = Ze(me(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && x.landNote ? x.landNote(i.workshop, u, n.day) : i.workshop;
}
function ti(e) {
  return typeof e?.label == "string" ? To(e.label) : "";
}
function fs(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === Ht(e, t.parentId) || t.label === Ht(e)) ? "" : n !== void 0 && n !== "" && $o(n) === t.label ? n : jr(e, t);
}
function na(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = Wr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = me(e), r = Wr(t), o = n ? Ze(n).cardText(e, t) : e.rank ? se().rankCardText(e, t, t.label) : t.label;
  return r ? o + `
` + r : o;
}
function jr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = me(e);
  return n ? Ze(n).noteText(e, t) : t.label;
}
function go(e, t) {
  const n = e.cards.find((r) => r.id === t);
  if (!n) return "That card is no longer on the board.";
  if (Gt(e)) return "This card stays on the board.";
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
function hs(e, t, n = oa(e, t)) {
  if (go(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((u) => u !== t) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => No(i, t, n));
  return de({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function $d(e, t, n = oa(e, t)) {
  const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => No(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function oa(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? Fs(n) : t;
}
function pr(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function Rn(e, t) {
  if (e.kind) return Pd;
  let n;
  try {
    n = un(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = Us(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= cn ? `A workshop holds up to ${cn} lines.` : null;
}
const Pd = "Lines join the cards of a lane workshop to notes and to each other.";
function yo(e, t) {
  return Rn(e, t) !== null ? null : de({ ...e, lines: Xs(e, [un(t)]) });
}
function ps(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? de({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function ra(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${t}->${n}`;
  for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
  return un({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Nd(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function ia(e, t) {
  return sa(e, t, !1);
}
function Lt(e, t) {
  return sa(e, t, !0);
}
function sa(e, t, n) {
  const r = e.lanes.find((I) => I.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = Dt(e, t);
    return r.capacity ? I + (n ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = me(e);
  if (o) return Ze(o).caption(e, t);
  const i = Qd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.rank && se().rankLaneCaption(e, t, e.behaviour ? Fe().laneLimit(e, t) : r.capacity, n);
  if (typeof d == "string") return d;
  const u = Sl(e, t, n);
  if (u !== null) return u;
  const f = e.cards.filter((I) => I.laneId === t).length, y = e.behaviour ? Fe().laneLimit(e, t) : r.capacity, k = kt(e, t), x = (I) => I + (I === 1 ? " card" : " cards");
  if (n) {
    const I = ms(e, t) ? ", weighing " + xr(e, t) : "";
    return y !== void 0 && k !== f ? k + " of " + y + " · " + x(f - k) + I : (y !== void 0 ? f + " of " + y : x(f)) + I;
  }
  const S = y !== void 0 && k !== f ? k + " / " + y + " · +" + (f - k) : y !== void 0 ? f + " / " + y : String(f);
  if (!ms(e, t)) return S;
  const E = (e.weigh.for === t ? "+" : "−") + xr(e, t);
  return y !== void 0 ? S + " · " + E : E;
}
const ms = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function Rd(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || me(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? Fe().laneLimit(e, t) : n.capacity;
  return r !== void 0 && kt(e, t) >= r;
}
const De = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, at = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function aa(e, t = De, n = 28, r) {
  const { pitch: o, row: i, top: d } = t, u = !!e.lanes[0].station, f = e.lanes.map((x) => e.cards.filter((S) => S.laneId === x.id).length), y = d + Math.max(1, ...r ?? f) * i + 36, k = e.lanes.map((x, S) => ({
    x: u ? x.station.column * (o + n) : S * o,
    y: u ? x.station.row * y : 0
  }));
  return {
    points: k,
    width: Math.max(...k.map((x) => x.x)) + o,
    height: Math.max(...k.map((x, S) => x.y + d + (u ? Math.max(1, f[S]) : f[S] + 1) * i))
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
function Dn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function la(e) {
  const t = de(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function _d(e, t) {
  const n = la(e), r = Dn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), de(n);
}
function Wd(e, t, n) {
  const r = la(e);
  return r.cards.push({
    id: Dn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), de(r);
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
function ws(e, t, n) {
  const r = de(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((k) => k.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Xr) throw new Error("A map can have up to five stations.");
  const i = tt(n?.label), d = tt(n?.outcome, 160), u = Dn(r, "station");
  let f, y = 1 / 0;
  for (let k = 0; k < Oo; k++)
    for (let x = 0; x < Oo; x++) {
      if (r.lanes.some((E) => E.station.column === x && E.station.row === k)) continue;
      const S = Math.abs(o.station.column - x) + Math.abs(o.station.row - k);
      S < y && (y = S, f = { column: x, row: k });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...f, next: [], outcome: d, ...n.image === void 0 ? {} : { image: Ds(n.image) } } }), r.presentationOrder?.push(u), r;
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
}, qr = (e) => "caption-" + e, sn = (e) => "column-" + e, gs = "rules-board";
function Hn(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function lu(e, t) {
  const n = Hn(t);
  return n ? n + ":" + e : e;
}
const ae = {
  lane: an,
  card: yt,
  image: Co,
  caption: qr,
  column: sn,
  rules: gs,
  of(e) {
    const t = Hn(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(an(r)),
      card: (r) => n(yt(r)),
      image: (r) => n(Co(r)),
      caption: (r) => n(qr(r)),
      column: (r) => n(sn(r)),
      rules: n(gs)
    };
  }
};
function da(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function ca(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function gt(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function ys(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function ho(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((u, f) => u + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const ua = 152, Br = ua + 12, zd = 12;
function jd(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function qd(e) {
  const t = e?.laneWidth;
  if (t === void 0) return De.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function fa(e) {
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
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - De.height) : 0;
}
function lt(e, t = {}) {
  const n = de(e), { row: r, top: o } = De, i = !!n.lanes[0].station, d = i ? De.pitch : qd(t.layout), u = i ? 0 : fa(t.layout), f = ni(n), y = n.lanes.map((_) => n.cards.filter((L) => L.laneId === _.id).length), k = (_) => Math.max(y[_], (Array.isArray(t.rows) ? t.rows[_] : t.rows) ?? 0), x = !!n.lanes[0].station, S = n.lanes.some((_) => _.station?.image), E = jd(t.layout, n.lanes.length), I = (_) => !!t.layout?.lesson && n.quiz?.tray === n.lanes[_].id && k(_) === 0, C = [];
  if (x) {
    const { points: _ } = aa(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((L, l) => C.push({
      laneId: L.id,
      x: _[l].x,
      y: _[l].y + (S ? L.station.row * Br : 0),
      width: d,
      height: o + (L.station.image ? Br : 0) + Math.max(I(l) ? 0 : 1, k(l)) * r,
      column: L.station.column,
      row: L.station.row
    }));
  } else {
    let _ = 0;
    for (let L = 0; L < n.lanes.length; L += E) {
      const l = n.lanes.slice(L, L + E), b = l.map((O, $) => L + $).filter((O) => !I(O)), A = b.length ? o + (Math.max(...b.map(k)) + 1) * r + Math.max(0, ...l.map((O) => Bd(n, O.id, u, f))) : o + 12;
      l.forEach((O, $) => C.push({ laneId: O.id, x: $ * d, y: _, width: d, height: I(L + $) ? o + 12 : A, column: $, row: L / E })), _ += A + zd;
    }
  }
  return { places: C, width: Math.max(...C.map((_) => _.x + _.width)), height: Math.max(...C.map((_) => _.y + _.height)) };
}
function ha(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? qt.fontSize) - 1), o = ia(e, t.laneId), i = (t.width ?? De.pitch) - (De.pitch - De.width), d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: y, counter: k } = El(t.x, t.y, d, i, Gi(r), Dd(e, n, i));
    return { label: y, value: k };
  }
  const { label: u, counter: f } = Ms(t.x, t.y, d, i, Gi(r), Tl(e));
  return { label: u, value: f };
}
const Fd = De.top - 6 - 4;
function Dd(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? qt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => $l(d.label, r, o))));
  return i > 1 ? Math.min(Fd, Math.ceil(i * r * 1.3 + 10)) : Et;
}
const Hd = 4;
function Gd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: d } = De, u = t.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: y } = lt(e, t), k = t.style ?? {}, x = k.textColor ?? qt.fontColor, S = k.borderColor ?? qt.borderColor, E = k.borderWidth ?? qt.borderWidth, I = k.cornerRadius ?? 0, C = k.fontSize ?? qt.fontSize, _ = k.laneFontSize ?? C + 2, L = k.captionFontSize ?? Math.max(11, C - 1), l = f ? 0 : fa(t.layout), b = ni(e), A = [], O = /* @__PURE__ */ new Map(), $ = Object.fromEntries(Object.entries({
    backgroundColor: k.backgroundColor,
    textColor: k.textColor,
    fontFamily: k.fontFamily,
    borderColor: k.borderColor,
    borderWidth: k.borderWidth,
    cornerRadius: k.cornerRadius
  }).filter(([, P]) => P !== void 0));
  $.backgroundColor && !$.borderColor && ($.borderColor = Os($.backgroundColor) ?? Hi.borderColor);
  const F = (P) => {
    const R = { options: {
      shapeHint: "rectangle",
      vectorPath: gt(P.width, P.height, I),
      foregroundColor: x,
      borderColor: S,
      borderWidth: E,
      ...k.fontFamily ? { fontFamily: k.fontFamily } : {},
      ...P
    }, relationships: { associations: [] } };
    return A.push(R), R;
  };
  if (e.lanes.forEach((P, R) => {
    const K = y[R], te = u.x + K.x, J = u.y + K.y, z = P.station?.image, D = f ? n : K.width, _e = f ? r : D - (n - r);
    F({
      id: sn(P.id),
      text: "",
      name: P.label,
      xPos: te + 2,
      yPos: J,
      width: D - 4,
      height: K.height,
      vectorPath: gt(D - 4, K.height, I ? I + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : ys(at[R % at.length], 0.6),
      borderColor: f ? "#a8b5aa" : ys(at[R % at.length], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const Me = f ? null : ha(e, K, k), We = Me?.label ?? { x: te + 8 - u.x, y: J + 6 - u.y, width: _e, height: 58 }, Ee = f && e.truth ? se().pipelineCaption(e, P.id) : "", H = !!k.lesson && !!Ee, V = sr(Ee && !H ? P.label + `
` + Ee : P.label, _, We.width - 16, We.height - 8);
    F({
      id: an(P.id),
      text: V.text,
      name: P.label,
      xPos: u.x + We.x,
      yPos: u.y + We.y,
      width: We.width,
      height: We.height,
      backgroundColor: at[R % at.length],
      fontSize: V.fontSize
    });
    const nt = f ? H ? Ee : "" : ia(e, P.id), ke = Math.ceil(L * 1.3 * Hd + 12), be = H ? ho(Ee, L, n - 20, ke - 8) : L, $e = H ? { x: te + 2 - u.x, y: J + K.height + 10 - u.y, width: n - 4, height: ke } : Me?.value ?? { x: te + 8 - u.x, y: J + 68 - u.y, width: _e, height: 22 };
    F({
      id: qr(P.id),
      text: nt,
      name: P.label,
      xPos: u.x + $e.x,
      yPos: u.y + $e.y,
      width: $e.width,
      height: $e.height,
      vectorPath: gt($e.width, $e.height, f ? 0 : Math.round($e.height / 2)),
      backgroundColor: f ? "transparent" : Rd(e, P.id) ? at[R % at.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: be
    }), z && A.push({ options: {
      id: Co(P.id),
      name: z.alt,
      text: "",
      xPos: te + 8,
      yPos: J + d,
      width: r,
      height: ua,
      shapeHint: "rectangle",
      image: z.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let we = 0;
    e.cards.filter((ce) => ce.laneId === P.id).forEach((ce, ne) => {
      const he = na(e, ce), Le = l > i && b.has(ce.id), Pe = f ? r - 20 : _e, Xe = f ? i - 6 : Le ? l : i, ge = we;
      Le && (we += l - i);
      const ve = f && !ce.free, He = !ve && !ce.look && !k.card && !k.plainCards ? { ...Hi, ...$ } : k.card, Ge = ve ? {} : { ...He, ...ce.look }, Ut = ve ? I : He?.cornerRadius ?? I, Ue = ve || ce.look ? void 0 : He?.effect;
      O.set(yt(ce.id), Ut), F({
        id: yt(ce.id),
        text: he,
        name: ce.label,
        xPos: te + (f ? 18 : 8),
        yPos: J + d + (z ? Br : 0) + ne * o + ge,
        width: Pe,
        height: Xe,
        ...Ut !== I ? { vectorPath: gt(Pe, Xe, Ut) } : {},
        backgroundColor: ve ? "#ffda75" : Ge.backgroundColor ?? k.backgroundColor ?? qt.backgroundColor,
        ...Ge.textColor ? { foregroundColor: Ge.textColor } : {},
        ...Ge.fontFamily ? { fontFamily: Ge.fontFamily } : {},
        ...Ge.borderColor ? { borderColor: Ge.borderColor } : {},
        ...Ge.borderWidth !== void 0 ? { borderWidth: Ge.borderWidth } : {},
        ...Ue ? { filters: { vect: Ue } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...Le ? { textInset: { left: 0.025, right: 0.025, top: 18 / Xe, bottom: 12 / Xe } } : {},
        fontSize: ho(he, Ge.fontSize ?? C, Pe - 16, Xe - 8)
      });
    });
  }), e.appearance) for (const { options: P } of A) {
    const R = Ya(e.appearance, P.id, {
      fill: P.backgroundColor,
      line: P.borderColor,
      lineWidth: P.borderWidth,
      fontSize: P.fontSize,
      height: P.height
    });
    if (R.height !== P.height && (P.vectorPath = gt(P.width, R.height, O.get(P.id) ?? k.card?.cornerRadius ?? I), R.fontSize = ho(String(P.text ?? ""), R.fontSize ?? C, P.width - 16, R.height - 8)), /^lane-/.test(P.id) && R.fontSize !== P.fontSize && R.fontSize) {
      const K = sr(String(P.name ?? P.text ?? ""), R.fontSize, P.width - 16, P.height - 8);
      R.fontSize = K.fontSize, P.text = K.text;
    }
    Object.assign(
      P,
      { backgroundColor: R.fill, borderColor: R.line, borderWidth: R.lineWidth, fontSize: R.fontSize, height: R.height },
      R.weight && { fontWeight: R.weight },
      R.ink && { foregroundColor: R.ink }
    );
  }
  if (k.lesson) for (const { options: P } of A) {
    const R = P.id;
    if (/^column-/.test(R) && e.quiz?.tray === R.slice(7) && !e.cards.some((te) => te.laneId === e.quiz.tray) && Object.assign(P, { borderStyle: "dashed", backgroundColor: "transparent" }), !/^(lane|caption)-/.test(R)) continue;
    if (f && /^caption-/.test(R)) {
      const te = Ni(e.appearance, "lane-" + R.slice(8), { fill: "transparent" });
      String(P.text ?? "").trim() && Object.assign(P, { backgroundColor: "transparent", borderWidth: 0, textYAlign: "top" }, te.ink && { foregroundColor: te.ink });
      continue;
    }
    const K = Ni(e.appearance, R, { fill: P.backgroundColor, line: P.borderColor, lineWidth: P.borderWidth, fontSize: P.fontSize }, String(P.text ?? ""));
    if (f && /^lane-/.test(R)) K.fontSize = P.fontSize;
    else if (/^lane-/.test(R) && K.fontSize && K.fontSize !== P.fontSize) {
      const te = sr(String(P.name ?? P.text ?? ""), K.fontSize, P.width - 16, P.height - 8);
      K.fontSize = te.fontSize, P.text = te.text;
    }
    Object.assign(
      P,
      { backgroundColor: K.fill, borderColor: K.line, borderWidth: K.lineWidth, fontSize: K.fontSize },
      K.weight && { fontWeight: K.weight },
      K.ink && { foregroundColor: K.ink },
      /^lane-/.test(R) && k.headerFontFamily && { fontFamily: k.headerFontFamily }
    );
  }
  if (f && e.truth?.t === "slots") {
    const P = se().pipelineMarks(e);
    for (const { options: R } of A) {
      const K = /^card-/.test(R.id) ? R.id.slice(5) : null;
      if (!K || P[K] === void 0) continue;
      const te = P[K] ? dn.right : dn.wrong, J = te.icon + " " + String(R.text ?? "");
      Object.assign(R, {
        borderColor: te.borderColor,
        borderWidth: te.borderWidth,
        text: J,
        fontSize: ho(J, R.fontSize, R.width - 16, R.height - 8)
      });
    }
  }
  for (const { options: P } of A) /^caption-/.test(P.id) && !String(P.text ?? "").trim() && (P.backgroundColor = "transparent");
  const U = new Map(A.map((P) => [P.options.id, P]));
  for (const P of e.lanes)
    P.station && (U.get(sn(P.id)).relationships.associations = P.station.next.map((R) => ({
      id: P.id + "-to-" + R,
      parentId: sn(P.id),
      childId: sn(R),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const P of e.cards)
      for (const R of P.dependsOn ?? []) {
        const K = yt(R), te = yt(P.id);
        U.get(K).relationships.associations.push({
          id: `dependency-${R.length}-${R}-${P.id}`,
          parentId: K,
          childId: te,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (da(A, Hn(t.scope)), t.beside) {
    const P = new Set(t.beside), R = new Set(A.map((J) => J.options.id)), K = /* @__PURE__ */ new Map();
    for (const J of [...R]) {
      if (!P.has(J)) continue;
      const z = ca(J, (D) => P.has(D) || R.has(D));
      R.add(z), K.set(J, z);
    }
    const te = (J) => K.get(J) ?? J;
    for (const J of A) {
      J.options.id = te(J.options.id);
      for (const z of J.relationships.associations)
        z.parentId = te(z.parentId), z.childId = te(z.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: A };
}
function du(e, t, n = {}) {
  return e.behaviour ? Fe().note(e, t, n) : null;
}
function Ud(e, t) {
  const n = de(e), r = Hn(t?.scope);
  if (t?.native) return Gd(n, t);
  const { width: o, row: i, height: d, top: u } = De, f = [];
  function y(I, C, _, L, l, b) {
    f.push({ options: {
      id: I,
      text: C,
      name: C,
      xPos: _,
      yPos: L,
      width: o,
      height: l,
      shapeHint: "rectangle",
      backgroundColor: b,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: k } = aa(n), x = 152, S = x + 12, E = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, C) => {
    const _ = k[C].x, L = k[C].y + (E ? (I.station?.row ?? 0) * S : 0), l = I.station?.image, b = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Dt(n, I.id) + " / " + I.capacity + " points" : Dt(n, I.id) + " points") : I.label;
    y(an(I.id), b, _, L, u - 12, at[C % at.length]), l && f.push({ options: {
      id: Co(I.id),
      name: l.alt,
      text: "",
      xPos: _,
      yPos: L + u,
      width: o,
      height: x,
      shapeHint: "rectangle",
      image: l.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === I.id).forEach((A, O) => y(yt(A.id), na(n, A), _, L + u + (l ? S : 0) + O * i, d, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const C = f.find((_) => _.options.id === an(I.id));
    C.relationships.associations = I.station.next.map((_) => ({ id: I.id + "-to-" + _, parentId: C.options.id, childId: an(_), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), C.options.text = I.label + `
` + I.station.outcome, C.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(f.map((C) => [C.options.id, C]));
    for (const C of n.cards)
      for (const _ of C.dependsOn ?? []) {
        const L = yt(_), l = yt(C.id);
        I.get(L).relationships.associations.push({
          id: `dependency-${_.length}-${_}-${C.id}`,
          parentId: L,
          childId: l,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return da(f, r), { options: { name: n.title }, shareId: "", nodes: f };
}
function Kd(e, t = {}, n) {
  const r = de(e), o = t.narrow ? void 0 : t.width;
  if (me(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: f } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: f };
  }
  const { width: i, height: d } = lt(r, {});
  return { width: Math.max(Xr * De.pitch, i), height: d };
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
}, Fr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], oi = [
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
    cards: Fr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Fr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function fu() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...oi.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function Gt(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...oi.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => Fr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function Jd(e, t, n) {
  const r = Gt(e), o = e.cards.find((d) => d.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const d = e.cards.find((u) => u.laneId === n);
    if (d) {
      if (!Lo(e, d).some((u) => u.id === "interviews")) return null;
      i = _r(e, d.id, "interviews");
    }
  }
  return Lo(i, o).some((d) => d.id === n) ? _r(i, t, n) : null;
}
function Qd(e, t) {
  if (Gt(e) !== "experiment-budget") return null;
  const n = oi.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  Xl as CHROME_CHIPS_MAX_SCALE,
  jn as CHROME_MAX_SCALE,
  Hi as DEFAULT_CARD_LOOK,
  qt as DEFAULT_NOTE_STYLE,
  Zl as DRAFT_TAG,
  Ll as H,
  Et as L,
  Hd as LESSON_CAPTION_LINES,
  Nc as PLAIN_CARD_FILL,
  xs as WORKSHOP_BOARD_KINDS,
  po as WorkshopReferenceError,
  Oc as a,
  ws as addWorkshopBranch,
  Wd as addWorkshopCard,
  _d as addWorkshopLane,
  ic as appearanceChips,
  rc as appearanceEditsBetween,
  Ka as appearanceKeys,
  Ya as appearanceLook,
  ln as appearancePalette,
  ko as appearanceQuadrants,
  bc as applyPlacements,
  et as applyWorkshopEdits,
  Jc as attachWorkshop,
  Lo as availableLanes,
  vl as axisAnswerCards,
  Qc as axisFraction,
  Cc as b,
  du as behaviourNote,
  Ct as blend,
  Vi as boardBadgeShapes,
  Mr as boardChromeBox,
  Vl as boardChromeLabel,
  Rs as boardChromeLayout,
  Xi as boardChromeShapes,
  Kc as boardChromeStyles,
  Yr as boardLegend,
  Dr as boardPalette,
  ud as businessBoardKinds,
  me as businessKind,
  Ft as c,
  _l as canHangPanel,
  Os as cardEdge,
  oi as channels,
  hl as checkWorkshopReplacement,
  Ie as chromeInk,
  Lr as chromeScaleAt,
  wo as chromeTagScaleAt,
  bo as contrast,
  el as countWord,
  Dl as createBoardLayer,
  fu as createBudgetWorkshop,
  uu as createInterviewWorkshop,
  iu as createLaneWorkshop,
  su as createWorkshopMap,
  Tt as d,
  Vc as decodeWorkshopFragment,
  Bc as describeFocusDarkroom,
  fc as describeWorkshopEdits,
  Rc as e,
  Xc as encodeWorkshopFragment,
  sr as f,
  vs as freeOfPaths,
  xc as g,
  Ic as gradeQuiz,
  Tc as gradeResponse,
  fe as h,
  tc as handoffSummary,
  zc as hangGalleryPanel,
  pc as i,
  cu as industrialWorkshop,
  qc as initialFocusDarkroom,
  Fr as interviews,
  rl as isPipeline,
  il as isRuleEdit,
  mc as j,
  kr as k,
  Tl as l,
  at as laneColors,
  hc as laterQuestionTypes,
  nn as layerInk,
  ol as learnModelLoaded,
  Wl as learnRuleLimits,
  Ni as lessonLook,
  Bt as listed,
  ro as listeningRoom,
  oc as listeningRoomCaption,
  mr as luminance,
  tn as m,
  Sc as markQuizResults,
  zn as maxCardWeight,
  Ks as maxWorkshopCards,
  cn as maxWorkshopLines,
  Ne as mix,
  _c as moonGallery,
  _r as moveWorkshopCard,
  uc as n,
  cc as named,
  Dn as nextWorkshopId,
  au as nightTransfer,
  jc as normalizeFocusDarkroom,
  nc as normalizeListeningRoom,
  Wc as normalizeMoonGallery,
  Xd as normalizeOfflineHandoff,
  br as o,
  Zd as offlineHandoff,
  ji as pipelineLimits,
  Jd as planStartupMove,
  tl as pointing,
  Es as printFields,
  yl as quizAnswerRule,
  Ot as quizLimits,
  dn as quizMarkLook,
  pl as quizQuestionTypes,
  wc as quizResponseTags,
  Ac as quizScoreText,
  vc as quizStageBoard,
  Pl as r,
  gc as readAnswerQuestions,
  Ua as readAppearance,
  cd as readCallout,
  kl as readPlacements,
  gl as readQuiz,
  kc as readQuizKey,
  yc as readQuizKeyEntry,
  Mc as readResponse,
  Lc as readResponseKeyEntry,
  Dc as readRevealBody,
  Ss as readTally,
  $c as readTallyShow,
  Hc as readWriteBody,
  vo as readableOn,
  Yc as registerRuleControls,
  dc as registerRulebook,
  ac as registerWorkshopRules,
  Dt as releaseLoad,
  sc as releasePlan,
  on as renderLayerShapes,
  ec as resolveHandoff,
  yd as resolveWorkshopSignals,
  ml as responseQuestionTypes,
  Fc as revealAfters,
  Ui as revealRule,
  Gc as revealRuleSentence,
  Vd as reviewHandoff,
  gt as roundedBox,
  Fe as rulebook,
  Xa as rulebookLoaded,
  N as said,
  Gt as startupExperienceKind,
  Cs as tallyAnswered,
  Ec as tallyAses,
  Sl as tallyCaption,
  Al as tallyCounts,
  Il as tallyRule,
  Pc as tallyRuleSentence,
  xl as tallyShows,
  bl as unmarkedLabel,
  Hr as unquoted,
  de as validateWorkshop,
  Di as w,
  Ja as withAppearance,
  Io as workshopBoardKind,
  Hn as workshopBoardScope,
  Qd as workshopBudgetResult,
  $t as workshopCandidate,
  hs as workshopCardAsNote,
  go as workshopCardAsNoteRefusal,
  $o as workshopCardLabelOf,
  $d as workshopCardLines,
  Gs as workshopCardLookOf,
  jr as workshopCardNoteText,
  fs as workshopCardNoteWords,
  na as workshopCardText,
  Ts as workshopCardWeight,
  cs as workshopDestinations,
  yr as workshopEditKinds,
  wr as workshopFinder,
  Yd as workshopFreeSpot,
  Sd as workshopFreshOverride,
  ou as workshopHardLimit,
  eu as workshopHasMarks,
  ds as workshopKeepsLink,
  Rr as workshopKeepsPicture,
  ia as workshopLaneCaption,
  Rd as workshopLaneFull,
  ha as workshopLaneHeader,
  kt as workshopLaneHeld,
  nu as workshopLaneOverridden,
  lt as workshopLanePlaces,
  Lt as workshopLaneSpoken,
  xr as workshopLaneWeight,
  De as workshopLayout,
  Nl as workshopLean,
  Rn as workshopLineRefusal,
  pr as workshopLinesOf,
  Pd as workshopLinesSentence,
  Ht as workshopNewCardName,
  ra as workshopNewLine,
  ae as workshopNodeIds,
  Nn as workshopNoteCandidate,
  Fs as workshopNoteIdOf,
  jt as workshopNoteRefusal,
  Bn as workshopOverrideCandidate,
  Wr as workshopOverrideLine,
  Cd as workshopOverrideMark,
  tu as workshopOverrideUndone,
  aa as workshopPositions,
  Zr as workshopPresentationLanes,
  Zc as workshopPresentationScenes,
  ll as workshopReferences,
  wt as workshopRefusal,
  en as workshopRenamedLines,
  Kd as workshopReserve,
  qi as workshopRuleSchema,
  Ze as workshopRules,
  lc as workshopRulesLoaded,
  lu as workshopScopedId,
  Id as workshopShedMark,
  ru as workshopStampOverrides,
  ca as workshopStandInId,
  Ld as workshopTakesLines,
  hr as workshopTakesNotes,
  Ud as workshopToSlate,
  Rl as workshopWeightOf,
  yo as workshopWithLine,
  Nd as workshopWithoutCardLines,
  ps as workshopWithoutLine,
  Uc as writeRuleSentence,
  lo as writeRules,
  Ki as writtenText
};
