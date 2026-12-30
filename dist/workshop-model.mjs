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
const io = {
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
}, ko = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, Ua = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function Ka(e, t) {
if (e == null) return;
if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
const n = e, r = {};
for (const [o, i] of Object.entries(Ua))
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
if (typeof d != "string" || !dn[d]) throw new Error("Use a color such as " + Object.keys(dn).slice(0, 4).join(", ") + ".");
o[i] = d;
}
Object.keys(o).length && (r.colors = o);
}
return Object.keys(r).length ? r : void 0;
}
function Ya(e) {
return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(ko) : []];
}
const zn = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function Ot(e, t) {
if (!zn(e)) return e;
const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
return "#" + o(1) + o(3) + o(5);
}
function $e(e, t, n) {
if (!zn(e) || !zn(t)) return e;
const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
return "#" + r(1) + r(3) + r(5);
}
function gr(e) {
if (!zn(e)) return 1;
const t = (n) => {
const r = parseInt(e.slice(n, n + 2), 16) / 255;
return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
};
return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function bo(e, t) {
const [n, r] = [gr(e), gr(t)].sort((o, i) => i - o);
return (n + 0.05) / (r + 0.05);
}
function vo(e, ...t) {
return t.reduce((n, r) => bo(r, e) > bo(n, e) ? r : n, t[0]);
}
function Ur(e) {
const t = gr(e.paper) < 0.18, n = t ? $e(e.paper, e.ink, 0.06) : $e(e.paper, e.accent, 0.05), r = t ? $e(e.paper, e.ink, 0.15) : $e(e.paper, e.accent, 0.15), o = t ? $e(e.ink, "#ffffff", 0.35) : $e(e.paper, "#ffffff", 0.75), i = (d) => {
const u = vo(d, e.ink, e.paper);
return bo(u, d) >= 4.5 ? u : vo(d, "#111111", "#ffffff");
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
function Ja(e, t, n) {
const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
if (!r) return n;
const o = e, [, i, d] = r, u = { ...n };
if (o.palette) {
const k = Ur(o.palette);
return i === "column" ? Object.assign(u, { fill: k.column, line: k.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(u, { fill: k.header, ink: k.headerInk, line: k.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(u, { fill: k.counter, ink: k.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(u, { ink: k.title }) : i === "card" && Object.assign(u, { fill: k.card, ink: k.cardInk, line: k.cardLine }), i === "lane" && o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3))), i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
const f = o.colors?.[d] && dn[o.colors[d]];
return i === "column" ? (f ? (u.fill = Ot(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = Ot(f, -0.25)) : o.fill && (u.fill = Ot(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = Ot(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = Ot(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (u.fill = f), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = Ot(u.fill, -0.12), u.lineWidth = 2, u.line = Ot(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = Ot(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
function Ri(e, t, n, r = "") {
const o = e?.palette, i = o && /^(lane|caption)-(.+)$/.exec(t);
if (!i) return n;
const d = Ur(o), [, u, f] = i, k = (I, ...S) => {
const N = vo(I, ...S);
return bo(N, I) >= 4.5 ? N : vo(I, "#111111", "#ffffff");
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
const v = k(d.column, o.accent, o.ink);
return { ...n, fill: "transparent", line: v, lineWidth: 1.5, ink: v, weight: "bold" };
}
const _i = {
borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
headerSize: { large: "bigger headers", normal: "standard-size headers" },
fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
lines: { true: "grid lines", false: "no grid lines" },
density: { compact: "compact cards", normal: "roomy cards" }
};
function Qa(e, t, n) {
const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
const i = [];
for (const S of Object.keys(_i)) {
const N = o[S];
N !== void 0 && (i.push(_i[S][String(N)]), N === "normal" || N === !1 ? delete r[S] : r[S] = N);
}
const d = r.colors;
t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
const u = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, k = JSON.stringify(f ?? {}) !== u, v = { ...e, appearance: f };
f || delete v.appearance;
const I = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
return { board: v, changed: k, said: k ? "The board now has " + I + "." : "The board already has " + I + "." };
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
const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, u, f, k, v) => ({ id: "look:" + d, label: u, on: f, said: k + ". " + u + " now.", edit: { kind: "set_appearance", ...v } }), i = Object.keys(dn);
return {
rail: [
o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
],
swatches: t.flatMap((d) => {
const u = e.lanes.find((v) => v.id === d)?.label ?? ko[d], f = n.colors?.[d], k = i[i.indexOf(f) + 1];
return u && (e.nest?.layout !== "matrix" || ko[d]) ? [{
key: d,
now: f ?? null,
swatch: f ? dn[f] : "#ffffff",
sentence: u + ": " + (f ?? "own color"),
said: u + " in " + (k ?? "its own color") + ". Now " + (f ?? "its own color") + ".",
edit: { kind: "set_appearance", lane: { id: d }, color: k ?? "none" }
}] : [];
})
};
}
function Gt(e, t) {
return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function Za(e) {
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
if (Gt(e, d.id) > (d.capacity ?? 1 / 0)) throw new Error(`Release "${d.label}" exceeds its point budget.`);
}
}
function Hn(e, t, n) {
if (n === t.laneId) return e;
const r = new Map(e.lanes.map((I, S) => [I.id, S])), o = r.get(n);
if (o === void 0) return null;
const i = o < r.get(t.laneId), d = /* @__PURE__ */ new Set([t.id]), u = [t];
for (; u.length; ) {
const I = u.pop();
for (const S of e.cards) {
if (d.has(S.id)) continue;
const N = r.get(S.laneId);
(i ? N > o && I.dependsOn?.includes(S.id) : N < o && S.dependsOn?.includes(I.id)) && (d.add(S.id), u.push(S));
}
}
if (e.cards.filter((I) => d.has(I.id)).some((I) => I.allowedLaneIds && !I.allowedLaneIds.includes(n))) return null;
const k = { ...e, cards: e.cards.map((I) => d.has(I.id) ? { ...I, laneId: n } : I) }, v = e.lanes[o].capacity;
return v !== void 0 && Gt(k, n) > v ? null : k;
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
}, or = Symbol.for("slateboxjs.workshops.registry@4"), ys = globalThis[or] ?? (globalThis[or] = { rules: /* @__PURE__ */ new Map(), rulebook: null, shapes: /* @__PURE__ */ new Map() });
ys.shapes;
const jn = ys, To = jn.rules, Xa = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function lc(e) {
To.set(e.kind, e);
}
function dc(e) {
return typeof e == "string" && To.has(e);
}
function Ut(e, t) {
const n = e.kind && e.kind !== "release-plan" ? To.get(e.kind) : void 0;
return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Ke(e) {
const t = To.get(e);
if (!t) throw new Error(`The ${Xa[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
return t;
}
function cc(e) {
jn.rulebook = e;
}
function Va() {
return jn.rulebook !== null;
}
function Fe() {
if (!jn.rulebook) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
return jn.rulebook;
}
const R = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Dt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], Wi = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Kr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Yr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), uc = (e) => Kr(Yr(e)), el = [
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
], tl = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : el.indexOf(e.toLowerCase()), nl = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function ks(e, t) {
const n = /* @__PURE__ */ new Set(), r = (o) => {
const i = Kr(o);
i && n.add(i);
};
r(e), r(Yr(e));
for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
return [...n];
}
const rr = "[^\\p{L}\\p{N}]", zi = [
(e, t) => e === t,
(e, t) => e.startsWith(t + " · "),
(e, t) => t.length > 1 && new RegExp("^" + Wi(t) + "(?:$|" + rr + ")", "u").test(e),
(e, t) => t.length > 2 && new RegExp("(?:^|" + rr + ")" + Wi(t) + "(?:$|" + rr + ")", "u").test(e)
], ji = ["first", "second", "third", "fourth", "fifth"];
function ol(e, t, n) {
const r = new RegExp("^(?:the\\s+)?(?:(" + ji.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Kr(Yr(t)));
if (!r) return null;
const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? ji.indexOf(o) : tl(o) - 1;
return e[i] ?? null;
}
function ir(e, t, n, r, o) {
const i = ks(t, n);
if (i.some((u) => nl.test(u))) {
const u = r && e.find((f) => f.id === r);
return u ? { item: u, rank: 0 } : { pointing: !0 };
}
for (const u of i) {
if (!u.startsWith("@")) continue;
const f = e.find((k) => k.id === u.slice(1));
if (f) return { item: f, rank: 0 };
}
for (const [u, f] of zi.entries())
for (const k of i) {
const v = e.filter((I) => f(I.label.toLowerCase(), k.toLowerCase()));
if (v.length === 1) return { item: v[0], rank: u };
if (v.length > 1) return { several: v };
}
const d = o ? ol(e, t, n) : null;
return d ? { item: d, rank: zi.length } : {};
}
class po extends Error {
constructor(t, n, r = []) {
super(t), this.reason = n, this.candidates = r;
}
}
function yr(e, t, n, r, o = !1) {
return { find: (f) => {
const k = ir(e, f, t, r, o);
if (k.item) return k.item;
const v = ks(f, t), I = v[v.length - 1];
if (k.pointing) throw new po("Select a " + n + " on the canvas first, or use its name.", "no-selection");
if (k.several) {
const N = [...new Set(k.several.map((x) => x.label))];
throw new po(N.length === 1 ? k.several.length + " " + n + "s are called " + R(N[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + R(I) + ": " + Dt(N.slice(0, 6).map(R)) + ". Use the whole name.", "ambiguous", k.several.map((x) => x.id));
}
const S = e.map((N) => N.label);
throw new po("There is no " + n + " called " + R(I) + " here." + (S.length && S.length <= 6 ? " The " + n + "s are " + Dt(S.map(R)) + "." : S.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((N) => N.id));
}, attempt: (f) => ir(e, f, t, r, o).item ?? null, rank: (f) => ir(e, f, t, r, o).rank ?? 1 / 0 };
}
let xo = null;
function fc(e) {
xo = e;
}
const rl = () => xo !== null;
function ee() {
if (!xo) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
return xo;
}
const qi = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function il(e) {
return !!(e.quiz && e.lanes.some((t) => t.station));
}
function bs(e, t) {
return !!t.free || il(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const vs = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], st = [...vs], tn = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], xs = vs.slice(5);
function Io(e) {
if (e.lanes[0]?.station) return "map";
const t = ke(e);
return t || (e.kind === "release-plan" ? "release-plan" : Kt(e) ?? "lanes");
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
}, kr = {
"launch-plan": Y.launchLanes,
pipeline: Y.pipelineLanes,
budget: Y.budgetLanes,
"hiring-plan": Y.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
nest: "This board keeps its two areas. You can rename them.",
grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, Le = (e, t) => Object.fromEntries(st.filter((n) => !e.includes(n)).map((n) => [n, t])), Te = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), me = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), Ce = (e) => ({ type: "ref", of: "card", about: e }), sr = (e) => ({ map: e }), wt = Le(["map"], Y.notMap), it = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), br = [
{
kind: "rename_workshop",
summary: "Rename the workshop or map. The slate takes the same name.",
intent: !0,
fields: { title: Te(120, "The new name, 1 to 120 characters of plain text.") },
boards: st,
refusals: {}
},
{
kind: "rename_lane",
summary: "Rename a lane, or a step on a map.",
intent: !0,
fields: { lane: me("The lane or step."), label: Te(80, "The new name, 1 to 80 characters of plain text.") },
boards: st,
refusals: {}
},
{
kind: "rename_card",
summary: "Rename a card, a feature or a token.",
intent: !0,
fields: { card: Ce("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
boards: st,
refusals: {}
},
{
kind: "add_lane",
summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
intent: !1,
fields: { label: Te(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
boards: ["lanes"],
refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, map: Y.mapAddLane, ...kr }
},
{
kind: "remove_lane",
summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
intent: !1,
fields: { lane: me("The lane or step.") },
boards: ["lanes", "map", "grid"],
refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, ...kr }
},
{
kind: "add_card",
summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
intent: !1,
fields: {
lane: me("The lane or step it starts in."),
label: Te(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
duration: it("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
lag: it("Launch plan: days it waits.", 120, 0, !0),
waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
amount: it("Pipeline or budget: the amount.", 1e9, 0, !0),
free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
},
boards: ["lanes", "experiment-budget", "map", ...xs],
refusals: { "release-plan": Y.releaseCards, "customer-interviews": Y.keepsCards }
},
{
kind: "remove_card",
summary: "Remove a card or token, with the dependencies and outcomes that named it.",
intent: !1,
fields: { card: Ce("The card or token.") },
boards: st,
refusals: {}
},
{
kind: "move_card",
summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
intent: !0,
fields: {
card: Ce("The card or token."),
lane: me("Where it goes."),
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
fields: { card: Ce("The token.") },
boards: ["map"],
refusals: wt
},
{
kind: "set_lane_capacity",
summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
intent: !1,
fields: { lane: me("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
boards: st.filter((e) => e !== "launch-plan" && e !== "budget"),
refusals: { "launch-plan": Y.launchLanes, budget: Y.budgetLanes }
},
{
kind: "set_card_lanes",
summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
intent: !1,
fields: { card: Ce("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
boards: tn,
refusals: { ...sr(Y.mapCardLanes), ...Le([...tn, "map"], Y.businessCards) }
},
{
kind: "set_card_points",
summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
intent: !1,
fields: { card: Ce("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
boards: ["release-plan", "lanes"],
refusals: { ...Le(["release-plan", "lanes"], Y.notPoints), map: Y.mapPoints }
},
{
kind: "set_weighing",
summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
intent: !1,
fields: {
for: me("The column that counts for (Pros).", !0),
against: me("The column that counts against (Cons).", !0),
off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
},
boards: ["lanes"],
refusals: Le(["lanes"], Y.notWeighing)
},
{
kind: "set_card_dependencies",
summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
intent: !1,
fields: {
card: Ce("The feature."),
dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
},
boards: ["release-plan"],
refusals: { ...Le(["release-plan"], Y.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
},
{
kind: "set_outcome",
summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
intent: !1,
fields: {
card: Ce("The card."),
lane: me("The lane."),
whenPresent: Te(160, "What it says when the card is there."),
whenAbsent: Te(160, "What it says otherwise."),
label: Te(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
},
boards: tn,
refusals: { ...sr(Y.mapOutcome), ...Le([...tn, "map"], Y.businessCards) }
},
{
kind: "remove_outcome",
summary: "Remove one outcome from a card, or all of them.",
intent: !1,
fields: { card: Ce("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
boards: tn,
refusals: { ...sr(Y.mapOutcome), ...Le([...tn, "map"], Y.businessCards) }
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
fields: { lane: me("The lane or step."), before: me("Present it just before this one.", !0), after: me("Present it just after this one.", !0) },
boards: st,
refusals: {}
},
{
kind: "add_station",
summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
intent: !1,
fields: { from: me("The step it follows."), label: Te(80, "The new step’s name."), outcome: Te(160, "What it says when a token arrives. Left out, its name.", !0) },
boards: ["map"],
refusals: wt
},
{
kind: "insert_station",
summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
intent: !1,
fields: {
before: me("The step it goes in front of."),
from: me("Only the path from this step is taken over.", !0),
label: Te(80, "The new step’s name."),
outcome: Te(160, "What it says when a token arrives. Left out, its name.", !0)
},
boards: ["map"],
refusals: wt
},
{
kind: "connect_stations",
summary: "Open a path from one step to another.",
intent: !1,
fields: { from: me("Where the path starts."), to: me("Where it leads.") },
boards: ["map"],
refusals: wt
},
{
kind: "disconnect_stations",
summary: "Remove the path between two steps.",
intent: !1,
fields: { from: me("Where the path starts."), to: me("Where it leads.") },
boards: ["map"],
refusals: wt
},
{
kind: "set_station_outcome",
summary: "Set what a step says when a token arrives.",
intent: !1,
fields: { station: me("The step."), outcome: Te(160, "What it says.") },
boards: ["map"],
refusals: wt
},
{
kind: "set_station_position",
summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
intent: !1,
fields: { station: me("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
boards: ["map"],
refusals: wt
},
{
kind: "set_station_image",
summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
intent: !1,
fields: { station: me("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
boards: ["map"],
refusals: wt
},
{
kind: "set_station_image_alt",
summary: "Change the description of a step’s picture.",
intent: !1,
fields: { station: me("The step."), alt: Te(240, "What the picture shows.") },
boards: ["map"],
refusals: wt
},
{
kind: "connect_cards",
summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
intent: !1,
fields: { card: Ce("The card the line starts at."), to: Ce("The card it points to."), label: Te(200, "Words on the line.", !0) },
boards: ["lanes"],
refusals: so()
},
{
kind: "disconnect_cards",
summary: "Take away the lines between two cards.",
intent: !1,
fields: { card: Ce("One card."), to: Ce("The other card.") },
boards: ["lanes"],
refusals: so()
},
{
kind: "connect_note",
summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
intent: !1,
fields: {
card: Ce("The card."),
note: Te(64, "The id of an ordinary note on the slate."),
direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
label: Te(200, "Words on the line.", !0)
},
boards: ["lanes"],
refusals: so()
},
{
kind: "disconnect_note",
summary: "Take away the lines between a card and an ordinary note of the slate.",
intent: !1,
fields: { card: Ce("The card."), note: Te(64, "The id of the note.") },
boards: ["lanes"],
refusals: so()
},
{
kind: "set_task",
summary: "Set a task's days, or the days it waits. Every task ends by launch.",
intent: !1,
fields: {
card: Ce("The task."),
duration: it("Its days, 1 to 60.", 60, 1, !0),
lag: it("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
},
boards: ["launch-plan"],
refusals: Le(["launch-plan"], Y.notTasks)
},
{
kind: "link_tasks",
summary: "Make a task wait on another.",
intent: !1,
fields: { card: Ce("The task that waits."), waitsOn: Ce("The task it waits on.") },
boards: ["launch-plan"],
refusals: Le(["launch-plan"], Y.notTasks)
},
{
kind: "unlink_tasks",
summary: "Stop a task waiting on another.",
intent: !1,
fields: { card: Ce("The task that waits."), waitsOn: Ce("The task it waits on.") },
boards: ["launch-plan"],
refusals: Le(["launch-plan"], Y.notTasks)
},
{
kind: "set_launch_day",
summary: "Set launch day. Every task ends by it.",
intent: !1,
fields: { day: it("Launch day.", 120, 5) },
boards: ["launch-plan"],
refusals: Le(["launch-plan"], Y.notTasks)
},
{
kind: "set_amount",
summary: "Set a deal's amount or a line item's cost.",
intent: !1,
fields: { card: Ce("The deal or line item."), amount: it("Whole currency units.") },
boards: ["pipeline", "budget"],
refusals: Le(["pipeline", "budget"], Y.notAmounts)
},
{
kind: "set_target",
summary: "Set a pipeline's forecast target.",
intent: !1,
fields: { amount: it("Whole currency units.", 1e9, 1) },
boards: ["pipeline"],
refusals: Le(["pipeline"], Y.notTarget)
},
{
kind: "shift_budget",
summary: "Move money between teams. The total stays.",
intent: !1,
fields: { from: me("The team giving."), to: me("The team receiving."), amount: it("Whole currency units.", 1e9, 1) },
boards: ["budget"],
refusals: Le(["budget"], Y.notBudget)
},
{
kind: "set_budget_total",
summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
intent: !1,
fields: { amount: it("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
boards: ["budget"],
refusals: Le(["budget"], Y.notBudget)
},
{
kind: "add_rule",
summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
intent: !1,
fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
boards: ["lanes", "pipeline"],
refusals: Le(["lanes", "pipeline"], Y.noRules)
},
{
kind: "set_rule",
summary: "Change a rule: on, severity, max (a limit), to (a path), show (a tally), notes (a reveal), or maxChars and private (a write rule).",
intent: !1,
fields: {
rule: Te(64, "The rule id."),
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
refusals: Le(["lanes", "pipeline"], Y.noRules)
},
{ kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Te(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: Le(["lanes", "pipeline"], Y.noRules) },
{
kind: "set_quiz",
summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
intent: !1,
fields: {
mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
tray: me("The column answer chips start in.", !0),
questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 5 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
},
boards: ["lanes"],
refusals: Le(["lanes"], "Only a board of plain columns can be a knowledge check.")
},
{
kind: "set_appearance",
summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
intent: !0,
fields: {
emphasis: qt(["subtle", "normal", "strong"], "Borders, headers and fills together."),
borders: qt(["subtle", "normal", "strong"], "The columns’ outlines."),
headers: qt(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
headerSize: qt(["normal", "large"], "Header text size."),
fill: qt(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
density: qt(["normal", "compact"], "Card size."),
lane: me("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
color: qt([...Object.keys(dn), "none"], "With lane: its color, or none for its own.")
},
boards: st,
refusals: {}
}
];
function qt(e, t) {
return { type: "choice", values: e, optional: !0, about: t };
}
function so() {
return { ...Le(["lanes"], Y.businessLines), "release-plan": Y.lines, "customer-interviews": Y.lines, "experiment-budget": Y.lines, map: Y.lines };
}
const sl = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", Bi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
show: { enum: ["after-answer", "always", "host"] },
after: { const: "answer" },
notes: { type: "array", minItems: 1, maxItems: 8, items: { type: "string", maxLength: 128 } },
card: { anyOf: [{ type: "string", minLength: 1, maxLength: 200 }, { type: "object", additionalProperties: !1, required: ["id"], properties: { id: { type: "string", minLength: 1, maxLength: 64 } } }] },
maxChars: { type: "integer", minimum: 20, maximum: 2e3 },
private: { type: "boolean" },
questions: { type: "array", minItems: 1, maxItems: 12, items: {
type: "object",
required: ["qid", "type", "keyRef"],
additionalProperties: !1,
properties: { qid: { type: "string", maxLength: 64 }, type: { enum: ["single", "multi", "truefalse", "order", "match", "sort"] }, keyRef: { type: "string", maxLength: 64 }, explain: { type: "string", maxLength: 300 } }
} }
} }, al = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function ll(e, t) {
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
return { ...r({ type: "integer", minimum: e.min, maximum: al(e.max, t) }, e.nullable), description: e.about };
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
kind: { enum: Bi.kinds },
severity: { enum: ["refuse", "warn"] },
where: n,
max: { type: "integer", minimum: 1, maximum: 24 },
from: n,
to: { type: "array", items: n, minItems: 1, maxItems: 4 },
noSkip: { const: !0 },
into: n,
needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
lane: n,
...Bi.keys
}, description: e.about };
}
}
const Is = (e) => "optional" in e && e.optional === !0;
function hc(e) {
const t = e ? Io(fe(e)) : void 0;
return br.map((n) => {
const r = Object.entries(n.fields), o = {
type: "object",
additionalProperties: !1,
description: n.summary,
required: ["kind", ...r.filter(([, d]) => !Is(d)).map(([d]) => d)],
properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, u]) => [d, ll(u, t)])) }
}, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
if (t) {
const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? Y.notPoints : n.refusals[t]);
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
function dl(e, t) {
const n = !!e.lanes[0]?.station, r = yr(e.lanes, n ? ao.step : ao.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = yr(e.cards, n ? ao.token : ao.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
if (!n) return { lanes: r, cards: o };
const i = e.cards.filter((u) => !u.free), d = (u) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(u.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(u.trim()) ? e.cards[0] : null;
return { lanes: r, cards: {
find: (u) => d(u) ?? o.find(u),
attempt: (u) => d(u) ?? o.attempt(u),
rank: (u) => d(u) ? 0 : o.rank(u)
} };
}
class U {
constructor(t, n, r = null, o, i, d) {
this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = d;
}
}
function Ao(e, t) {
return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function Fi(e) {
delete e.weigh;
for (const t of e.cards) delete t.points;
}
function ne(e, t, n = null, r) {
try {
return fe(e);
} catch (o) {
throw new U(Ao(o instanceof Error ? o.message : String(o), t), "refused", n, r);
}
}
function cl(e, t) {
for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
for (const [r, o] of Object.entries(t.fields)) {
const i = e[r];
if (i === void 0) {
if (Is(o)) continue;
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
function ul(e, t, n, r, o) {
const i = structuredClone(e), d = n === "map", u = n === "release-plan", f = dl(i, r), k = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
function v(l, y, A, O, E = null) {
if (typeof A == "object") {
const H = l.find((le) => le.id === A.id);
if (!H) throw new U("That " + O + " is no longer on the workshop.", "gone", E);
return H;
}
const F = l.find((H) => H.id === A);
if (F) return F;
try {
return y.find(A);
} catch (H) {
if (!(H instanceof po)) throw H;
const le = H.reason === "ambiguous" ? "ambiguous_reference" : H.reason === "no-selection" ? "no_selection" : "unknown_reference";
throw new U(H.message, le, E, void 0, H.candidates.length ? H.candidates : void 0);
}
}
const I = (l, y = null) => v(i.lanes, f.lanes, l, "lane", y), S = (l, y = null) => v(i.cards, f.cards, l, "card", y), N = (l) => {
try {
return I(l);
} catch {
return null;
}
}, x = (l, y, A = {}, O = !0) => ({ board: l, said: y, changed: O, ...A }), C = (l) => bt(i, l), q = (l) => d ? "The presentation opens with " + R(l[0].label) + "." : "The presentation now runs " + l.map((y) => R(y.label)).join(", then ") + ".";
if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
return Fe().edit(i, t, o, {
lane: (l) => I(l),
card: (l) => S(l),
done: (l, y, A) => x(l, y, A),
refuse: (l, y = {}) => {
throw new U(l, y.code ?? "refused", y.laneId ?? null, y.cardId);
}
});
if (t.kind === "set_quiz") {
const { kind: l, tray: y, ...A } = t;
if (y === void 0 && !Object.keys(A).length) throw new U("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
const O = i.quiz;
if (!O && (y === void 0 || A.questions === void 0)) throw new U("A new knowledge check needs its tray and its questions.", "invalid_edit");
const E = { mode: A.mode ?? O?.mode ?? "practice", tray: y === void 0 ? O.tray : I(y).id, questions: A.questions ?? O.questions }, F = ne({ ...i, quiz: E }, n), H = F.quiz.questions.length, le = JSON.stringify(F.quiz) !== JSON.stringify(O ?? null);
return x(F, "The knowledge check has " + H + (H === 1 ? " question" : " questions") + ", " + (F.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, le);
}
if (t.kind === "set_appearance") {
const { kind: l, lane: y, ...A } = t;
if (!Object.keys(A).length) throw new U("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
if (A.color === void 0 != (y === void 0)) throw new U("A color is for one column: name the column and the color.", "invalid_edit");
let O;
if (y !== void 0) {
const F = typeof y == "string" ? y.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", H = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(ko).find(([V, Oe]) => (typeof y == "object" ? y.id : F) === V || F === V.slice(2) || F === Oe.toLowerCase()) : void 0, le = H ? null : I(y);
O = H ? { key: H[0], label: H[1] } : { key: le.id, label: le.label };
}
const E = Qa(i, A, O);
return x(E.board, E.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, E.changed);
}
if (xs.includes(n)) {
t.kind === "add_card" && Di(t, n, I(t.lane).id);
const l = {
card: (A) => S(A),
lane: (A) => I(A),
refuse: (A, O = {}) => {
throw new U(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
},
settle: (A, O = null, E) => ne(A, n, O, E),
done: (A, O, E) => x(A, O, E),
who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
}, y = Ke(n).edit(i, t, l);
if (y) return y;
}
switch (t.kind) {
case "rename_workshop": {
i.title = t.title;
const l = ne(i, n);
return x(l, "Renamed the " + (d ? "map" : "workshop") + " to " + R(l.title) + ".");
}
case "rename_lane": {
const l = I(t.lane), y = l.label;
l.label = t.label;
const A = ne(i, n, l.id);
return x(A, "Renamed " + R(y) + " to " + R(A.lanes.find((O) => O.id === l.id).label) + ".", { laneId: l.id });
}
case "rename_card": {
const l = S(t.card), y = l.label;
l.label = t.label;
const A = ne(i, n, l.laneId, l.id);
return x(A, "Renamed " + R(y) + " to " + R(A.cards.find((O) => O.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
}
case "add_lane": {
if (i.lanes.length >= 5) throw new U("A workshop can have up to five lanes. Remove one first.", "refused");
if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
throw new U("A lane can hold from 1 to 24 cards.", "refused");
let l;
try {
l = Wd(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
} catch (A) {
throw new U(Ao(A.message, n), "refused");
}
const y = l.lanes[l.lanes.length - 1];
return x(l, "Added the lane " + R(y.label) + ".", { laneId: y.id });
}
case "remove_lane": {
const l = I(t.lane), y = i.cards.filter((A) => A.laneId === l.id);
if (d) {
if (y.length) throw new U(R(y[0].label) + " is at " + R(l.label) + ". Move it to another step first.", "refused", l.id);
if (i.lanes.length <= 2) throw new U("A map needs at least two steps.", "refused", l.id);
} else {
if (y.length) throw new U(R(l.label) + " holds " + y.length + (y.length === 1 ? " card" : " cards") + ". Move or remove " + (y.length === 1 ? "it" : "them") + " first.", "refused", l.id);
if (i.lanes.length <= 2) throw new U("A workshop needs at least two columns.", "refused", l.id);
}
i.lanes = i.lanes.filter((A) => A !== l);
for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== l.id));
i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== l.id));
for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== l.id));
return lo(i, (A) => A.laneId === l.id), i.behaviour && (i.behaviour = Fe().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && Fi(i), x(ne(i, n), "Removed the " + k.lane + " " + R(l.label) + ".", { laneId: l.id });
}
case "add_card": {
const l = I(t.lane);
if (d) {
if (t.allowedLanes !== void 0) throw new U(Y.mapCardLanes, "not_on_this_board", l.id);
if (t.free) {
if (i.cards.length >= 24) throw new U("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
const V = Gn(i, "card");
i.cards.push({ id: V, label: $o(t.label?.trim() || Ut(i)), laneId: l.id, free: !0 });
const Oe = ne(i, n, l.id);
return x(Oe, "Added " + R(Oe.cards.find((_) => _.id === V).label) + " to " + R(l.label) + ".", { laneId: l.id, cardId: V });
}
let E = t.label;
if (E === void 0) {
let V = i.cards.length + 1;
for (; i.cards.some((Oe) => Oe.label === "Token " + V); ) V++;
E = "Token " + V;
}
const F = new Set([...i.lanes, ...i.cards].map((V) => V.id));
let H = 1;
for (; F.has("token-" + H); ) H++;
i.cards.push({ id: "token-" + H, label: E, laneId: l.id });
const le = ne(i, n, l.id);
return x(le, "Added " + R(le.cards[le.cards.length - 1].label) + " at " + R(l.label) + ".", { laneId: l.id, cardId: "token-" + H });
}
if (Di(t, n, l.id), i.cards.length >= 24) throw new U("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
if (l.capacity !== void 0 && C(l.id) >= l.capacity)
throw new U(R(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
const y = t.allowedLanes && [...new Set(t.allowedLanes.map((E) => I(E).id))];
let A;
try {
A = zd(i, l.id, { label: t.label?.trim() || Ut(i), ...y && { allowedLaneIds: y } });
} catch (E) {
throw new U(Ao(E.message, n), "refused", l.id);
}
const O = A.cards[A.cards.length - 1];
return x(A, "Added " + (O.label ? R(O.label) : "an empty card") + " to " + R(l.label) + ".", { laneId: l.id, cardId: O.id });
}
case "remove_card": {
const l = S(t.card);
if (d && !l.free && i.cards.filter((y) => !y.free).length === 1) throw new U("A map needs at least one token.", "refused", l.laneId, l.id);
if (u && i.cards.length === 1) throw new U("A release plan needs at least one feature.", "refused", l.laneId, l.id);
if (n === "launch-plan" && i.cards.length === 1) throw new U("A launch plan needs at least one task.", "refused", l.laneId, l.id);
if (i.behaviour?.rules.some((y) => y.kind === "write" && y.card === l.id))
throw new U(R(l.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", l.laneId, l.id);
i.cards = i.cards.filter((y) => y !== l);
for (const y of i.cards)
y.dependsOn?.includes(l.id) && (y.dependsOn = y.dependsOn.filter((A) => A !== l.id), y.dependsOn.length || delete y.dependsOn);
return lo(i, (y) => y.cardId === l.id), x(ne(Rd(i, l.id), n, l.laneId), "Removed the " + k.card + " " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
}
case "move_card": {
const l = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : N(t.lane), y = S(t.card, l?.id ?? null), A = I(t.lane, y.laneId);
return t.index !== void 0 && i.rank?.lane === A.id ? ee().rankMove(e, y, A, t.index, R, () => L(y, A, t.override === !0), x) : L(y, A, t.override === !0);
}
case "advance_card": {
const l = S(t.card), y = i.lanes.find((O) => O.id === l.laneId), A = y.station.next.map((O) => i.lanes.find((E) => E.id === O)).filter((O) => !!O);
if (!A.length) throw new U(R(l.label) + " is at " + R(y.label) + ", and no path leads on from there.", "refused", y.id, l.id);
if (A.length > 1)
throw new U("From " + R(y.label) + " the path goes to " + A.map((O) => R(O.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + A[0].label + "”.", "refused", y.id, l.id);
return L(l, A[0]);
}
case "set_lane_capacity": {
const l = I(t.lane), y = i.behaviour && Fe().setLimit(i, l.id, t.capacity, o);
if (typeof y == "string") throw new U(y, "refused", l.id);
if (y) return x(y, R(l.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: l.id });
const A = d ? "token" : u ? "point" : "card";
if (t.capacity === null)
return delete l.capacity, x(ne(i, n, l.id), d ? "Removed the limit at " + R(l.label) + "." : R(l.label) + " now holds any number of " + A + "s.", { laneId: l.id });
const O = u ? 576 : 24;
if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
throw new U((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", l.id);
const E = u ? i.cards.reduce((F, H) => F + (H.laneId === l.id ? H.points ?? 1 : 0), 0) : C(l.id);
if (E > t.capacity)
throw new U(R(l.label) + " already holds " + E + " " + A + (E === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", l.id);
return l.capacity = t.capacity, x(ne(i, n, l.id), R(l.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
}
case "set_card_lanes": {
const l = S(t.card);
if (t.lanes === null)
return delete l.allowedLaneIds, x(ne(i, n, l.laneId, l.id), R(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
const y = [...new Set(t.lanes.map((O) => I(O)))], A = i.lanes.find((O) => O.id === l.laneId);
if (!y.includes(A)) throw new U(R(l.label) + " is in " + R(A.label) + " now. Include " + R(A.label) + ", or move the card first.", "refused", A.id, l.id);
return l.allowedLaneIds = y.map((O) => O.id), x(ne(i, n, l.laneId, l.id), R(l.label) + " can now go only in " + Dt(y.map((O) => R(O.label))) + ".", { laneId: l.laneId, cardId: l.id });
}
case "set_weighing": {
if (t.off) {
if (t.for !== void 0 || t.against !== void 0) throw new U("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
return i.weigh ? (Fi(i), x(ne(i, n), "The board counts cards again: it no longer weighs one column against another.")) : x(i, "This board does not weigh its columns.", {}, !1);
}
if (t.for === void 0 || t.against === void 0) throw new U("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
const l = I(t.for), y = I(t.against);
if (l === y) throw new U("Weigh two different columns against each other.", "refused", l.id);
return i.weigh?.for === l.id && i.weigh.against === y.id ? x(i, R(l.label) + " is already weighed against " + R(y.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: y.id }, x(ne(i, n, l.id), "Weighing " + R(l.label) + " against " + R(y.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
}
case "set_card_points": {
const l = S(t.card);
if (n === "lanes") {
if (!i.weigh) throw new U(Y.notPoints, "not_on_this_board", l.laneId, l.id);
if (!Number.isInteger(t.points) || t.points < 1 || t.points > qn) throw new U("A card weighs from 1 to " + qn + ".", "refused", l.laneId, l.id);
const y = Ms(l) === t.points && l.points !== void 0;
return l.points = t.points, x(ne(i, n, l.laneId, l.id), R(l.label) + " now weighs " + t.points + ".", { laneId: l.laneId, cardId: l.id }, !y);
}
if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new U("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
return l.points = t.points, x(ne(i, n, l.laneId, l.id), R(l.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
}
case "set_card_dependencies": {
const l = S(t.card), y = [...new Set(t.dependsOn.map((O) => S(O)))], A = { laneId: l.laneId, cardId: l.id };
if (t.mode === "remove") {
const O = y.filter((E) => l.dependsOn?.includes(E.id));
if (!O.length) throw new U(R(l.label) + " does not depend on " + Dt(y.map((E) => R(E.label))) + ".", "refused", l.laneId, l.id);
return l.dependsOn = l.dependsOn.filter((E) => !O.some((F) => F.id === E)), l.dependsOn.length || delete l.dependsOn, x(ne(i, n, l.laneId, l.id), R(l.label) + " no longer depends on " + Dt(O.map((E) => R(E.label))) + ".", A);
}
if (!y.length) {
if (t.mode === "add") throw new U("Name the features " + R(l.label) + " depends on.", "refused", l.laneId, l.id);
return delete l.dependsOn, x(ne(i, n, l.laneId, l.id), R(l.label) + " no longer depends on anything.", A);
}
if (y.includes(l)) throw new U("A feature can’t depend on itself.", "refused", l.laneId, l.id);
return l.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? l.dependsOn ?? [] : [], ...y.map((O) => O.id)])], x(ne(i, n, l.laneId, l.id), R(l.label) + " now depends on " + Dt(y.map((O) => R(O.label))) + ".", A);
}
case "set_outcome": {
const l = S(t.card), y = I(t.lane), A = i.signals ?? (i.signals = []), O = t.label, E = O === void 0 ? A.filter((V) => V.cardId === l.id && V.laneId === y.id) : A.filter((V) => V.cardId === l.id && V.label.toLowerCase() === O.toLowerCase());
if (O !== void 0 && E.length > 1) throw new U("Two outcomes on this card have that name.", "refused", y.id, l.id);
if (!E.length && A.length >= 24) throw new U("A workshop can have up to 24 outcomes. Remove one first.", "refused", y.id, l.id);
let F = 1;
for (; A.some((V) => V.id === "signal-" + F); ) F++;
const le = { label: O ?? E[0]?.label ?? (l.label + " in " + y.label).slice(0, 80).trim(), cardId: l.id, laneId: y.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
return E.length ? Object.assign(E[0], le) : A.push({ id: "signal-" + F, ...le }), x(ne(i, n, y.id, l.id), "When " + R(l.label) + " is in " + R(y.label) + " the workshop says " + R(t.whenPresent) + ". Otherwise it says " + R(t.whenAbsent) + ".", { laneId: y.id, cardId: l.id });
}
case "remove_outcome": {
const l = S(t.card), y = (i.signals ?? []).filter((A) => A.cardId === l.id);
if (t.outcome === void 0) {
if (!y.length) throw new U(R(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
lo(i, (A) => A.cardId === l.id);
} else {
const A = v(y, yr(y, "outcomes?", "outcome"), t.outcome, "outcome", l.laneId);
lo(i, (O) => O.id === A.id);
}
return x(ne(i, n, l.laneId, l.id), "Removed the outcome from " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
}
case "set_presentation_order": {
const l = t.lanes.map((y) => I(y));
if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new U("Include each scene once in the presentation order.", "refused");
return i.presentationOrder = l.map((y) => y.id), x(ne(i, n), q(l));
}
case "present_lane": {
if (t.before !== void 0 && t.after !== void 0) throw new U("Say before or after, not both.", "invalid_edit");
const l = I(t.lane), y = t.before ?? t.after, A = y === void 0 ? void 0 : I(y);
if (A && A.id === l.id) throw new U("Choose two different scenes.", "refused", l.id);
const O = ei(i).filter((E) => E.id !== l.id);
return O.splice(A ? O.findIndex((E) => E.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = O.map((E) => E.id), x(ne(i, n, l.id), q(O), { laneId: l.id });
}
case "add_station": {
const l = I(t.from);
let y;
try {
y = ms(i, l.id, { label: t.label, outcome: t.outcome ?? t.label });
} catch (O) {
throw new U(O.message, "refused", l.id);
}
const A = y.lanes[y.lanes.length - 1];
return x(y, "Added a path from " + R(l.label) + " to " + R(A.label) + ".", { laneId: A.id });
}
case "insert_station": {
const l = I(t.before), y = t.from === void 0 ? void 0 : I(t.from), A = y ? [y] : i.lanes.filter((F) => F.station.next.includes(l.id));
if (y && !y.station.next.includes(l.id))
throw new U("There is no path from " + R(y.label) + " to " + R(l.label) + ". Try “Add " + t.label + " after " + y.label + "”.", "refused", y.id);
if (!A.length) throw new U("Nothing leads to " + R(l.label) + " yet. Try “Add " + t.label + " after " + l.label + "”.", "refused", l.id);
let O;
try {
O = ms(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
} catch (F) {
throw new U(F.message, "refused", l.id);
}
const E = O.lanes[O.lanes.length - 1];
for (const F of O.lanes)
A.some((H) => H.id === F.id) && (F.station.next = [...new Set(F.station.next.map((H) => H === l.id ? E.id : H))]);
return E.station.next = [l.id], x(ne(O, n, E.id), "Added " + R(E.label) + " before " + R(l.label) + ".", { laneId: E.id });
}
case "connect_stations": {
const l = I(t.from), y = I(t.to);
if (l.id === y.id) throw new U("Connect two different steps.", "refused", l.id);
return l.station.next.includes(y.id) ? x(i, R(l.label) + " already leads to " + R(y.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(y.id), x(ne(i, n, l.id), "Connected " + R(l.label) + " to " + R(y.label) + ".", { laneId: l.id }));
}
case "disconnect_stations": {
const l = I(t.from), y = I(t.to);
if (!l.station.next.includes(y.id)) throw new U("There is no path between " + R(l.label) + " and " + R(y.label) + ".", "refused", l.id);
return l.station.next = l.station.next.filter((A) => A !== y.id), x(ne(i, n, l.id), "Removed the path from " + R(l.label) + " to " + R(y.label) + ".", { laneId: l.id });
}
case "set_station_outcome": {
const l = I(t.station);
return l.station.outcome = t.outcome, x(ne(i, n, l.id), "Changed what happens at " + R(l.label) + ".", { laneId: l.id });
}
case "set_station_position": {
const l = I(t.station);
return Object.assign(l.station, { column: t.column, row: t.row }), x(ne(i, n, l.id), "Moved " + R(l.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: l.id });
}
case "set_station_image": {
const l = I(t.station);
return t.image === null ? (delete l.station.image, x(ne(i, n, l.id), "Removed the image at " + R(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: t.image.src, alt: t.image.alt }, x(ne(i, n, l.id), "Updated the image at " + R(l.label) + ".", { laneId: l.id }));
}
case "set_station_image_alt": {
const l = I(t.station);
if (!l.station.image) throw new U("Add a station image before changing its description.", "refused", l.id);
return l.station.image.alt = t.alt, x(ne(i, n, l.id), "Updated the image description at " + R(l.label) + ".", { laneId: l.id });
}
case "connect_cards":
case "connect_note": {
const l = S(t.card);
let y = l.id, A, O;
if (t.kind === "connect_cards") {
const V = S(t.to, l.laneId);
if (V.id === l.id) throw new U("A line joins two different cards.", "refused", l.laneId, l.id);
A = V.id, O = R(V.label);
} else {
const V = t.note.trim();
if (i.cards.some((Oe) => Oe.id === V) || i.lanes.some((Oe) => Oe.id === V))
throw new U("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
A = V, O = "the note " + V, t.direction === "from_note" && ([y, A] = [A, y]);
}
const E = ia(i, y, A, t.label ? { label: t.label } : {}), F = Wn(i, E);
if (F) throw new U(F, "refused", l.laneId, l.id);
const H = yo(i, E), le = y === l.id;
return x(
H,
le ? "Drew a line from " + R(l.label) + " to " + O + "." : "Drew a line from " + O + " to " + R(l.label) + ".",
{ laneId: l.laneId, cardId: l.id }
);
}
case "disconnect_cards":
case "disconnect_note": {
const l = S(t.card), y = t.kind === "disconnect_cards" ? S(t.to, l.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? R(i.cards.find((F) => F.id === y).label) : "the note " + y, O = (F) => F.parentId === l.id && F.childId === y || F.parentId === y && F.childId === l.id, E = i.lines ?? [];
return E.some(O) ? (i.lines = E.filter((F) => !O(F)), x(ne(i, n, l.laneId, l.id), "Took away the line between " + R(l.label) + " and " + A + ".", { laneId: l.laneId, cardId: l.id })) : x(e, R(l.label) + " and " + A + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
}
}
throw new U("This workshop does not take " + t.kind + ".", "not_on_this_board");
function L(l, y, A = !1) {
const O = { laneId: y.id, cardId: l.id };
if (l.laneId === y.id)
return x(e, R(l.label) + " is already " + (d ? "at " : "in ") + R(y.label) + ".", O, !1);
const E = Pt(e, l.id, y.id);
if (!E) {
const F = yt(e, l.id, y.id) ?? "That move is not available.", H = Dn(e, l.id, y.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
if (A && H) return x(ne(H, n, y.id, l.id), "Moved " + R(l.label) + " to " + R(y.label) + " anyway. " + F, O);
const le = new U(F, "refused", y.id, l.id);
throw H && (le.overridable = !0), le;
}
return x(ne(E, n, y.id, l.id), "Moved " + R(l.label) + " to " + R(y.label) + ".", O);
}
}
function Di(e, t, n) {
const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
if (r) throw new U(r === "amount" ? Y.notAmounts : Y.notTasks, "not_on_this_board", n);
}
function lo(e, t) {
e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function tt(e, t, n = {}) {
const r = (I) => ({ refused: { index: 0, kind: null, laneId: null, ...I } });
let o;
try {
o = fe(e);
} catch (I) {
return r({ reason: "The workshop cannot be read: " + (I instanceof Error ? I.message : String(I)), code: "invalid_board" });
}
if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
const i = o, d = [], u = [], f = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
for (const [I, S] of t.entries()) {
const N = S?.kind, x = br.find((E) => E.kind === N);
if (!S || typeof S != "object" || !x)
return r({
index: I,
kind: typeof N == "string" ? N : null,
code: "invalid_edit",
reason: "There is no edit called " + R(String(N)) + ". The edits are " + Dt(br.map((E) => E.kind)) + "."
});
const C = cl(S, x);
if (C) return r({ index: I, kind: x.kind, code: "invalid_edit", reason: C });
const q = Io(o);
if (!x.boards.includes(q))
return r({ index: I, kind: x.kind, code: "not_on_this_board", reason: x.refusals[q] ?? "This workshop does not take " + x.kind + "." });
const L = (S.kind === "move_card" || S.kind === "set_task" || S.kind === "nest_card" || S.kind === "place_tile") && S.override !== !0, l = (E, F) => {
if (!L || E !== "refused") return { reason: F };
const H = tt(o, [{ ...S, override: !0 }], n);
return "refused" in H ? { reason: F } : { reason: H.report.overrides?.[0]?.sentence ?? F, overridable: !0 };
};
let y;
try {
y = ul(o, S, q, n.selection, f);
} catch (E) {
if (!(E instanceof U)) throw E;
const F = E.overridable ? { reason: E.reason, overridable: !0 } : l(E.code, E.reason);
return r({
index: I,
kind: x.kind,
...F,
code: E.code,
laneId: E.laneId,
...E.cardId && { cardId: E.cardId },
...E.candidates && { candidates: E.candidates },
...E.limits && { limits: E.limits }
});
}
const A = o.behaviour && !sl(x.kind) && x.kind !== "set_appearance" ? Fe().check(o, y.board) : null;
if (A && "refused" in A)
return r({ index: I, kind: x.kind, ...l("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
const O = pl(o, y.board);
if (O) return r({ index: I, kind: x.kind, reason: O, code: "not_on_this_board", laneId: y.laneId ?? null });
if (S.override === !0)
for (const E of y.board.cards)
E.override && Cd(o, E) && u.push({ index: I, cardId: E.id, laneId: E.laneId, fromLaneId: E.override.from, sentence: E.override.sentence });
o = y.board, d.push({
index: I,
kind: x.kind,
said: y.said,
changed: y.changed ?? !0,
...y.laneId && { laneId: y.laneId },
...y.cardId && { cardId: y.cardId }
});
}
const k = new Map(i.cards.map((I) => [I.id, I.laneId])), v = o.cards.flatMap((I) => {
const S = k.get(I.id);
return S === void 0 || S === I.laneId ? [] : [{ cardId: I.id, fromLaneId: S, toLaneId: I.laneId }];
});
return { workshop: o, report: { edits: d, movedCards: v, ...u.length && { overrides: u } } };
}
function fl(e, t) {
const n = ke(e);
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
const i = Ke(n).fixed?.(e, t);
if (i) return i;
const d = e.lanes.find((u) => {
const f = t.lanes.find((k) => k.id === u.id);
return u.floor !== f.floor || u.cap !== f.cap || u.capacity !== f.capacity;
});
if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
}
return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? Y.launchLanes : n && Ke(n).fixed?.(e, t) || null;
}
const hl = {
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
function pl(e, t) {
const n = fe(e), r = Io(n);
let o;
try {
o = fe(t);
} catch (f) {
return Ao(f instanceof Error ? f.message : String(f), r);
}
const i = Io(o), d = (f, k) => f.lanes.length === k.lanes.length && f.lanes.every((v) => k.lanes.some((I) => I.id === v.id)), u = (f, k) => f.lanes.every((v, I) => k.lanes[I]?.id === v.id);
if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
return d(n, o) ? Y.keepsCards : Y.keepsLanes;
if ((r === "customer-interviews" || r === "experiment-budget") && !u(n, o)) return Y.keepsOrder;
if (ke(n) && i === r && r !== "grid" && !(d(n, o) && u(n, o))) return kr[r];
if (ke(n) && i === r) {
const f = fl(n, o);
if (f) return f;
}
if (r === "release-plan" && i === "release-plan") {
if (!d(n, o)) return Y.releaseLanes;
if (!u(n, o)) return Y.releaseOrder;
if (o.cards.some((f) => !n.cards.some((k) => k.id === f.id))) return Y.releaseCards;
}
return r !== i ? "This board is a " + hl[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? Fe().replacement(n, o) : null;
}
const ml = ["single", "multi", "truefalse", "order", "match", "sort"], wl = ["place", "estimate", "rank", "tree", "slot"], pc = ["connect", "quadrant", "spot", "band", "route"], mc = (e) => ml.includes(e), wc = (e) => wl.includes(e), gc = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], Lt = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), gl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, ge = (e) => {
throw new Error(e);
}, vr = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : ge(t), on = (e, t) => typeof e == "string" && gl.test(e) ? e : ge(t);
function Hi(e, t, n) {
return typeof e != "string" || !e.trim() || e.trim().length > t ? ge(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? ge("Use plain text without control characters.") : e.trim();
}
const xr = (e, t, n) => {
const r = Object.keys(e).find((o) => !t.includes(o));
r && ge(n + " does not take " + r + ".");
};
function yl(e, t, n) {
const r = vr(e, "A knowledge check’s questions are an object.");
xr(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && ge("A knowledge check is for practice or graded.");
const o = on(r.tray, "Name the column answer chips start in.");
t.includes(o) || ge("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Lt.questions) && ge("A knowledge check has 1 to " + Lt.questions + " questions.");
const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = r.questions.map((f, k) => {
const v = vr(f, "A question is an object.");
xr(v, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
const I = on(v.qid, "Question IDs are short alphanumeric slugs.");
d.has(I) && ge("Each question has its own ID."), d.add(I);
const S = Hi(v.prompt, Lt.prompt, "Question " + (k + 1));
(!Array.isArray(v.lanes) || v.lanes.length < 1 || v.lanes.length > Lt.columns) && ge("Question " + (k + 1) + " has 2 to " + Lt.columns + " columns to answer in.");
const N = v.lanes.map((C) => on(C, "Name a question’s columns by their IDs."));
new Set(N).size !== N.length && ge("Question " + (k + 1) + " names each column once."), N.some((C) => !t.includes(C)) && ge("Question " + (k + 1) + " names a column that is not on the board."), N.includes(o) && ge("Answer chips start in " + o + ", so it is not a choice.");
const x = { qid: I, prompt: S, lanes: N, cards: [] };
return v.labels !== void 0 && ((!Array.isArray(v.labels) || v.labels.length !== N.length) && ge("Question " + (k + 1) + " says what each of its columns says, one each."), x.labels = v.labels.map((C) => Hi(C, Lt.label, "A choice"))), (!Array.isArray(v.cards) || v.cards.length < 1 || v.cards.length > Lt.sortCards) && ge("Question " + (k + 1) + " has 1 to " + Lt.sortCards + " answer chips."), x.cards = v.cards.map((C) => {
const q = on(C, "Name a question’s answer chips by their IDs.");
return n.includes(q) || ge("Question " + (k + 1) + " names an answer chip that is not on the board."), i.has(q) && ge("Each answer chip answers one question."), i.add(q), q;
}), x;
});
return { mode: r.mode, tray: o, questions: u };
}
const yc = (e, t) => ee().readAnswerQuestions(e, t), kc = (e, t, n) => ee().readQuizKeyEntry(e, t, n);
function kl(e) {
return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const bc = (e, t) => ee().readQuizKey(e, t);
function bl(e, t) {
const n = e.quiz ?? ge("This board is not a knowledge check.");
(!Array.isArray(t) || t.length > 24) && ge("Send up to 24 placements.");
const r = /* @__PURE__ */ new Set();
return t.map((o) => {
const i = vr(o, "A placement is an object.");
xr(i, ["cardId", "laneId", "index"], "A placement");
const d = on(i.cardId, "A placement names a chip by its ID."), u = on(i.laneId, "A placement names a column by its ID."), f = n.questions.find((v) => v.cards.includes(d)) ?? ge("That chip is not an answer on this board.");
r.has(d) && ge("Place each chip once."), r.add(d), u !== n.tray && !f.lanes.includes(u) && ge("That chip answers question " + (n.questions.indexOf(f) + 1) + ": put it in one of its columns.");
const k = i.index === void 0 ? 0 : i.index;
return (typeof k != "number" || !Number.isInteger(k) || k < 0 || k > 24) && ge("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: u, index: k };
});
}
function vc(e, t) {
const n = bl(e, t), r = new Map(n.map((f) => [f.cardId, f])), o = e.cards.map((f) => r.has(f.id) ? { ...f, laneId: r.get(f.id).laneId } : { ...f }), i = (f, k) => r.has(f.id) ? r.get(f.id).index : 25 + k, d = o.map((f, k) => ({ card: f, i: k, r: i(f, k) })), u = e.lanes.flatMap((f) => d.filter((k) => k.card.laneId === f.id).sort((k, v) => k.r - v.r || k.i - v.i).map((k) => k.card));
return { ...e, cards: u };
}
function xc(e, t) {
const n = e.quiz ?? ge("This board is not a knowledge check."), r = n.questions.find((k) => k.qid === t) ?? ge("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((k) => o.has(k.id)).map((k) => {
const v = r.lanes.indexOf(k.id);
return v >= 0 && r.labels ? { ...k, label: r.labels[v] } : { ...k };
}), d = new Set(r.cards), u = kl(e), f = e.behaviour && u ? { ...e.behaviour, rules: e.behaviour.rules.map((k) => k.id === u.id ? { ...k, questions: u.questions.filter((v) => v.qid === t) } : k) } : e.behaviour;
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
return ee().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Sc(e) {
return e.score + " of " + e.max;
}
const cn = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function vl(e) {
const t = e.label ?? "";
for (const n of [cn.right, cn.wrong])
if (t.startsWith(n.icon + " ") && e.look?.borderColor === n.borderColor && e.look?.borderWidth === n.borderWidth) return t.slice(n.icon.length + 1);
return t;
}
function Cc(e, t) {
const n = /* @__PURE__ */ new Map();
for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
return {
...e,
cards: e.cards.map((r) => {
if (!n.has(r.id)) return r;
const o = n.get(r.id) ? cn.right : cn.wrong;
return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
})
};
}
const Oc = (e) => ee().answerRuleSentence(e), Lc = (e, t, n) => ee().answerRuleCheck(e, t, n);
function xl(e) {
const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function Tc(e, t, n) {
return ee().readResponseKeyEntry(e, t, n);
}
function Mc(e, t) {
return ee().readResponse(e, t);
}
function Ec(e, t, n) {
return ee().gradeResponse(e, t, n);
}
const Il = ["after-answer", "always", "host"], $c = ["counts", "distribution", "rank", "heat", "edges"];
function Nc(e) {
if (!Il.includes(e)) throw new Error("A tally shows always, after-answer or host.");
return e;
}
function As(e, t) {
if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
const n = e;
if (n.as === "distribution") return ee().readDistribution(n);
if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
if (n.as === "counts") {
const { as: d, ...u } = n;
return As(u, t);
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
const Pc = (e) => ee().tallyRuleSentence(e);
function Al(e) {
return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function Ss(e) {
const t = e.quiz;
if (!t) return !0;
const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function Sl(e) {
const t = e.quiz?.tray, n = {};
for (const r of e.lanes) {
if (r.id === t) continue;
const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
}
return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Cl(e, t, n) {
const r = new Set(e.behaviour?.rules.filter((I) => I.kind === "write" && I.on).map((I) => I.card) ?? []), o = e.cards.filter((I) => I.laneId === t);
if (r.size && o.length && o.every((I) => r.has(I.id))) return n ? "Your answer" : "";
const i = Al(e);
if (!i || t === e.quiz?.tray) return null;
const d = e.tally?.viewer === "host";
if (i.show === "host" && !d) return null;
if (i.show === "after-answer" && !d && !Ss(e)) return n ? "Answer to see how everyone chose" : "";
const { counts: u, total: f } = Sl(e), k = u[t] ?? 0, v = f ? Math.round(100 * k / f) : 0;
return n ? v + " percent, " + k + " of " + f : v + "% · " + k;
}
const Ft = Object.freeze({
fontSize: 14,
fontFamily: "Arial, sans-serif",
fontColor: "#000000",
borderColor: "#cccccc",
borderWidth: 1,
backgroundColor: "#f0f0f0"
}), ar = Object.freeze({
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
}), Ol = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), Ir = (e) => {
const [t, n, r] = e.map(Ol);
return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Ll = (e, t) => {
const [n, r] = [Ir(e), Ir(t)];
return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function Ar(e) {
const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
if (!t) return;
const n = t[1].match(/../g).map((o) => parseInt(o, 16));
let r = n.map((o) => Math.round(o * 0.62));
for (let o = 62; Ir(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Ll(r, n) >= 3)); o--)
;
return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const Gi = Object.freeze({
backgroundColor: ar.sticky.style.backgroundColor,
textColor: ar.sticky.style.foregroundColor,
borderColor: Ar(ar.sticky.style.backgroundColor),
borderWidth: 2,
cornerRadius: 10,
effect: "dropShadow"
}), Rc = "#fffdf6", Tl = 48, Ht = 44, $t = 4, Nt = 40, Jr = 22, Cs = 84, Ml = (e) => Math.min(Ht, Math.max(Jr, Math.ceil(e * 1.45) + 14)), Qr = 98, El = 88, Os = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function Ls(e, t, n, r = 228, o = Jr, i = !0) {
if (!i) {
const v = Math.min(r, n), I = t + Qr - $t - o, S = { x: e + 8, y: t + 6, width: r, height: Math.max(Nt, I - $t - (t + 6)) }, N = { x: e + 8 + Math.round((r - v) / 2), y: I, width: v, height: o };
return { label: S, counter: N, strip: { x: e + 8, y: S.y + Nt + $t, width: r, height: Ht } };
}
const d = { x: e + 8, y: t + 6, width: r - Tl, height: Nt }, u = d.y + d.height + $t, f = Math.min(Cs, n), k = { x: e + 8 + r - Ht - $t - f, y: u + (Ht - o) / 2, width: f, height: o };
return { label: d, counter: k, strip: { x: e + 8, y: u, width: r, height: Ht } };
}
function $l(e, t, n, r = 228, o = Jr, i = Nt) {
const d = Math.min(Cs, n), u = Math.max(Nt, Math.min(i, Qr - 6 - $t)), f = { x: e + 8, y: t + 6, width: r - d - $t, height: u }, k = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((Nt - o) / 2)), width: d, height: o };
return { label: f, counter: k, strip: { x: e + 8, y: f.y + Nt + $t, width: r, height: Ht } };
}
function Ts(e, t, n) {
const r = Math.max(1, Math.floor(n / (t * 0.55)));
return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function Rn(e, t, n, r) {
for (let o = t; o > 11; o--) if (Ts(e, o, n) * o * 1.3 <= r) return o;
return Math.min(t, 11);
}
function lr(e, t, n, r) {
const o = Rn(e, t, n, r);
if (o > 11) return { text: e, fontSize: o };
const d = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
if (e.length <= d) return { text: e, fontSize: o };
const u = e.slice(0, Math.max(1, d - 1)), f = u.lastIndexOf(" ");
return { text: (f > d / 2 ? u.slice(0, f) : u).trimEnd() + "…", fontSize: o };
}
function _c(e, t) {
return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Nl(e, t, n) {
const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), u = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...u && { caption: r(u) } };
}) };
}
const qn = 5, Ms = (e) => e.points ?? 1;
function Sr(e, t) {
return e.cards.reduce((n, r) => n + (r.laneId === t ? Ms(r) : 0), 0);
}
function Pl(e) {
const t = e.weigh;
if (!t) return null;
const n = (f) => ({ laneId: f, label: e.lanes.find((k) => k.id === f)?.label ?? f, weight: Sr(e, f) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
return { for: r, against: o, leans: d, score: i, words: u };
}
function Rl(e) {
const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
if (!n || !n[1].trim()) return { label: t };
const r = Number(n[2]);
return r >= 1 && r <= qn ? { label: n[1].trim(), weight: r } : { label: t };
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
function _l(e, t) {
const n = e.panels.find((r) => r.id === t);
return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function jc(e, t) {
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
function qc(e) {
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
function Bc(e = new URLSearchParams()) {
const t = { ...$s };
for (const r of Es) {
const o = e.get(r)?.trim();
o && o.length <= 48 && (t[r] = o);
}
const n = e.get("route");
return (n === "start" || n === "opener") && (t.route = n), t;
}
function Fc(e) {
const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const Dc = ["answer", "arrive", "all-placed", "host"], Wl = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), Hc = (e) => ee().readRevealBody(e), Gc = (e, t) => ee().readWriteBody(e, t), Uc = (e) => ee().revealRuleSentence(e), Kc = (e, t) => ee().writeRuleSentence(e, t);
function Ui(e) {
return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function co(e) {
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
for (const [n, r] of Object.entries({ xPos: "x", yPos: "y", foregroundColor: "fontColor", shapeHint: "shape", svgString: "svgContent" }))
e[n] !== void 0 && t[r] === void 0 && (t[r] = r === "shape" ? Bl(e[n]) : e[n], delete t[n]);
return e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), ql(t), t;
}
function jl(e) {
if (!e || typeof e != "object") return !1;
const t = e;
return t.width !== void 0 || t.height !== void 0;
}
function ql(e) {
return e && jl(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function dr(e) {
const t = { ...e };
return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function Mn(e) {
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
...typeof e.labelPosition == "number" && { labelPosition: e.labelPosition },
...typeof e.labelFontSize == "number" && { labelFontSize: e.labelFontSize }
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
const _n = {
ink: "var(--slatebox-board-ink, #34433f)",
faint: "var(--slatebox-board-grid, #d9ddd5)",
week: "var(--slatebox-board-week, #b5bdb3)",
accept: "var(--slatebox-board-accept, #1f7a5c)",
refuse: "var(--slatebox-board-refuse, #c2410c)",
bar: "var(--slatebox-board-bar, #3f6f8e)",
track: "var(--slatebox-board-track, #e4e7df)",
launch: "var(--slatebox-board-launch, #7b3fa0)",
canvasInk: "var(--slatebox-board-canvas-ink, #34433f)",
canvasFaint: "var(--slatebox-board-canvas-grid, #d9ddd5)",
canvasWeek: "var(--slatebox-board-canvas-week, #b5bdb3)",
canvasTrack: "var(--slatebox-board-canvas-track, #e4e7df)",
halo: "var(--slatebox-board-halo, #ffffff)"
}, Fl = "var(--slatebox-board-font, system-ui, sans-serif)", Cr = "http://www.w3.org/2000/svg", Dl = (e) => /, *([^)]+)/.exec(e)?.[1] ?? e;
function Tt(e, t, n) {
const r = document.createElementNS(Cr, e);
for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
for (const o in n) {
const i = n[o] ?? "(";
/^(var\()?[^(\\]+$/.test(i) && (r.setAttribute(o, Dl(i)), r.style.setProperty(o, i));
}
return r;
}
function cr(e, t, n) {
n && (t.setAttribute("data-board-anim", n.kind), rl() && ee().animateOnce(e, t, n));
}
function Ns(e, t, n) {
for (const [i, d] of [["role", "button"], ["tabindex", "0"], ["cursor", "pointer"], ["data-press", t]]) e.setAttribute(i, d);
let r = !1;
const o = (i) => /touch|pen/.test(i.pointerType);
e.addEventListener("pointerdown", (i) => {
i.stopPropagation(), r = o(i);
}), e.addEventListener("click", (i) => {
i.stopPropagation(), n(r || o(i));
}), e.addEventListener("keydown", (i) => {
const { key: d } = i;
d !== "Enter" && d !== " " || (i.preventDefault(), i.stopPropagation(), n());
});
}
function rn(e, t, n, r, o) {
const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
for (; e.firstChild; ) e.removeChild(e.firstChild);
const u = [];
for (const f of t)
if (f.t === "line") {
const k = Tt("line", {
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
const k = Tt("rect", {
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
const k = Tt("text", {
x: f.x,
y: f.y,
"font-size": f.size ?? 13,
"text-anchor": f.anchor ?? "start",
"font-family": "system-ui, sans-serif",
...f.bold ? { "font-weight": 600 } : {},
...f.role ? { "data-board-layer": f.role } : {},
...f.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
}, { fill: f.color, ...f.halo ? { stroke: f.halo } : {} });
k.style.setProperty("font-family", f.font ?? Fl), f.lines && f.lines.length > 1 ? f.lines.forEach((v, I) => {
const S = Tt("tspan", { x: f.x, dy: I ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
S.textContent = I < f.lines.length - 1 ? v + " " : v, k.appendChild(S);
}) : k.textContent = f.text, e.appendChild(k);
} else {
let k = "", v = "", I = !1, S;
if (f.unlink && n) {
const { cardId: x, waitsOn: C } = f.unlink;
k = C + ">" + x, I = r?.armed === k, v = f.unlink.label + (I ? ". " + (f.unlink.armed ?? "Tap again to remove it") + "." : ""), S = (q) => {
if (q && r && r.armed !== k) return r.arm(k);
r?.arm(null), n(x, C);
};
} else f.pick && o && ({ key: k, label: v } = f.pick, S = () => o(k));
if (S) {
const x = Tt("path", {
d: f.d,
fill: "none",
"stroke-width": f.hit ?? 24,
"stroke-linecap": "round",
"pointer-events": "stroke",
"data-board-link": k,
...f.unlink ? {} : { "data-board-pick": "" },
"aria-label": v,
...I ? { "data-armed": "", opacity: 0.3 } : {}
}, { stroke: I ? _n.refuse : "transparent" });
Ns(x, (f.unlink ? "unlink " : "pick ") + k, S), x.addEventListener("focus", () => {
x.style.setProperty("stroke", _n.accept), x.setAttribute("opacity", "0.35");
}), x.addEventListener("blur", () => {
I || (x.style.setProperty("stroke", "transparent"), x.removeAttribute("opacity"));
}), e.appendChild(x), u.push(x);
}
const N = Tt(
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
if (e.appendChild(N), cr(e, N, f.anim), f.arrow) {
const { x, y: C, angle: q } = f.arrow;
e.appendChild(Tt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${x} ${C}) rotate(${q})`, "pointer-events": "none" }, { fill: f.color }));
}
if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
const x = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, C = Tt("text", {
x: x.x,
y: x.y,
"font-size": 13,
"font-weight": 600,
"text-anchor": "end",
"font-family": "system-ui, sans-serif",
"pointer-events": "none",
"data-board-layer": "unlink-armed"
}, { fill: _n.refuse });
C.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(C);
}
}
d && u.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Yi(e) {
for (let t = e.nextSibling; t; t = t.nextSibling)
if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
return !1;
}
function Hl(e, t, n = {}) {
const r = e?.canvas?.node, o = document.createElementNS(Cr, "g");
o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
const i = document.createElementNS(Cr, "g");
i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
let d = !1;
const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
!d && i.parentNode === r && Yi(i) && r.appendChild(i);
}) : null;
u?.observe(r, { childList: !0 });
let f = null, k;
const v = {
armed: null,
arm(S) {
clearTimeout(k), v.armed = S, S && (k = setTimeout(() => v.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && I.draw(...f);
}
}, I = {
draw(S, N, x) {
if (d || !r) return;
f = [S, N, x];
const { origin: C } = x, q = t(N ?? S, x, S), L = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
for (const A of [o, i])
A.setAttribute("transform", `translate(${C.x} ${C.y})`), A.toggleAttribute("data-workshop-focused", !!x.boardFocused);
rn(o, q.filter((A) => !L(A)), x.onUnlink, v, x.onPick), rn(i, q.filter(L));
const l = x.above && x.above.parentNode === r ? x.above : null, y = l ? l.nextSibling : r.firstChild;
(o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, y === o ? o.nextSibling : y), i.firstChild && (i.parentNode !== r || Yi(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
},
destroy() {
d = !0, u?.disconnect(), clearTimeout(k), o.remove(), i.remove();
}
};
return I;
}
let uo = null, Or = null;
function mo() {
return uo || (uo = import("./dropCues-DzJp_Dgl.mjs").then((e) => Or = e, (e) => {
throw uo = null, e;
})), uo;
}
function Gl(e) {
let t = null, n = !1, r = null;
return {
now: () => t ?? (Or && !n ? t = Or.createCardCues(e) : null),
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
const Ae = {
title: "var(--slatebox-board-title, #1f3d33)",
chip: "var(--slatebox-board-chip, #f2efe4)",
chipInk: "var(--slatebox-board-chip-ink, #3d4b46)",
focus: "var(--slatebox-board-focus, #1f4a3a)",
focusInk: "var(--slatebox-board-focus-ink, #ffffff)",
focusTint: "var(--slatebox-board-focus-tint, #1f4a3a0b)",
preview: "var(--slatebox-board-preview, #8a6a1f)",
previewFill: "var(--slatebox-board-preview-fill, #f6cf86)",
previewInk: "var(--slatebox-board-preview-ink, #1f3d33)",
halo: "var(--slatebox-board-halo, #ffffff)",
badge: "var(--slatebox-board-badge, #ffffff)",
badgeLine: "var(--slatebox-board-grid, #d9ddd5)",
badgeInk: "var(--slatebox-board-ink, #34433f)"
}, fo = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, Ul = (e) => e.replace(/\.$/, ""), Kl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Zr(e) {
if (e.lanes[0]?.station) return [];
if (e.kind) return Yl(e);
const t = [], n = Pl(e);
n && t.push({ icon: "flag", text: n.words });
const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
for (const i of o) {
const d = i.severity === "warn" || void 0, u = (f) => t.push(d ? { ...f, warn: d } : f);
if (i.kind === "bin" && i.lane) u({ icon: "bin", text: fo(e, i.lane) + " is a bin", lane: i.lane });
else if (i.kind === "gate" && i.into) u({ icon: "gate", text: fo(e, i.into) + " needs " + (i.needs ?? []).map((f) => Kl[f] ?? f).join(" and "), lane: i.into });
else if (i.kind === "path" && i.from)
if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, k) => [r[k], f]) });
else {
const f = i.from, k = i.to.filter((v) => Math.abs(r.indexOf(v) - r.indexOf(f)) === 1).map((v) => [f, v]);
u({ icon: "oneway", text: fo(e, f) + " → " + i.to.map((v) => fo(e, v)).join(" or ") + " only", seams: k });
}
}
return t;
}
function Yl(e) {
if (!Va()) return [];
let t;
try {
t = Fe().lines(e);
} catch {
return [];
}
const n = [];
for (const r of t) {
const o = Ul(r);
if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
n.push({ icon: d, text: Jl(o), ...i && { warn: i } });
}
return n;
}
function Jl(e) {
const t = e.replace(/ \(a warning only\)$/, "");
return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const gt = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function Ps(e, t, n, r, o = 12) {
const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (k, v, I) => `A${+v * i} ${+I * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (k, v, I) => `${+(t + +v * i).toFixed(1)},${+(n + +I * i).toFixed(1)}`), u = (f, k = 1.6) => ({ t: "path", d: d(f), color: r, width: k * i });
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
const Xr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function sn(e, t, n = !1) {
return Math.round(10 * t + (e.icon ? 17 * t : 0) + gt(e.text, 13 * t, n) + 10 * t);
}
function $n(e, t, n, r, o = {}) {
const i = 24 * r, d = 10 * r, u = n.icon ? 17 * r : 0, f = o.width ?? sn(n, r, o.bold), k = o.ink ?? Ae.chipInk, v = [{
t: "path",
d: Xr(e, t, f, i, i / 2),
color: n.warn ? Ae.preview : o.line ?? "none",
width: 1,
fill: o.fill ?? Ae.chip,
...n.warn && { dash: "3 3" },
...o.role && { role: o.role + "-box" }
}];
n.icon && v.push(...Ps(n.icon, e + d, t + 6 * r, k, 12 * r));
const I = o.width !== void 0 && !n.icon;
return v.push({
t: "text",
x: I ? e + f / 2 : e + d + u,
y: t + 16.5 * r,
text: n.text,
color: k,
size: 13 * r,
role: o.role ?? "legend",
...I && { anchor: "middle" },
...o.bold && { bold: !0 }
}), v;
}
const Ql = (e, t) => Math.round(24 * t + gt(e.toUpperCase(), 13 * t, !0) * 1.22);
function Ji(e, t, n, r, o = Rs) {
return [
{ t: "path", d: Xr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
...Ps(e, t - 6, n - 6, o.badgeInk)
];
}
const Rs = {
title: Ae.title,
chip: Ae.chip,
chipInk: Ae.chipInk,
kicker: Ae.focus,
kickerInk: Ae.focusInk,
badge: Ae.badge,
badgeInk: Ae.badgeInk,
badgeLine: Ae.badgeLine
};
function Lr(e) {
const t = e.appearance?.palette;
if (!t) return Rs;
const n = Ur(t);
return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Qi = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function Tr(e, t, n, r, o = !0) {
const i = e.split(/\s+/).filter(Boolean), d = [];
let u = "";
for (const v of i) {
const I = u ? u + " " + v : v;
u && gt(I, t, o) > n ? (d.push(u), u = v) : u = I;
}
if (u && d.push(u), d.length <= r) return d;
const f = d.slice(0, r);
let k = f[r - 1];
for (; k.length > 1 && gt(k + "…", t, o) > n; ) k = k.replace(/\s*\S+$/, "") || k.slice(0, -1);
return f[r - 1] = k.replace(/[\s,.;:–-]+$/, "") + "…", f;
}
function Zl(e, t, n, r = 3) {
let o = Tr(e, t, n, r);
const i = o.length;
if (i < 2 || o[i - 1].endsWith("…")) return o;
for (let d = n - 8; d >= n / 2; d -= 8) {
const u = Tr(e, t, d, r);
if (u.length !== i || u[i - 1].endsWith("…")) break;
o = u;
}
return o;
}
const Xl = "Preview · not added yet", Mr = 24, Bn = 6, Vl = 2.5, Er = (e) => Math.round(Math.min(Bn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, wo = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function _s(e, t, n = {}) {
const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Bn, Math.max(1, n.scale ?? 1)), d = i > Vl || n.lesson || e.kind === "axis" && e.look ? [] : Zr(e), u = n.lesson ? Mr : 18, f = u * i, k = (n.lesson ? Mr + 12 : 30) * i, v = n.narrow && e.look, I = v ? 342 : n.room ?? 0, S = v ? 342 : 360, N = (se, he) => {
const ue = Math.max(t.width, n.narrow && !v && he <= 1 ? 0 : I) - 4;
if (gt(se, u * he, !0) <= ue) return se;
const Re = Math.max(3, Math.floor(ue / (u * he * 0.58)) - 1);
return se.slice(0, Re).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
}, x = e.callout, C = !x || !!x.text, q = Math.min(i, 1.6), L = 26 * q, l = Math.round(L * 1.24), y = 1.15 * q, A = Math.max(t.width, Math.min(640, I), S) - 4, O = x ? Tr(x.text ?? e.title, L, A, v ? 6 : 4) : [], E = N(e.title, i), H = !!n.lesson && C && !d.length && gt(e.title, f, !0) > t.width - 4 ? Zl(e.title, f, t.width - 4) : [E], le = H.join(" "), V = Math.round(f * 1.2), Oe = (H.length - 1) * V, _ = t.width, P = [], $ = [C ? 2 + gt(N(e.title, 1), u, !0) + 14 : 2];
n.narrow && d.length && ($[0] = 1 / 0, $.push(2));
for (const se of d) {
const he = sn(se, 1);
let ue = $.findIndex((Re) => Re + he <= _);
ue < 0 && ($.push(2), ue = $.length - 1), P.push({ x: $[ue], row: ue, item: se, width: he }), $[ue] += he + 6;
}
const z = r + t.width, ie = P.flatMap((se) => {
const he = r + Math.round(se.x * i);
let ue = se.item, Re = sn(ue, i);
if (he + Re > z) {
let te = ue.text;
const ve = (Ze) => he + sn({ ...ue, text: Ze + "…" }, i) <= z;
for (; te.length > 1 && !ve(te); ) te = te.replace(/\s*\S+$/, "") === te ? te.slice(0, -1) : te.replace(/\s*\S+$/, "") || te.slice(0, -1);
if (e.look || !ve(te)) return [];
ue = { ...ue, text: te.replace(/[\s,.;:–-]+$/, "") + "…" }, Re = sn(ue, i);
}
return [{ x: he, row: se.row, item: ue, width: Re }];
}), pe = !C && !P.length ? 0 : Math.max(1, ...P.map((se) => se.row + 1)), Ee = o - 14 * i - pe * k - Oe, Pe = 24 * y, G = x ? Ee - (pe ? 6 * i : 0) - O.length * l - 10 * q - Pe : Ee, Z = x ? Ql(x.kicker, y) : 0, Je = x ? r + 2 + Math.max(Z, ...O.map((se) => gt(se, L, !0))) : r, be = !!(n.focused || n.draft), we = n.narrow ? 8 : 16, Qe = be ? { x: r - we, y: G - 18 * i, width: t.width + 2 * we, height: o + t.height + we - (G - 18 * i) } : null, ct = Math.max(i, n.tagScale ?? i), _t = Qe ? Qe.y - 12 * ct : G, ce = Math.max(C ? r + 2 + Math.max(...H.map((se) => gt(se, f, !0))) : r, Je);
return {
k: i,
tagK: ct,
legend: d,
placed: ie,
rows: pe,
title: le,
titleLines: H,
titleLead: V,
titleShown: C,
titleY: Ee,
titleSize: f,
titleRight: ce,
rowH: k,
frame: Qe,
top: _t,
callout: x ? { kicker: x.kicker, y: G, kickerK: y, kickerH: Pe, kickerWidth: Z, prompt: O, promptSize: L, promptLead: l, promptScale: q } : null
};
}
function $r(e, t, n = {}) {
const r = _s(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((v) => v.x + v.width)), d = o ? o.x : 0, u = r.top, f = Math.max(o ? o.x + o.width : t.width, i), k = o ? o.y + o.height : t.height;
return { x: d, y: u, width: f - d, height: k - u };
}
function Zi(e, t, n = {}) {
const { k: r, tagK: o, placed: i, title: d, titleLines: u, titleLead: f, titleShown: k, titleY: v, titleSize: I, rowH: S, frame: N, callout: x } = _s(e, t, n), C = !!n.lesson, q = t.x ?? 0, L = Lr(e), l = [];
if (N) {
const y = Xr(N.x, N.y, N.width, N.height, 18);
n.focused && l.push({ t: "path", d: y, color: Ae.focus, width: 12, strokeOpacity: 0.1, fill: Ae.focusTint, role: "focus-glow" }), l.push({
t: "path",
d: y,
color: n.focused ? Ae.focus : Ae.preview,
width: 2,
...!n.focused && { dash: "8 6" },
role: n.focused ? "focus-frame" : "draft-frame"
});
}
if (x) {
l.push(...$n(q + 2, x.y, { text: x.kicker.toUpperCase() }, x.kickerK, { fill: L.kicker, ink: L.kickerInk, bold: !0, role: "board-callout-kicker", width: x.kickerWidth }));
const y = x.y + x.kickerH + 10 * x.promptScale + x.promptSize * 0.92;
l.push({
t: "text",
x: q + 2,
y,
text: x.prompt.join(" "),
lines: x.prompt,
lineHeight: x.promptLead,
color: L.title,
size: x.promptSize,
bold: !0,
role: "board-callout",
font: Qi
});
}
k && l.push({
t: "text",
x: q + 2,
y: v + (C ? Mr + 3 : 19) * r,
text: d,
color: L.title,
size: I,
bold: !0,
role: "board-title",
...u.length > 1 && { lines: u, lineHeight: f },
...C && { font: Qi }
});
for (const y of i) l.push(...$n(y.x, v + y.row * S + 2 * r, y.item, r, { fill: L.chip, ink: L.chipInk }));
if (N) {
const y = N.y - 12 * o;
if (n.focused) {
const A = { text: "Editing" };
l.push(...$n(N.x + 18, y, A, o, { fill: Ae.focus, ink: Ae.focusInk, bold: !0, role: "focus-tag" })), l.push(...$n(
N.x + 18 + sn(A, o, !0) + 6 * o,
y,
{ text: "Done" },
o,
{ fill: Ae.halo, ink: Ae.focus, line: Ae.focus, bold: !0, role: "focus-done" }
));
} else
l.push(...$n(N.x + 18, y, { text: Xl }, o, { fill: Ae.previewFill, ink: Ae.previewInk, bold: !0, role: "draft-tag" }));
}
return l;
}
function Xi(e, t = {}) {
const n = t.places;
if (!n?.length || e.kind || e.lanes[0]?.station) return [];
const r = [], o = (i) => n.find((d) => d.laneId === i);
for (const i of Zr(e)) {
const d = i.lane ? o(i.lane) : void 0;
if (d) {
const { label: u, strip: f } = (e.look ? ee().laneHeaderStudio : Ls)(d.x, d.y, 0);
r.push(...Ji(i.icon, u.x + Ht / 2, f.y + f.height / 2, "badge-" + i.lane, Lr(e)));
}
for (const [u, f] of i.seams ?? []) {
const k = o(u), v = o(f);
!k || !v || k.row !== v.row || r.push(...Ji(i.icon, (k.x + k.width + v.x) / 2, k.y + Qr + El / 2, "seam-" + u + ">" + f, Lr(e)));
}
}
return r;
}
function ed(e) {
const t = Zr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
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
function td(e) {
const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Vi, "g") : null, r = typeof document < "u" ? document.createElementNS(Vi, "g") : null;
for (const v of [n, r])
v?.setAttribute("data-board-chrome", ""), v?.setAttribute("pointer-events", "none");
r?.setAttribute("data-board-badges", "");
let o = !1, i = null;
const d = (v) => ({ layout: v.layout, focused: v.focused, draft: v.draft, scale: v.scale, tagScale: v.tagScale, narrow: v.narrow, places: v.places, room: v.room, ...v.lesson && { lesson: !0 } }), u = (v, I) => {
const S = $r(v.board, v.size, I);
return { x: v.origin.x + S.x, y: v.origin.y + S.y, width: S.width, height: S.height };
}, f = (v) => ({ ...d(v), focused: !1, draft: !1, scale: 1, tagScale: 1 }), k = {
get scope() {
return i?.scope ?? "main";
},
get draft() {
return !!i?.draft;
},
box(v) {
if (!i) return null;
const I = Math.min(i.maxScale ?? Bn, Er(v));
return u(i, { ...d(i), scale: I, tagScale: i.maxScale === 1 ? 1 : wo(v, !!(i.narrow && !i.draft), I) });
},
plainBox() {
return i ? u(i, f(i)) : null;
},
paintPlain(v, I) {
if (!i) return;
const S = f(i);
v.removeAttribute("data-workshop-focused"), rn(v, Zi(i.board, { width: i.size.width, height: i.size.height }, S)), I && (I.removeAttribute("data-workshop-focused"), rn(I, Xi(i.board, S)));
}
};
return es(e).add(k), {
draw(v) {
if (o || !t || !n || !r) return;
i = v;
const I = d(v);
for (const x of [n, r])
x.setAttribute("transform", `translate(${v.origin.x} ${v.origin.y})`), x.toggleAttribute("data-workshop-focused", !!v.focused), x.toggleAttribute("data-workshop-draft", !!v.draft), x.setAttribute("data-board-scope", v.scope ?? "main");
n.setAttribute("role", "group"), n.setAttribute("aria-label", ed(v.board)), rn(n, Zi(v.board, { width: v.size.width, height: v.size.height }, I)), rn(r, Xi(v.board, I));
const S = n.querySelector('[data-board-layer="focus-done-box"]');
if (S && v.onDone) {
const x = v.onDone;
S.setAttribute("aria-label", "Done changing " + v.board.title), S.setAttribute("pointer-events", "all"), Ns(S, "done", () => x());
}
const N = v.under && v.under.parentNode === t ? v.under : null;
N ? n.nextSibling !== N && t.insertBefore(n, N) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
},
pulse() {
if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
const v = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], I = v.length ? v : [...n.querySelectorAll('[data-board-layer="board-title"]')];
let S = !1;
for (const N of I)
typeof N.animate == "function" && (N.style.setProperty("transform-box", "fill-box"), N.style.setProperty("transform-origin", "left center"), N.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), S = !0);
return S;
},
destroy() {
o = !0, es(e).delete(k), n?.remove(), r?.remove();
}
};
}
const Nr = "handle-_link-", Pr = "handle-_route-", Fn = 40, Ws = 44;
function ur(e) {
const t = Number.isFinite(e) && e > 0 ? e : 1;
return Math.min(160, Math.max(Fn, Math.ceil(Ws / t)));
}
function zs(e) {
if (e.startsWith(Nr)) return { kind: "link", from: e.slice(Nr.length) };
if (e.startsWith(Pr)) {
const [t, n] = e.slice(Pr.length).split("~");
return t && n ? { kind: "route", from: t, to: n } : null;
}
return null;
}
const js = (e) => !!e.lanes[0]?.station, Rt = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Vr(e) {
const { places: t } = lt(e);
return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function ts(e, t, n = 4) {
const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, k = Math.min(u, f), v = Math.hypot(i, d) || 1;
return { x: r + i * k + i / v * n, y: o + d * k + d / v * n };
}
function qs(e) {
if (!js(e)) return [];
const t = Vr(e), n = [];
for (const r of e.lanes) {
const o = t.get(r.id);
if (o)
for (const i of r.station.next) {
const d = t.get(i);
if (!d) continue;
const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, k = ts(o, f, -8), v = ts(d, u, -8);
n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: k.x, y1: k.y, x2: v.x, y2: v.y });
}
}
return n;
}
function nd(e, t) {
for (const [n, r] of Vr(e))
if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
return null;
}
function Bs(e, t, n = Fn) {
if (!js(e)) return [];
const r = Vr(e), o = n / Fn, i = (u, f, k, v, I) => ({ options: {
id: u,
name: v,
text: I ? "+" : "",
xPos: t.x + f - n / 2,
yPos: t.y + k - n / 2,
width: n,
height: n,
shapeHint: "rectangle",
vectorPath: dt(n, n, n / 2),
backgroundColor: I ? "#2f5fd0" : "#fffef8",
foregroundColor: I ? "#ffffff" : "#2f5fd0",
borderColor: I ? "#ffffff" : "#2f5fd0",
borderWidth: Math.round(3 * o),
fontSize: Math.round(22 * o)
}, relationships: { associations: [] } }), d = [];
for (const u of e.lanes) {
const f = r.get(u.id);
f && d.push(i(Nr + u.id, f.x + f.width, f.y + f.height, "Draw a path from " + u.label, !0));
}
for (const u of qs(e))
d.push(i(Pr + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + Rt(e, u.from) + " to " + Rt(e, u.to), !1));
return d;
}
function od(e, t) {
const n = zs(t);
return n ? n.kind === "link" ? `Draw a path from ${Rt(e, n.from)}: drag it onto another step.` : `End of the path from ${Rt(e, n.from)} to ${Rt(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function rd(e, t, n) {
if (n === null || t.kind === "route" && n === t.to) return { next: e };
const r = e.lanes.find((d) => d.id === t.from);
if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Rt(e, n)}.` };
const o = t.kind === "route" ? r.station.next.filter((d) => d !== t.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, n] } } : d);
return { next: { ...e, lanes: i } };
}
function id(e, t) {
const n = [], r = [];
for (const o of t.lanes) {
const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
for (const u of i) d.includes(u) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
for (const u of d) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
}
return [...n, ...r];
}
function sd(e, t) {
const n = [], r = !!t.boardFocused, o = t.gripSize ?? Fn, i = Math.max(24, o * Ws / Fn);
for (const d of qs(e)) {
const u = Rt(e, d.from) + " to " + Rt(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, k = !r && t.picked === d.key;
n.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: k ? _n.accept : "transparent", width: k ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + u + (k ? ", selected" : "") } });
}
if (t.clamp) {
const d = Bs(e, { x: 0, y: 0 }, o).find((k) => k.options.id === t.clamp.name)?.options, u = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
n.push({ t: "text", x: u, y: f, text: t.clamp.text, color: _n.refuse, size: 13, bold: !0, role: "clamp" });
}
return n;
}
let Fs = null;
const Rr = /* @__PURE__ */ new Set();
function Jc(e) {
Fs = e;
for (const t of Rr) t();
}
const ns = "#1f7a5c", os = "#5b9a85", fr = "#c2410c", ad = "#a8761b", ld = {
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
}, rs = { canMove: !1, canSelect: !1 }, hr = "A card's line joins notes and cards on its own board.", Nn = /* @__PURE__ */ new WeakMap();
function dd(e) {
const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
return t ? { kind: t[1], key: t[2] } : null;
}
function Qc(e, t, n = {}) {
const r = Un(n.scope);
let o = fe(t);
const i = n.kit, d = (s) => !!ke(s) && !i;
if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
const u = i?.layer(e) ?? (o.lanes[0]?.station ? Hl(e, sd) : void 0), f = n.chrome === !1 ? null : td(e);
let k = 1, v = 1, I = null, S = null, N = /* @__PURE__ */ new Set(), x = null, C = null;
const q = !!n.draft, L = !!n.still, l = Number(n.chromeMaxScale), y = L ? 1 : Math.min(Bn, Math.max(1, Number.isFinite(l) ? l : Bn));
let A = !!n.readOnly || q || L;
const O = !!n.answering, E = !!n.lesson, F = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)) || o.kind === "axis" && xl(o).includes(s);
let H = n.release ?? null, le = n.earlier ?? null;
const V = (s) => O && !!i?.cardOfPart && F(i.cardOfPart(o, s) ?? ""), Oe = (s) => O && co(o).has(s), _ = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
let P = A || d(o), $ = !1;
const z = /* @__PURE__ */ new Map(), ie = /* @__PURE__ */ new Map(), pe = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map(), Pe = /* @__PURE__ */ new Map();
let G = null, Z = null, Je = null, be = null, we = null;
const Qe = /* @__PURE__ */ new Map(), ct = /* @__PURE__ */ new Map(), _t = /* @__PURE__ */ new Map();
let ce = null, se = null;
function he(s, a) {
se && clearTimeout(se.timer), se = { name: s, reason: a, timer: setTimeout(() => {
se = null, $ || K(C ?? o);
}, 3e3) };
}
let ue = Promise.resolve(), Re = null, te = as(n.layout, E), ve = te;
const Ze = { ...n.style, ...E && { lesson: !0 } };
let Xe = /* @__PURE__ */ new Map(), ut = /* @__PURE__ */ new Set(), Ro = null, _e = !1, We = n.controls ?? "off", Ve = null, Yt = null;
const ai = () => en();
Rr.add(ai);
let pn = ur(1), Kn = null, Jt = null, ot = null, Yn = !1;
const ze = /* @__PURE__ */ new Map();
mt(o);
const X = n.origin ? { x: n.origin.x, y: n.origin.y } : cd(e), Jn = r ? r + ":" : "", De = (s) => Pe.get(s) ?? (Jn ? s.startsWith(Jn) ? s.slice(Jn.length) : null : s), _o = (s) => xe(s)?.kind === "column" && !/^column-q-/.test(De(s) ?? ""), xe = (s) => {
const a = De(s);
return a === null ? null : dd(a);
};
function ye(s) {
const a = Ee.get(s);
if (a) return a;
const c = Jn + s;
if (z.has(c) && !Pe.has(c) || !e.nodes.one?.(c)) return c;
const h = ua(c, (m) => !!e.nodes.one?.(m) || Pe.has(m));
return Ee.set(s, h), Pe.set(h, s), console.warn(`WORKSHOP: the slate already has a note named "${c}". It stays the slate's own; the workshop draws its note as "${h}".`), h;
}
function mn(s, a = 1) {
let c = [];
try {
c = n.avoid?.() ?? [];
} catch (h) {
console.warn("WORKSHOP: avoid threw; the note goes just beside the board", h);
}
return c.length ? Jd(s, c, a) : { x: s.x, y: s.y };
}
function ma(s) {
if (!s?.dayWidth) return s;
let a = [];
try {
a = n.avoid?.() ?? [];
} catch (p) {
console.warn("WORKSHOP: avoid threw; the plan grows as it is held", p);
}
const { width: c, height: h } = i ? i.places(o, te) : mt(o);
let m = 1 / 0;
for (const p of a)
[p.x, p.y, p.width, p.height].every(Number.isFinite) && p.x >= X.x + c && p.y < X.y + h && p.y + p.height > X.y && (m = Math.min(m, p.x - 32 - X.x));
return Number.isFinite(m) ? { ...s, maxWidth: m } : s;
}
function wa(s) {
let a = [];
try {
a = n.avoid?.() ?? [];
} catch (c) {
console.warn("WORKSHOP: avoid threw; the note stays where it was let go", c);
}
return a.some((c) => [c.x, c.y, c.width, c.height].every(Number.isFinite) && s.x < c.x + c.width && s.x + s.width > c.x && s.y < c.y + c.height && s.y + s.height > c.y);
}
function ga(s, a) {
const c = [...Nn.get(e) ?? []].filter((g) => g !== qo);
if (!c.length) return null;
const { id: h, note: m } = Ci(s, a), p = { id: h, options: m }, w = wr(o, s).some((g) => o.cards.some((b) => b.id !== s && (b.id === g.parentId || b.id === g.childId)));
for (const g of c) {
let b = null;
try {
b = g.verdict(p, a);
} catch (M) {
console.warn("WORKSHOP: another board could not say whether it takes the card", M);
}
if (b) return { board: g, ...b, reason: w ? hr : b.reason };
}
return null;
}
function ya(s, a, c, h) {
const { added: m, answer: p } = eo(a, c, "", !0), w = mn(c), g = () => {
if (!m || e.nodes.one(m.id) !== m) return;
let b;
try {
b = s.take(m, h, w);
} catch (W) {
console.warn("WORKSHOP: another board could not take the card", W);
}
if (b === "taken") return;
const M = Math.round(w.x), T = Math.round(w.y);
m.position?.(M, T, () => e.updateSelectionResizeRotate?.(), void 0, En() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [dr({ ...m.options, x: M, y: T })] });
};
!p || typeof p.then != "function" ? g() : p.then((b) => {
b === !0 && !$ && g();
}, () => {
});
}
const vt = Gl({ slate: e, kit: i, origin: X, owned: z, drawn: ie, noteId: ye, notesOf: er }), Wo = (s) => {
const a = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
!a || !z.has(a) || xe(a)?.kind !== "card" || (e.element?.removeEventListener?.("pointerover", Wo), mo().catch(() => {
}));
};
e.element?.addEventListener?.("pointerover", Wo);
let oe = null, je = null, Wt = null;
function wn(s) {
return !o.cards.find((c) => c.id === s) || $ || P || C || O && !F(s) || O && Oe(s) ? !1 : O || !rt();
}
function Qn(s, a) {
if (!wn(s)) return;
const h = z.get(ye(ae.card(s)))?.options ?? {}, m = { x: (h.width ?? 0) / 2, y: (h.height ?? 0) / 2 };
let p = null;
try {
p = (i?.chooser ?? n.chooseCandidate)?.(o, s, m, te) ?? null;
} catch (g) {
console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", g);
}
const w = oe?.cardId === s;
if (oe = { cardId: s, via: a, grab: m, evaluate: p }, je = null, Qt(), a === "tap" && !w) {
const g = o.cards.find((b) => b.id === s);
e.announce?.(`${re(g)} picked up. Tap a lit place to move it there; tap it again or press Escape to put it down.`);
}
}
function xt(s = !1) {
if (!oe) return;
const a = o.cards.find((c) => c.id === oe.cardId);
oe = null, je = null, Qt(), s && a && e.announce?.(`${re(a)} put down. It stays where it was.`);
}
function Qt() {
if ($) return;
oe && !wn(oe.cardId) && (oe = null, je = null);
const s = G?.cardId ?? Z?.cardId ?? oe?.cardId ?? null;
if (!s || x || be) {
vt.clear();
return;
}
const a = vt.now();
if (!a) {
vt.whenReady(Qt);
return;
}
a.paint({ board: o, layout: ve, cardId: s, held: G, staged: Z, armed: oe, aim: je, point: G ? gn : je?.point ?? null, zoom: no() });
}
function li(s, a, c) {
const h = vt.now();
if (!h) return !1;
const m = h.targets(s, o, ve);
return h.at(m, a) === h.at(m, c);
}
let gn = null;
function ka(s, a) {
const c = z.get(ye(ae.card(s)));
if (!c || !oe || !wn(s))
return xt(), !1;
const { grab: h, evaluate: m } = oe;
G = { cardId: s, evaluate: m, grab: h, outcome: { kind: "home" } };
const p = Xn(s, a, m);
if (p.kind === "outside" || p.kind === "home")
return G = null, xt(), !1;
oe = null, je = null;
try {
He.onEnd(c, a, { clientX: 0, clientY: 0, pointerType: "mouse" });
} finally {
G = null;
}
return K(o), !0;
}
let yn = 0;
const di = (s) => {
if (!oe || G || x || s.buttons || s.pointerType === "touch" || typeof e.clientToWorld != "function") return;
const a = { x: s.clientX, y: s.clientY };
yn || e.liesOver?.(s.target) || (yn = requestAnimationFrame(() => {
if (yn = 0, !oe || G || $) return;
const c = e.clientToWorld(a);
if (je && Math.hypot(je.point.x - c.x, je.point.y - c.y) < 3) return;
const h = ba(oe.cardId, c);
if (je && ss(je.outcome, h) && li(oe.cardId, je.point, c)) {
je.point = c;
return;
}
je = { point: c, outcome: h }, Qt();
}));
};
function ba(s, a) {
const c = G;
G = { cardId: s, evaluate: oe.evaluate, grab: oe.grab, outcome: { kind: "home" } };
try {
return Xn(s, a, oe.evaluate);
} finally {
G = c;
}
}
const ci = (s) => {
const a = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id"), c = a && z.has(a) ? xe(a) : null;
c?.kind === "card" && mo().catch(() => {
}), c?.kind === "card" && (!oe || oe.cardId !== c.key) && !G && Qn(c.key, "key");
}, ui = (s) => {
if (oe?.via !== "key") return;
const a = s.relatedTarget?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
a && z.has(a) && xe(a)?.kind === "card" || xt();
};
let zo = null;
const fi = (s) => {
if (s.key !== "Escape" || oe?.via !== "tap" || Z || G || zo === s) return;
const a = s.target, c = e.element?.ownerDocument?.body;
a && a !== c && a !== c?.parentNode && !e.element?.contains?.(a) || xt(!0);
};
e.element?.addEventListener?.("pointermove", di), e.element?.addEventListener?.("focusin", ci), e.element?.addEventListener?.("focusout", ui), e.element?.ownerDocument?.addEventListener?.("keydown", fi);
const He = {
governs(s) {
if (z.get(s.id) !== s) return null;
const a = xe(s.id)?.kind;
return a === "card" && O && Oe(xe(s.id).key) ? { canMove: !1, canEditText: !P && !C, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !P && F(xe(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !P, canEditText: !P && !C && o.kind !== "release-plan", canConnect: In() } : a === "lane" ? { canMove: !1, canEditText: !P && !C && !O } : a === "handle" && O ? V(De(s.id)) ? { canMove: !P && !C, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : rs : a === "handle" ? { canMove: !P && !C && !O, canEditText: !1, ...!te.narrow && { cursor: i ? "ew-resize" : "grab" }, ...te.narrow && { edgePan: !1 } } : rs;
},
onStart(s, a) {
const c = xe(s.id), h = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
if (c.kind === "handle") {
const w = P || C ? null : i ? i.handleDrag(o, De(s.id), h, te) : Ha(De(s.id));
return w ? (Se(), At(), se && (clearTimeout(se.timer), se = null), x = { name: De(s.id), follow: w, last: null }, !0) : !1;
}
const m = c.key;
if (P || C || !o.cards.some((w) => w.id === m) || O && !F(m)) return !1;
Se(), At();
let p = null;
try {
p = (i?.chooser ?? n.chooseCandidate)?.(o, m, h, te) ?? null;
} catch (w) {
console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", w);
}
return oe = null, je = null, gn = a, G = { cardId: m, evaluate: p, grab: h, outcome: { kind: "home" } }, K(o, { skip: m }), !0;
},
onMove(s, a) {
if (x) {
x.last = x.follow(pt(a)), K(x.last.next, { grip: x.name, layout: ma(x.last.layout) }), J(n.onPreview, x.last.next === o ? null : x.last.next);
return;
}
if (!G) return;
const c = gn;
gn = a;
const h = Xn(G.cardId, a, G.evaluate);
if (ss(h, G.outcome)) {
c && G && vt.now() && !li(G.cardId, c, a) && Qt();
return;
}
G.outcome = h;
const m = h.kind === "candidate" ? h.next : null;
K(m ?? o, { skip: G.cardId }), J(n.onPreview, m);
},
onEnd(s, a) {
if (x) {
const { follow: w, name: g } = x, b = w(pt(a));
if (x = null, J(n.onPreview, null), b.refusal) {
he(g, b.refusal), K(o), e.announce?.(b.refusal), J(n.onRefuse, { laneId: null, reason: b.refusal });
const T = b.override && is(b.override.edit);
T && Cn(T, o.cards.find((W) => W.id === T)?.laneId ?? "", b.refusal, b.override);
} else ro(b.next, {}) || K(o);
const M = tr(o, De(s.id));
return M ? { accept: !0, settle: M } : { accept: !1 };
}
if (!G) return { accept: !1 };
const { cardId: c, evaluate: h } = G, m = Xn(c, a, h), p = o.cards.find((w) => w.id === c);
if (G = null, gn = null, J(n.onPreview, null), m.kind === "candidate" && i) {
if (!ro(m.next, { cardId: c, laneId: m.laneId }, c))
return K(o, { skip: c }), { accept: !1 };
m.said && (he("card-" + c, m.said), e.announce?.(m.said));
const w = tr(o, De(s.id));
return w ? { accept: !0, settle: w } : { accept: !0 };
}
if (m.kind === "candidate") {
o = m.next, K(o, { skip: c });
const w = o.lanes.find((M) => M.id === m.laneId);
e.announce?.(`${re(p)} moved to ${w.label}. ${Mt(o, w.id)}.`);
const g = o.rank?.lane === m.laneId ? { index: ee().rankOrder(o).indexOf(c) } : {};
J(n.onChange, Ue(o), { cardId: c, laneId: m.laneId, ...g });
const b = tr(o, De(s.id));
return b ? { accept: !0, settle: b } : { accept: !0 };
}
if (m.kind === "refused") {
const w = m.override ? m.override.to ?? i?.overrideWords?.(o, m.override.edit) : void 0;
za(re(p), { cardId: c, laneId: m.laneId, reason: m.reason }, w ?? (i && m.laneId === p.laneId ? "there" : void 0));
const g = s?.id;
g && setTimeout(() => {
$ || e.effect?.(g, "shake");
}, 200), m.near && he("card-" + c, m.reason), i ? m.override && Cn(c, m.laneId, m.reason, m.override) : m.near || Cn(c, m.laneId, m.reason);
} else if (m.kind === "outside" && mr() && !rt() && !O) {
const w = go(o, c);
if (!w) {
const g = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, b = ga(c, a);
if (b?.reason)
return K(o, { skip: c }), b.board.flash(b.laneId, b.reason), e.announce?.(`${re(p)} can't go in ${b.laneLabel}. ${b.reason} It stays where it was.`), J(n.onRefuse, { cardId: c, laneId: null, reason: b.reason }), { accept: !1 };
if (b)
return ya(b.board, c, g, a), { accept: !0 };
const M = wa(g);
return eo(c, M ? mn(g) : g, M ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
}
K(o, { skip: c }), e.announce?.(w), J(n.onRefuse, { cardId: c, laneId: null, reason: w });
} else
K(o, { skip: c }), m.kind === "outside" && (e.announce?.(`${re(p)} was not dropped on a lane. It stays where it was.`), J(n.onRefuse, { cardId: c, laneId: null, reason: "" }));
return { accept: !1 };
},
onCancel(s) {
if (x) {
x = null, J(n.onPreview, null), K(o);
return;
}
const a = G && o.cards.find((c) => c.id === G.cardId);
G = null, J(n.onPreview, null), K(o, { skip: xe(s.id)?.key }), a && e.announce?.(`Move cancelled. ${re(a)} stays where it was.`);
},
placeholderOf(s) {
const a = xe(s.id);
return a?.kind !== "card" || !Oe(a.key) || _.get(a.key) ? null : to(a.key, !0) || null;
},
onTextCommit(s, a, c) {
const h = xe(s.id);
if (h?.kind === "card" && Oe(h.key)) {
if (P || C) return !1;
const D = co(o).get(h.key), B = Ki(D, a === to(h.key, !0) ? "" : a), de = _.get(h.key) ?? "";
return B === de ? (K(o), !1) : (B ? _.set(h.key, B) : _.delete(h.key), e.announce?.(B ? D.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), J(n.onChange, Ue(o), { cardId: h.key, write: { cardId: h.key, text: B } }), K(o), to(h.key));
}
if (!h || P || C || O) return !1;
const m = h.kind === "card" ? qr(o.cards.find((D) => D.id === h.key) ?? {}) : null;
m && (a = a.split(`
`).filter((D) => D.trim() !== m).join(`
`));
let p = a.replace(/\s+/g, " ").trim();
const w = h.kind === "card" ? co(o).get(h.key) : void 0;
w && (p = Ki({ ...w, private: !1 }, p));
const g = h.kind === "lane" ? o.lanes.find((D) => D.id === h.key)?.label : void 0;
g && p.endsWith("…") && g !== p && g.startsWith(p.slice(0, -1).trimEnd()) && (p = g);
const b = [], M = ke(o), T = M && h.kind === "card" ? Ke(M).renamed(o, h.key, p) : null;
T && (p = T.label, b.push(...T.edits));
const W = h.kind === "lane" ? { laneId: h.key, label: p } : { cardId: h.key, label: p };
b.unshift(h.kind === "lane" ? { kind: "rename_lane", lane: { id: h.key }, label: p } : { kind: "rename_card", card: { id: h.key }, label: p });
const Q = tt(o, b);
if ("refused" in Q) {
const { reason: D } = Q.refused;
return e.announce?.(`${c} keeps its name. ${D}`), J(n.onRefuse, { ...h.kind === "lane" ? { laneId: h.key } : { cardId: h.key }, rename: W, reason: D }), !1;
}
if (JSON.stringify(Q.workshop) === JSON.stringify(o))
return K(o), !1;
const j = h.kind === "card";
return j && e.beginHostStep?.(), o = Q.workshop, h.kind === "card" && ct.set(h.key, p), j && e.endHostStep?.(), K(o), e.announce?.(T ? Q.report.edits.map((D) => D.said).join(" ") : `${c} renamed to ${p}.`), J(n.onChange, Ue(o), { rename: W, ...i ? { edits: b } : {} }), T ? !1 : p;
},
onKeyDown(s, a) {
const c = xe(s.id);
if (P || C || G || x || a.ctrlKey || a.metaKey || a.altKey) return !1;
if (be && (be.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== be.key) && ki(), be && a.key === "Escape")
return a.preventDefault(), ki(), e.announce?.("Cancelled. Nothing changed."), !0;
if (be && a.key === "Enter") {
a.preventDefault();
const w = be.choices[be.at];
return be = null, J(n.onPreview, null), o = w.next, K(o), e.announce?.(w.done), J(n.onChange, Ue(o), { ...c?.kind === "card" ? { cardId: c.key } : {}, edits: w.edits }), !0;
}
const h = i?.keyChoices?.(o, De(s.id), a.key);
if (h) {
a.preventDefault();
const w = [], g = [];
for (const T of typeof h == "string" ? [] : h) {
const W = tt(o, T.edits);
"refused" in W ? g.push(`${T.said}: ${W.refused.reason}`) : w.push({ ...T, next: W.workshop, done: W.report.edits.map((Q) => Q.said).join(" ") });
}
if (!w.length)
return e.announce?.(typeof h == "string" ? h : g.join(" ")), !0;
const b = be && be.node === s.id ? (be.at + 1) % w.length : 0;
be = { node: s.id, key: a.key.toLowerCase(), choices: w, at: b }, K(w[b].next), J(n.onPreview, w[b].next);
const M = w.length > 1 ? ` (${b + 1} of ${w.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
return e.announce?.(`${w[b].said}${M} Enter to make it, Escape to cancel.`), !0;
}
const m = i?.keyEdit?.(o, De(s.id), { key: a.key, shiftKey: a.shiftKey });
if (m) {
a.preventDefault();
const w = tt(o, m);
if ("refused" in w) {
e.announce?.(w.refused.reason), J(n.onRefuse, { laneId: w.refused.laneId, ...c?.kind === "card" ? { cardId: c.key } : {}, reason: w.refused.reason });
const g = m.length === 1 && w.refused.overridable ? is(m[0]) : null;
g && Cn(g, o.cards.find((b) => b.id === g)?.laneId ?? "", w.refused.reason, { edit: m[0] });
} else ro(w.workshop, c?.kind === "card" ? { cardId: c.key } : {});
return !0;
}
if (c?.kind !== "card") return !1;
const p = o.cards.find((w) => w.id === c.key);
if (!p) return !1;
if (a.key === "ArrowLeft" || a.key === "ArrowRight")
return a.preventDefault(), yi(p.id, a.key === "ArrowLeft" ? -1 : 1), !0;
if ((a.key === "ArrowUp" || a.key === "ArrowDown") && o.rank?.lane === p.laneId && !gi()) {
a.preventDefault();
const w = ee().rankStep(o, p.id, a.key === "ArrowUp" ? -1 : 1);
return w.board && (o = w.board, K(o), J(n.onChange, Ue(o), { cardId: p.id, laneId: p.laneId, index: w.at })), e.announce?.(re(p) + w.said), !0;
}
if ((a.key === "ArrowUp" || a.key === "ArrowDown") && gi())
return a.preventDefault(), yi(p.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
if (Z?.cardId !== p.id) return !1;
if (a.key === "Enter") {
a.preventDefault();
const { laneId: w, next: g, spot: b } = Z;
if (Z = null, w === null)
return J(n.onPreview, null), eo(p.id, b), !0;
const M = o;
o = g, K(o), It(w), J(n.onPreview, null);
const T = o.lanes.find((W) => W.id === w);
return e.announce?.(`${re(p)} moved to ${T.label}. ${Mt(o, w)}.`), J(n.onChange, Ue(o), { cardId: p.id, laneId: w, ...i ? { edits: i.editsBetween(M, o) } : {} }), !0;
}
return a.key === "Escape" ? (a.preventDefault(), At(), e.announce?.(`Move cancelled. ${re(p)} stays where it was.`), !0) : !1;
},
onNotesReplaced() {
const s = (e.getSelectedNodes?.() ?? []).filter((a) => z.get(a.id) === a).map((a) => a.id);
Yn = s.length === 1, z.clear(), ie.clear(), pe.clear(), ze.clear(), Ee.clear(), Pe.clear(), G = null, Z = null, K(C ?? o, { animate: !1 }), s.length === 1 && (ue = ue.then(() => {
Yn = !1;
const a = z.get(s[0]);
if (!$ && a && !(e.getSelectedNodes?.() ?? []).length) {
const c = () => e.selectNodes?.([a]);
typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
}
Zt();
}));
}
}, va = He.onKeyDown;
He.onKeyDown = (s, a) => {
const c = xe(s?.id);
if (a.key === "Escape" && oe?.via === "tap" && !Z && !G && !be && !x && c?.kind === "card" && c.key === oe.cardId)
return zo = a, xt(!0), !0;
const h = va.call(He, s, a);
return h && a.key === "Escape" && (zo = a), h;
}, He.onFreeMove = (s, a) => {
if (!kn() || s.options?.isComment) return Fo();
const c = bn(a), h = vn(s), m = xn(s), p = o.lanes.filter((b) => !m && Bt(o, b.id, h) === null).map((b) => b.id), w = c && i?.noteUnder?.(o, pt(a), te);
w && (h.under = w), Vo(h, a);
const g = c ? m ?? Bt(o, c, h) : null;
we && we.noteId === s.id && we.laneId === c && we.refusal === g || (we = { noteId: s.id, laneId: c, refusal: g, open: p }, ft());
}, He.onFreeDrop = (s, a, c) => {
if (Fo(), !kn() || s.options?.isComment) return;
const h = bn(a);
if (!h) return;
const m = vn(s), p = i?.noteUnder?.(o, pt(a), te);
p && (m.under = p), Xo(m, a), Vo(m, a);
const w = o.lanes.find((b) => b.id === h), g = xn(s) ?? Bt(o, h, m);
return g ? (Se(!1), ce = { laneId: h, reason: g, timer: setTimeout(() => Se(), 1500) }, ft(), e.announce?.(`${Do(m.label)} can't go in ${w.label}. ${g}`), J(n.onRefuse, { noteId: s.id, laneId: h, reason: g }), "refused") : (Uo([{ node: s, offer: m, from: c }], h), "taken");
}, He.onFreeGroupDrop = (s, a, c) => {
if (Fo(), !kn() || s.some((g) => g.options?.isComment)) return;
const h = bn(a);
if (!h) return;
const m = o.lanes.find((g) => g.id === h), p = s.map((g) => ({ node: g, offer: Xo(vn(g), a) })), w = La(p, h);
if (w) {
Se(!1), ce = { laneId: h, reason: w, timer: setTimeout(() => Se(), 1500) }, ft(), e.announce?.(`${bi(p.map((g) => Do(g.offer.label)))} can't go in ${m.label}. ${w}`);
for (const { node: g } of p) J(n.onRefuse, { noteId: g.id, laneId: h, reason: w });
return "refused";
}
return Uo(p.map((g, b) => ({ ...g, from: c?.[b] })), h), "taken";
}, He.onFreeTextCommit = (s) => {
if (!kn() || s.options?.isComment || !e.nodes.one(s.id)) return;
const a = s.options ?? {}, c = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, h = bn(c);
if (!h) return;
const m = Xo(vn(s), c), p = o.lanes.find((W) => W.id === h), w = xn(s) ?? Bt(o, h, m);
if (!w) {
Uo([{ node: s, offer: m }], h);
return;
}
Se(!1), ce = { laneId: h, reason: w, timer: setTimeout(() => Se(), 1500) }, ft(), e.announce?.(`${Do(m.label)} can't go in ${p.label}. ${w} It is beside the board.`), J(n.onRefuse, { noteId: s.id, laneId: h, reason: w });
const { width: g } = mt(o), b = mn({ x: X.x + g + 32, y: a.y ?? X.y, width: a.width ?? 0, height: a.height ?? 0 }), M = Math.round(b.x), T = Math.round(b.y);
s.position(M, T, () => e.updateSelectionResizeRotate?.(), void 0, En() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [dr({ ...s.options, x: M, y: T })] });
}, He.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...Qe], lines: (o.lines ?? []).map((s) => ({ ...s })) }), He.onUndoRestore = (s, a) => {
if ($) return;
const c = new Map((s?.cards ?? []).map((p) => [p.id, p])), h = new Map(s?.pairs ?? []), m = (p) => Qe.get(p) ?? h.get(p) ?? p;
for (const p of a.added) {
const w = m(p), g = o.cards.find((M) => M.id === w);
if (!g || c.has(w)) continue;
o = fe({ ...o, cards: o.cards.filter((M) => M !== g), lines: nn(o.lines, w, p) }), K(o);
const b = J(n.onChange, Ue(o), { cardId: w, cardToNote: { noteId: p }, via: "undo" });
e.holdTrade?.(p, b), pr(b);
}
for (const p of a.removed) {
const w = m(p), g = c.get(w);
if (!g || o.cards.some((B) => B.id === w)) continue;
const b = (s?.lines ?? []).filter((B) => B.parentId === w || B.childId === w), M = Fr(o, g), T = {
id: w,
label: M,
...g.look ? { look: g.look } : {},
...g.asNote ? { asNote: g.asNote } : {},
...b.length ? { lines: b } : {}
}, W = [g.laneId, ...o.lanes.map((B) => B.id)].find((B) => Pn(o, B, T));
if (!W) {
e.announce?.(`${re(g)} could not go back on the board: there is no room for it.`);
continue;
}
o = Ra(Pn(o, W, T), w, s?.cards ?? []), w !== p && Qe.set(p, w), K(o);
const Q = o.cards.findIndex((B) => B.id === w), j = o.cards.slice(Q + 1).find((B) => B.laneId === W)?.id, D = J(n.onChange, Ue(o), { cardId: w, laneId: W, noteToCard: {
noteId: p,
label: M,
...g.look ? { look: g.look } : {},
...g.asNote ? { asNote: g.asNote } : {},
...j ? { before: j } : {},
...b.length ? { lines: nn(b, w, p) } : {}
}, via: "undo" });
e.holdTrade?.(p, D), pr(D);
}
for (const p of c.values()) {
const w = o.cards.find((M) => M.id === p.id);
if (!w || w.label === p.label || ct.get(p.id) !== w.label) continue;
const g = [{ kind: "rename_card", card: { id: p.id }, label: p.label }], b = tt(o, g);
"refused" in b || (o = b.workshop, ct.set(p.id, p.label), K(o), e.announce?.(`${re(w)} is called ${re(p)} again.`), J(n.onChange, Ue(o), { rename: { cardId: p.id, label: p.label }, ...i ? { edits: g } : {}, via: "undo" }));
}
Array.isArray(s?.lines) && Pa(s.lines);
};
let jo = !1;
He.onNodeAdded = (s) => {
$ || z.get(s.id) === s || (Ui(o)?.notes?.includes(s.id) && (ht.delete(s.id), queueMicrotask(() => {
$ || Promise.resolve(s.ready).then(() => {
$ || Ko(On ?? o);
}, () => {
});
})), !jo && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (jo = !0, queueMicrotask(() => {
jo = !1, $ || ft();
})));
}, He.onLine = (s, a) => {
$ || queueMicrotask(() => {
$ || $a(s, a);
});
};
const xa = e.setDragPolicy(He), qo = {
verdict(s, a) {
if (!kn()) return null;
const c = bn(a);
if (!c) return null;
const h = vn(s), m = i?.noteUnder?.(o, pt(a), te);
return m && (h.under = m), Vo(h, a), { laneId: c, laneLabel: o.lanes.find((p) => p.id === c).label, reason: xn(s) ?? Bt(o, c, h) };
},
take: (s, a, c) => He.onFreeDrop?.(s, a, c),
flash(s, a) {
$ || !o.lanes.some((c) => c.id === s) || (Se(!1), ce = { laneId: s, reason: a, timer: setTimeout(() => Se(), 1500) }, ft());
}
};
Nn.has(e) || Nn.set(e, /* @__PURE__ */ new Set()), Nn.get(e).add(qo);
const Ia = !!(n.onSelect || u || n.onRuleEdit), Aa = e.onSelectionChange?.(() => {
if (oe && !Wt) {
const s = e.getSelectedNodes?.() ?? [];
s.length && !s.some((a) => a?.id === ye(ae.card(oe.cardId))) && xt();
}
Ia && (Zt(), Ni(), We === "selected" && en());
});
let Zn = null;
const hi = (s) => {
const c = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, h = c && z.has(c) ? Ei(c) : null;
h !== Zn && (Zn = h, Ni());
};
u && e.element?.addEventListener?.("pointerover", hi);
const pi = (s) => {
if (Wt = null, s && !$ && (typeof s.button != "number" || s.button === 0)) {
const p = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, w = p && z.has(p) ? xe(p) : null;
Wt = {
pointerId: s.pointerId,
x: s.clientX,
y: s.clientY,
world: typeof e.clientToWorld == "function" ? e.clientToWorld({ x: s.clientX, y: s.clientY }) : null,
card: w?.kind === "card" ? w.key : null,
part: !!(w && w.kind !== "card" && w.kind !== "column"),
armed: oe?.cardId ?? null,
via: oe?.via ?? null
}, Wt.card && mo().catch(() => {
});
}
if (Z && At(), S && !s?.target?.closest?.("[data-board-pick]") && (S = null, qe && St(qe), queueMicrotask(Zt)), Jt = null, ot && (clearTimeout(ot), ot = null), e.liesOver?.(s?.target)) return Bo();
if (!s || $ || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
const a = new Set(o.lanes.map((p) => ye(ae.lane(p.id))));
if ((e.getSelectedNodes?.() ?? []).some((p) => !a.has(p?.id))) return;
const c = o.lanes.flatMap((p) => [ae.caption(p.id), ae.column(p.id)]).map((p) => z.get(ye(p))).filter(Boolean), h = c.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), c, { padding: 0 }) : null, m = h ? xe(h.id) : null;
m && (Jt = { pointerId: s.pointerId, laneId: m.key, x: s.clientX, y: s.clientY });
}, mi = (s) => {
const a = Wt;
if (Wt = null, a && s.pointerId === a.pointerId && Math.hypot(s.clientX - a.x, s.clientY - a.y) <= 6 && !G && !x && !$ && wi(a)) {
Jt = null, ot && (clearTimeout(ot), ot = null);
return;
}
const c = Jt;
Jt = null, !(!c || s.pointerId !== c.pointerId || Math.hypot(s.clientX - c.x, s.clientY - c.y) > 6) && (ot = setTimeout(() => {
if (ot = null, $ || G || x || !o.lanes.some((m) => m.id === c.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
const h = z.get(ye(ae.lane(c.laneId)));
h && e.selectNodes?.([h]);
}, 350));
}, Bo = () => {
Jt = null, Wt = null;
};
function wi(s) {
const a = s.armed && oe?.cardId === s.armed ? s.armed : null;
if (a && s.card === a)
return s.via === "tap" ? (xt(!0), !0) : (Qn(a, "tap"), !0);
if (a && s.world) {
const c = vt.now();
if (!c)
return vt.whenReady(() => {
oe?.cardId === a && wi(s);
}), !0;
const h = c.at(c.targets(a, o, ve), s.world);
if (s.card && h?.name !== ae.card(s.card) && wn(s.card))
return Qn(s.card, "tap"), !0;
if (s.part)
return xt(), !1;
const m = z.get(ye(ae.card(a)));
return ka(a, s.world) ? (m && setTimeout(() => {
if ($ || z.get(m.id) !== m) return;
const p = () => e.selectNodes?.([m]);
typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(p) : p();
}, 0), !0) : !1;
}
return s.card && wn(s.card) && Qn(s.card, "tap"), !1;
}
e.element?.addEventListener?.("pointerdown", pi, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", mi, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Bo, !0), Ba(), K(o, { animate: !1 });
function Xn(s, a, c) {
const h = o.cards.find((T) => T.id === s);
if (!h) return { kind: "outside" };
if (i) {
const T = pt(a), W = i.refusalAt(o, s, G?.grab ?? { x: 0, y: 0 }, T, te);
if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
const { width: Q, height: j } = mt(o), D = T.y >= 0 && T.y <= j;
if (W?.override && D && (T.x < -40 || T.x > Q + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
if (T.x < -40 || T.y < -40 || T.x > Q + 40 || T.y > j + 40) return { kind: "outside" };
let B = o;
try {
B = c?.(T) ?? o;
} catch (de) {
console.warn("WORKSHOP: the board kit's chooser threw", de);
}
return JSON.stringify(B) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: B.cards.find((de) => de.id === s)?.laneId ?? h.laneId, next: B, ...W && { said: W.reason } };
}
const m = o.lanes.map((T) => z.get(ye(ae.column(T.id)))).filter(Boolean), p = e.hitTestNodes(a, m, { padding: 6 }), w = p ? xe(p.id).key : null;
if (!w) return { kind: "outside" };
if (o.rank?.lane === w) {
const T = Sa(s, w, a);
if (w === h.laneId) return T === o ? { kind: "home" } : { kind: "candidate", laneId: w, next: T };
if (T) return { kind: "candidate", laneId: w, next: T };
}
if (w === h.laneId) return { kind: "home" };
const g = Pt(o, s, w);
if (!g) return { kind: "refused", laneId: w, reason: yt(o, s, w) ?? "That move is not available." };
if (!c) return { kind: "candidate", laneId: w, next: g };
let b = null;
try {
b = c({ x: a.x - X.x, y: a.y - X.y });
} catch (T) {
return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", T), { kind: "candidate", laneId: w, next: g };
}
const M = b?.cards.find((T) => T.id === s)?.laneId;
return !b || !M || M === h.laneId ? { kind: "home" } : { kind: "candidate", laneId: M, next: b };
}
function Sa(s, a, c) {
const h = o.cards.find((p) => p.id === s).laneId === a ? o : Pt(o, s, a), m = h && lt(o, { layout: te, rows: Yo() }).places.find((p) => p.laneId === a);
return m ? ee().rankDropped(o, h, s, pt(c).y - m.y - Ye.top - Ye.height / 2, Ye.row) : h;
}
function gi() {
return i ? !1 : new Set(lt(o, { layout: te }).places.map((s) => s.row)).size > 1;
}
function yi(s, a, c = !1) {
const h = o.cards.find((j) => j.id === s), m = ds(o, s), p = Z?.cardId === s && Z.laneId === null ? Z.side : void 0;
if (p !== void 0) {
if (c || a === p) return;
const j = p > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
if (At(), j.id === h.laneId) {
It(j.id, C ?? o), e.announce?.(`${re(h)} is back in ${j.label}.`);
return;
}
if (m.includes(j)) {
const B = Pt(o, s, j.id);
Z = { cardId: s, laneId: j.id, next: B }, K(B), It(j.id, B), J(n.onPreview, B), e.announce?.(`${re(h)} to ${j.label}: ${Mt(B, j.id)}. Press Enter to move it, Escape to cancel.`);
return;
}
const D = yt(o, s, j.id) ?? "That move is not available.";
Se(), ce = { laneId: j.id, reason: D, timer: setTimeout(() => Se(), 1500) }, K(C ?? o), It(j.id, C ?? o), e.announce?.(`${re(h)} can't move to ${j.label}. ${D}`), J(n.onRefuse, { cardId: s, laneId: j.id, reason: D });
return;
}
const w = Z?.cardId === s ? Z.laneId : h.laneId;
let g;
if (c) {
const { places: j } = lt(o, { layout: te }), D = j.find((B) => B.laneId === w);
g = j.filter((B) => B.column === D.column && (B.row - D.row) * a > 0).sort((B, de) => (B.row - de.row) * a).map((B) => o.lanes.find((de) => de.id === B.laneId));
} else {
const j = o.lanes.findIndex((D) => D.id === w);
g = a > 0 ? o.lanes.slice(j + 1) : o.lanes.slice(0, j).reverse();
}
const b = g[0] && !m.includes(g[0]) ? g[0] : null, M = b !== null && Je?.cardId === s && Je.laneId === b.id;
if (Je = null, b && !M) {
const j = yt(o, s, b.id) ?? "That move is not available.", D = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: b.id } } } : void 0;
if (!!n.confirmOverride && !P && !C && !rt() && !O && (i ? !("refused" in tt(o, [{ ...D.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : Dn(o, s, b.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
Se(), At(), ce = { laneId: b.id, reason: j, timer: setTimeout(() => Se(), 1500) }, K(C ?? o), It(b.id, C ?? o), e.announce?.(`${re(h)} can't move to ${b.label} by this board's rules. ${j} Move it anyway? Cancel, then press the arrow again to pass over it.`), Je = { cardId: s, laneId: b.id }, Cn(s, b.id, j, D);
return;
}
}
const T = g.find((j) => m.includes(j)), W = b && T ? `${re(h)} can't go in ${b.label}: ${yt(o, s, b.id) ?? "that move is not available."} ` : "";
if (Se(), !T) {
const j = g[0];
if (!j) {
if (!c && mr()) {
const B = go(o, s);
if (B) {
e.announce?.(B), J(n.onRefuse, { cardId: s, laneId: null, reason: B });
return;
}
Ca(h, a);
return;
}
e.announce?.(`${re(h)} has no lane to move to on that side.`);
return;
}
const D = yt(o, s, j.id) ?? "That move is not available.";
ce = { laneId: j.id, reason: D, timer: setTimeout(() => Se(), 1500) }, K(Z?.next ?? C ?? o), It(j.id, Z?.next ?? C ?? o), e.announce?.(`${re(h)} can't move to ${j.label}. ${D}`), J(n.onRefuse, { cardId: s, laneId: j.id, reason: D });
return;
}
if (T.id === h.laneId) {
At(), It(T.id, C ?? o), e.announce?.(`${re(h)} is back in ${T.label}.`);
return;
}
const Q = Pt(o, s, T.id);
Z = { cardId: s, laneId: T.id, next: Q }, K(Q), It(T.id, Q), J(n.onPreview, Q), e.announce?.(`${W}${re(h)} to ${T.label}: ${Mt(Q, T.id)}. Press Enter to move it, Escape to cancel.`);
}
function It(s, a = o) {
const c = i ? Fa(a, ae.column(s)) : lt(a, { layout: te, rows: Yo() }).places.find((b) => b.laneId === s), h = e.canvas?.viewbox?.();
if (!c || !h || !(h.width > 0) || !(h.height > 0)) return;
const m = 16, p = (b, M, T, W) => M + m * 2 >= W || b - m < T ? b - m - T : b + M + m > T + W ? b + M + m - (T + W) : 0, w = p(X.x + c.x, c.width, h.x, h.width), g = p(X.y + c.y, c.height, h.y, h.height);
(w || g) && e.panBy?.({ x: w, y: g });
}
function Zt() {
if (!n.onSelect || Yn) return;
const s = $ ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && z.get(s[0].id) === s[0] ? xe(s[0].id) : null;
S && s.some((w) => !N.has(w.id)) && (S = null, qe && St(qe));
const [c, h] = S ? S.split(">") : [], m = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : c && h && !a ? { path: { from: c, to: h } } : null, p = m ? JSON.stringify(m) : null;
p !== Ro && (Ro = p, J(n.onSelect, m));
}
function ki() {
be && (be = null, K(o), J(n.onPreview, null));
}
function At() {
Z && (Z = null, J(n.onPreview, null), K(C ?? o));
}
function Ca(s, a) {
const { width: c } = mt(o), h = z.get(ye(ae.card(s.id)))?.options, m = h?.width ?? 228, p = mn({
x: a > 0 ? X.x + c + 32 : X.x - m - 32,
y: h?.y ?? X.y,
width: m,
height: h?.height ?? 76
}, a), w = fs(o, s.id);
Z = { cardId: s.id, laneId: null, side: a, spot: p, next: o }, K(o), J(n.onPreview, w), e.announce?.(`${re(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
}
function rt() {
return !!(e.isReadOnly?.() || e.isCommentOnly?.());
}
function kn() {
return !$ && !P && !C && !G && !rt() && !O && mr();
}
function Fo() {
we && (we = null, $ || ft());
}
function bn(s) {
const a = o.lanes.map((h) => z.get(ye(ae.column(h.id)))).filter(Boolean), c = e.hitTestNodes(s, a, { padding: 6 });
return c ? xe(c.id)?.key ?? null : null;
}
function vn(s) {
const a = s.options ?? {}, c = Us({
backgroundColor: a.backgroundColor,
textColor: a.fontColor,
fontFamily: a.fontFamily,
fontSize: a.fontSize,
borderColor: a.borderColor,
borderWidth: a.borderWidth
}), h = String(a.text ?? ""), m = h.replace(/\s+/g, " ").trim(), p = {};
h.trim() !== m && h.length <= 4e3 && (p.text = h.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (p.shape = a.shape);
for (const g of ["width", "height"]) Number.isFinite(a[g]) && a[g] >= 10 && a[g] <= 4e3 && (p[g] = Math.round(a[g]));
if (zr(a.image)) {
p.image = { src: a.image };
for (const [g, b] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
Number.isFinite(a[b]) && a[b] >= 1 && a[b] <= 2e4 && (p.image[g] = a[b]);
}
a.link?.data && ls({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (p.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
const w = Oa(s);
return { id: s.id, label: m, ...c ? { look: c } : {}, ...Object.keys(p).length ? { asNote: p } : {}, ...w.length ? { lines: w } : {} };
}
function Oa(s) {
const a = /* @__PURE__ */ new Map(), c = (h) => typeof h == "string" && !!z.get(h) && z.get(h) === e.nodes.one(h);
for (const h of s.relationships?.getAssociations?.() ?? [])
(h.targetPoint || !c(h.childId)) && a.set(h.id, An(h));
for (const h of e.nodes?.allNodes ?? [])
if (!(h === s || c(h.id)))
for (const m of h.relationships?.getAssociations?.() ?? [])
m.childId === s.id && !m.targetPoint && a.set(m.id, An(m));
for (const h of wr(o, s.id)) a.set(h.id, h);
return [...a.values()];
}
function bi(s) {
return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
}
function La(s, a) {
for (const { node: p } of s) {
const w = xn(p);
if (w) return w;
}
const c = o.lanes.find((p) => p.id === a), h = bt(o, a);
if (c.capacity !== void 0 && !c.station && h + s.length > c.capacity) {
const p = c.capacity - h;
return p > 0 ? `It has room for ${p} more ${p === 1 ? "card" : "cards"}.` : `It already holds ${h} of ${c.capacity} ${c.capacity === 1 ? "card" : "cards"}.`;
}
let m = o;
for (const { offer: p } of s) {
const w = Bt(m, a, p);
if (w) return w;
m = Pn(m, a, p);
}
return null;
}
function xn(s) {
if (s.options?.image && !zr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
const a = s.options?.link;
return a?.data && !ls({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Ta(s) ? hr : null;
}
function Xt(s) {
return !!s && z.get(s.id) !== s && !!e.isDerivedNode?.(s);
}
function Ta(s) {
for (const a of s.relationships?.getAssociations?.() ?? [])
if (!a.targetPoint && Xt(e.nodes.one(a.childId))) return !0;
for (const a of e.nodes?.allNodes ?? [])
if (!(a === s || !Xt(a))) {
for (const c of a.relationships?.getAssociations?.() ?? []) if (c.childId === s.id && !c.targetPoint) return !0;
}
return !1;
}
const Do = (s) => s || "This note", re = (s) => vl(s) || "The empty card", vi = (s) => {
const a = String(s ?? "").toLowerCase();
return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : ld[a] ?? "shape";
}, Ho = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, xi = (s) => {
const a = s.flatMap((c) => {
const h = vi(c.asNote?.shape);
return h ? [{ card: c, word: h }] : [];
});
if (!a.length) return "";
if (s.length === 1) {
const { word: c } = a[0];
return c === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Ho(c)}: drag it off the board to get its ${c} back.`;
}
return " " + a.map(({ card: c, word: h }) => h === "shape" ? `${re(c)} had its own shape` : `${re(c)} was ${Ho(h)}`).join("; ") + ": drag a card off the board to get its shape back.";
}, Ma = (s) => {
const a = vi(s);
return a ? a === "shape" ? " It has its shape back." : ` It is ${Ho(a)} again.` : "";
};
function In() {
return !$ && !P && !C && !rt() && !O && Td(o);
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
function Ii(s, a) {
const c = { ...s };
return c.showParentArrow = a.showChildArrow ?? !0, c.showChildArrow = a.showParentArrow ?? !1, delete c.sourceAnchor, delete c.targetAnchor, a.targetAnchor && (c.sourceAnchor = a.targetAnchor), a.sourceAnchor && (c.targetAnchor = a.sourceAnchor), c;
}
function Ai(s) {
if (!s || e.nodes.one(s.id) !== s) return null;
if (z.get(s.id) === s) {
const a = xe(s.id);
return a?.kind === "card" && o.cards.some((c) => c.id === a.key) ? a.key : null;
}
return s.options?.isComment || Xt(s) ? null : s.id;
}
function Go(s, a) {
if (s.cards.some((h) => h.id === a)) {
const h = z.get(ye(ae.card(a)));
return h?.relationships && h.svgGroup ? h : null;
}
const c = e.nodes.one(a);
return c && z.get(a) !== c && !Xt(c) && c.svgGroup ? c : null;
}
function Si(s) {
const a = [];
for (const c of s) {
const h = e.nodes.one(c.parentId);
if (!h?.relationships || z.get(h.id) === h || h.relationships.hasAssociationId?.(c.id)) continue;
if (c.targetPoint) {
const w = h.relationships.addFloatingAssociation(c.targetPoint, Mn(c));
a.push({ type: "addRelationship", data: { ...w } });
continue;
}
const m = e.nodes.one(c.childId);
if (!m || z.get(m.id) === m) continue;
const p = h.relationships.addAssociation(m, Mn(c));
a.push({ type: "addRelationship", data: { ...p } });
}
return a;
}
function Ea(s) {
const a = /* @__PURE__ */ new Set();
for (const c of s.lines ?? []) {
if (c.targetPoint) {
const W = Go(s, c.parentId);
if (!W || z.get(W.id) !== W) continue;
const Q = { ...c, parentId: W.id }, j = JSON.stringify(Q);
a.add(c.id);
const D = ze.get(c.id);
if (D && D.key === j && D.holder === W && !D.other && W.relationships.hasAssociationId?.(c.id)) continue;
D && e.nodes.one(D.holder.id) === D.holder && D.holder.relationships?.removeAssociation?.(c.id), W.relationships.addFloatingAssociation(c.targetPoint, Mn(Q)), ze.set(c.id, { holder: W, other: null, swapped: !1, key: j });
continue;
}
const h = Go(s, c.parentId), m = Go(s, c.childId);
if (!h || !m || h === m) continue;
const p = z.get(h.id) !== h, w = p ? m : h, g = p ? h : m, b = p ? Ii({ ...c, parentId: w.id, childId: g.id }, c) : { ...c, parentId: w.id, childId: g.id }, M = JSON.stringify(b);
a.add(c.id);
const T = ze.get(c.id);
T && T.key === M && T.holder === w && T.other === g && w.relationships.hasAssociationId?.(c.id) || (T && e.nodes.one(T.holder.id) === T.holder && T.holder.relationships?.removeAssociation?.(c.id), w.relationships.addAssociation(g, Mn(b)), ze.set(c.id, { holder: w, other: g, swapped: p, key: M }));
}
for (const [c, h] of [...ze])
a.has(c) || (e.nodes.one(h.holder.id) === h.holder && h.holder.relationships?.hasAssociationId?.(c) && h.holder.relationships.removeAssociation(c), ze.delete(c));
}
function Vn(s) {
const a = s.parentId ? e.nodes.one(s.parentId) : null, c = s.id ?? s.childId;
!a?.relationships || !c || e.withPolicyAuthority(() => {
(a.relationships.hasAssociationId?.(c) || !s.id) && a.relationships.removeAssociation(c);
});
}
let Sn = null;
function $a(s, a) {
if (s === "addRelationship") {
if (ze.get(a?.id)?.holder.id === a?.parentId) return;
const c = !!a?.targetPoint, h = e.nodes.one(a?.parentId), m = c ? null : e.nodes.one(a?.childId), p = Ai(h), w = c ? null : Ai(m);
if (Xt(h)) return;
const g = Sn?.lineId === a?.id ? o.lines?.find((Q) => Q.id === a?.id) : void 0;
g && (Sn = null);
const b = (Q) => {
Vn(a), g && K(C ?? o), e.announce?.(Q), J(n.onRefuse, { reason: Q, laneId: null });
};
if (!In()) {
Vn(a), g && K(C ?? o);
return;
}
if (Xt(m)) return b(hr);
if (!p || !w && !c) return b(g ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
const M = c ? String(a.childId) : w;
if (g) {
const Q = o.cards.some((de) => de.id === p), j = !c && o.cards.some((de) => de.id === w);
if (!Q && !j) return zt({ remove: g.id });
const D = { ...An(a), id: g.id, parentId: p, childId: M }, B = Wn(o, D);
if (B) return b(B);
Vn(a), zt({ set: D });
return;
}
const T = ia(o, p, M, An(a)), W = Wn(o, T);
if (W) return b(W);
Vn(a), zt({ set: T });
return;
}
if (s === "removeRelationship") {
const c = [...ze].find(([m, p]) => (m === a?.id || !a?.id && p.other?.id === a?.childId) && p.holder.id === a?.parentId)?.[0];
if (!c) return;
const h = ze.get(c);
if (ze.delete(c), e.nodes.one(h.holder.id) !== h.holder || h.other && e.nodes.one(h.other.id) !== h.other || !In())
return In() || $ ? void 0 : K(C ?? o);
Sn = { lineId: c }, queueMicrotask(() => {
$ || Sn?.lineId !== c || (Sn = null, zt({ remove: c }));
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
K(C ?? o);
continue;
}
const b = An(g), M = p.swapped ? Ii({ ...b, id: w.id, parentId: w.parentId, childId: w.childId }, b) : { ...b, id: w.id, parentId: w.parentId, childId: w.childId };
JSON.stringify(Na(M)) !== JSON.stringify(w) && (ze.set(m, { ...p, key: "" }), zt({ set: M }));
}
}
function Na(s) {
return yo({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
}
function zt(s) {
const a = o.lines?.find((g) => g.id === ("set" in s ? s.set.id : s.remove)), c = "set" in s ? yo(o, s.set) : hs(o, s.remove);
if (!c || c === o) return;
e.beginHostStep?.(), o = c, e.endHostStep?.(), K(C ?? o);
const h = "set" in s ? s.set : a, m = [h.parentId, h.childId].map((g) => o.cards.find((b) => b.id === g)?.label ?? e.nodes.one(g)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), p = (g) => m[g] || (g === 1 && h.targetPoint ? "a point on the canvas" : "a note");
e.announce?.("set" in s ? a ? `The line from ${p(0)} to ${p(1)} changed.` : h.targetPoint ? `${p(0)} has a line to a point on the canvas.` : `${p(0)} is joined to ${p(1)}.` : `The line from ${p(0)} to ${p(1)} was taken away.`);
const w = J(n.onChange, Ue(o), { line: s });
pr(w, () => {
if ($ || o !== c) return;
const g = a ? yo(o, a) : "set" in s ? hs(o, s.set.id) : null;
g && (o = g, K(C ?? o));
});
}
function Pa(s) {
const a = new Map(s.map((h) => [h.id, h])), c = new Map((o.lines ?? []).map((h) => [h.id, h]));
for (const h of c.keys()) a.has(h) || zt({ remove: h });
for (const [h, m] of a)
JSON.stringify(c.get(h)) !== JSON.stringify(m) && Wn(o, m) === null && zt({ set: m });
}
function Uo(s, a) {
let c = o;
const h = /* @__PURE__ */ new Map(), m = s.map(({ node: b, offer: M, from: T }) => {
let W = M.lines;
for (const [D, B] of h) W = nn(W, D, B);
c = Pn(c, a, { ...M, ...W ? { lines: W } : {} });
const Q = c.cards[c.cards.length - 1];
Q.id !== b.id && h.set(b.id, Q.id);
const j = { ...b.options ?? {}, ...T ? { x: T.x, y: T.y } : {} };
return { node: b, card: Q, kept: j, lines: nn(W ?? [], b.id, Q.id), under: M.under, day: M.day };
});
e.beginHostStep?.(), o = c;
let p = o;
for (const { node: b, card: M } of m)
M.id !== b.id && Qe.set(b.id, M.id), _t.set(ye(ae.card(M.id)), { x: b.options?.x ?? 0, y: b.options?.y ?? 0 }), Vt(() => e.removeNode(b.id));
e.endHostStep?.(), K(o), _a(ye(ae.card(m[0].card.id)));
const w = m.length === 1 && us(o, m[0].card) === "" && m[0].card.label ? m[0].card : null;
w && Wa(ye(ae.card(w.id)), w.label);
const g = o.lanes.find((b) => b.id === a);
e.announce?.(m.length === 1 ? `${re(m[0].card)} is now a card in ${g.label}. ${Mt(o, a)}.${xi([m[0].card])}` : `${bi(m.map(({ card: b }) => re(b)))} are now cards in ${g.label}. ${Mt(o, a)}.${xi(m.map(({ card: b }) => b))}`);
for (const { node: b, card: M, kept: T, lines: W, under: Q, day: j } of m) {
const D = { cardId: M.id, laneId: a, noteToCard: {
noteId: b.id,
label: Fr(o, M),
...Q && { under: Q },
...j !== void 0 && { day: j },
...M.look ? { look: M.look } : {},
...M.asNote ? { asNote: M.asNote } : {},
...W.length ? { lines: W } : {}
} }, B = () => {
o !== p || !o.cards.some((Me) => Me.id === M.id) || (o = fe({ ...o, cards: o.cards.filter((Me) => Me.id !== M.id), lines: nn(o.lines, M.id, b.id) }), p = o, K(o));
}, de = J(n.onChange, Ue(o), D);
e.holdTrade?.(b.id, de), Oi(de, () => {
e.sendHeld?.([{ type: "onNodeDeleted", data: { id: b.id, isComment: !1 } }]);
}, () => {
if (!$) {
if (B(), !e.nodes.one(T.id)) {
e.beginHostStep?.();
const Me = Vt(() => e.addNode({ ...T }));
Me && (Me.announcedByCreator = !0), e.endHostStep?.();
const Be = nn(W, M.id, b.id).filter((Ie) => !o.cards.some((Ct) => Ct.id === Ie.parentId || Ct.id === Ie.childId));
Me?.ready?.then?.(() => {
$ || Vt(() => Si(Be));
});
}
e.announce?.(`${re(M)} could not be saved as a card. It is a note on the canvas again.`);
}
}, () => {
$ || (B(), e.keepTrade?.(b.id), e.announce?.(`Someone else put ${re(M)} on the board first.`));
});
}
}
function Ci(s, a) {
const c = o.cards.find((T) => T.id === s), h = ie.get(ye(ae.card(s))) ?? {}, m = Ds(c), p = e.nodes.one(m) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : m, w = (Ze.cornerRadius ?? 0) > 0, g = c.asNote, b = us(o, c), M = {
id: p,
x: Math.round(a.x),
y: Math.round(a.y),
width: g?.width ?? h.width ?? 228,
height: g?.height ?? h.height ?? 76,
text: b,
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
function eo(s, a, c = "", h = !1) {
const m = o.cards.find((Ie) => Ie.id === s), p = o.lanes.find((Ie) => Ie.id === m.laneId), w = o.cards.findIndex((Ie) => Ie.id === s), g = o.cards.slice(w + 1).find((Ie) => Ie.laneId === m.laneId)?.id, { id: b, note: M } = Ci(s, a), T = m.asNote, W = wr(o, s), { leave: Q } = Nd(o, s, b), j = fs(o, s, b);
e.beginHostStep?.(), o = j;
const D = o;
b !== s ? Qe.set(b, s) : Qe.delete(b);
const B = Vt(() => e.addNode(M));
B && (B.announcedByCreator = !0), e.endHostStep?.(), K(o);
const de = Promise.resolve(B?.ready).then(() => $ || !B || e.nodes.one(b) !== B ? [] : Vt(() => Si(Q))).catch(() => []);
B?.ready?.then?.(() => {
if ($ || e.nodes.one(b) !== B) return;
const Ie = () => e.selectNodes?.([B]);
typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(Ie) : Ie();
}), h || e.announce?.(`${re(m)} is now a note on the canvas.${c} ${p.label}: ${Mt(o, p.id)}.${Ma(T?.shape)}`);
const Me = () => {
e.nodes.one(b) === B && (e.beginHostStep?.(), Vt(() => e.removeNode(b)), e.endHostStep?.());
}, Be = J(n.onChange, Ue(o), { cardId: s, cardToNote: { noteId: b } });
return e.holdTrade?.(b, Be), Oi(Be, () => {
de.then((Ie) => {
B && e.nodes.one(b) === B && e.sendHeld?.([{ type: "onNodeAdded", data: { id: b, nodeOptions: dr(B.options) } }, ...Ie]);
});
}, () => {
if (!$) {
if (Me(), o === D && !o.cards.some((Ie) => Ie.id === s)) {
const Ie = {
id: s,
label: m.label,
...m.look ? { look: m.look } : {},
...m.asNote ? { asNote: m.asNote } : {},
...W.length ? { lines: W } : {}
}, Ct = Pn(o, m.laneId, Ie, g);
Ct && (o = Ct, K(o));
}
e.announce?.(`${re(m)} could not be saved as a note. It is a card again.`);
}
}, () => {
$ || (Me(), e.keepTrade?.(b), e.announce?.(`Someone else took ${re(m)} off the lanes first.`));
}), { added: B, answer: Be };
}
function Ra(s, a, c) {
const h = c.map((b) => b.id), m = h.indexOf(a), p = s.cards.find((b) => b.id === a);
if (m < 0 || !p) return s;
const w = s.cards.filter((b) => b !== p), g = w.findIndex((b) => h.indexOf(b.id) > m);
return w.splice(g < 0 ? w.length : g, 0, p), fe({ ...s, cards: w });
}
function _a(s) {
ue = ue.then(() => {
const a = z.get(s);
if ($ || !a) return;
const c = () => e.selectNodes?.([a]);
typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
});
}
function Wa(s, a) {
ue = ue.then(() => {
const c = z.get(s);
$ || P || O || !c?.editor?.startInline || c.editor.startInline({ text: a, caret: "all" });
});
}
function Vt(s) {
return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
}
function Oi(s, a, c, h) {
if (!s || typeof s.then != "function") return a();
const m = s.then((p) => {
p === !0 ? a() : p === !1 ? c() : p === "taken" && h();
}, () => c());
e.holdUntil?.(m);
}
function Cn(s, a, c, h) {
if (!n.confirmOverride || P || C || rt() || O) return;
const m = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, p = (j, D) => {
if (!h) {
const de = Dn(j, s, a, D);
return de && { next: de };
}
const B = tt(j, [{ ...h.edit, override: !0 }], { actor: { by: D.by, via: "chat" }, now: D.at });
return "refused" in B ? null : { next: B.workshop, said: B.report.edits.map((de) => de.said).join(" ") };
}, w = p(o, m);
if (!w) return;
const g = o.cards.find((j) => j.id === s), b = o.lanes.find((j) => j.id === a);
if (!g) return;
const M = w.next.cards.find((j) => j.id === s)?.override?.sentence ?? c, T = h?.to ?? (h && i?.overrideWords?.(o, h.edit));
let W;
const Q = { cardId: s, laneId: a, card: g.label, lane: b?.label ?? "", reason: M, ...T && { to: T } };
try {
W = n.confirmOverride(Q);
} catch (j) {
console.error("WORKSHOP: confirmOverride threw", j);
return;
}
Promise.resolve(W).then((j) => {
if (j !== !0 || $ || P || C || rt()) return;
const D = o.cards.find((Me) => Me.id === s), B = D && p(o, { by: J(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
if (!D || !B) {
e.announce?.(`${D ? re(D) : "That card"} can't be moved ${T ?? "to " + (b?.label ?? "there")} now.`);
return;
}
o = B.next, K(o), e.announce?.(B.said ?? `${re(D)} moved to ${b?.label ?? ""} anyway. ${M}`);
const de = o.cards.find((Me) => Me.id === s)?.laneId ?? a;
J(n.onChange, Ue(o), { cardId: s, laneId: de, override: !0, reason: M, ...h && { edits: [{ ...h.edit, override: !0 }] } });
}, () => {
});
}
function za(s, a, c) {
Se(!1), ce = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => Se(), 1500) }, K(o, { skip: a.cardId });
const h = o.lanes.find((m) => m.id === a.laneId);
e.announce?.(`${s} can't move ${c ?? "to " + (h?.label ?? "that lane")}. ${a.reason}`), J(n.onRefuse, a);
}
function Se(s = !0) {
ce && (clearTimeout(ce.timer), ce = null, s && !$ && ft());
}
function ft() {
K(G && G.outcome.kind === "candidate" ? G.outcome.next : Z?.next ?? C ?? o, { skip: G?.cardId });
}
function to(s, a = !1) {
const c = o.cards.find((h) => h.id === s)?.label ?? "";
return a ? c : _.get(s) || c;
}
const ht = /* @__PURE__ */ new Map();
function Ko(s) {
const a = Ui(s), c = new Set($ ? [] : a?.notes ?? []), h = O || P, m = a && a.after !== "answer" || s.kind === "axis" ? ee().revealDue(s, a?.after, !!H) : Ss(s), p = [];
for (const g of /* @__PURE__ */ new Set([...ht.keys(), ...c])) {
const b = e.nodes?.one?.(g);
if (!b) {
c.has(g) || ht.delete(g);
continue;
}
const M = c.has(g) ? h ? m ? 1 : 0 : 0.55 : 1, T = ht.get(g) ?? 1;
M !== T && (b.setNoteOpacity?.(M, { duration: T === 0 && M === 1 && !En() ? 420 : 0 }), T === 0 && M === 1 && p.push(String(b.options?.text ?? "").trim())), b.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", c.has(g)), c.has(g) ? ht.set(g, M) : ht.delete(g);
}
const w = p.filter(Boolean).join(" ");
w && e.announce?.("Revealed: " + w);
}
function Li(s) {
const a = er(s, Yo()), c = new Map(a.map((w) => [w.options.id, w.options]));
if (O) for (const w of co(s).keys()) {
const g = c.get(ae.card(w));
if (!g) continue;
const b = _.get(w);
if (g.text = to(w), g.textYAlign = b ? "top" : "middle", g.textXAlign = b ? "left" : "center", !b) {
g.textOpacity = 0.62;
continue;
}
delete g.textOpacity;
const M = s.cards.find((Ge) => Ge.id === w), T = s.cards.filter((Ge) => Ge.laneId === M?.laneId), W = Math.max(13, Math.min(Number(g.fontSize) || 15, ve.writeCardHeight ? 20 : 15)), Q = Number(g.width) || 0, j = Number(g.height) || 0, D = Math.max(1, Math.floor((Q - 24) / (W * 0.47))), B = b.split(/\s+/).reduce((Ge, Tn) => {
const nr = Ge[Ge.length - 1];
return nr && (nr + " " + Tn).length <= D ? Ge[Ge.length - 1] = nr + " " + Tn : Ge.push(Tn), Ge;
}, []).reduce((Ge, Tn) => Ge + Math.max(1, Math.ceil(Tn.length / D)), 0), de = Math.ceil(B * W * 1.3 + 24);
if (g.fontSize = W, de <= j || T[T.length - 1]?.id !== w) continue;
const Me = (Ge) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(Ge ?? ""))?.[1] ?? 0);
g.height = de, g.vectorPath && (g.vectorPath = dt(Q, de, Me(g.vectorPath)));
const Be = M && c.get(ae.column(M.laneId));
if (!Be) continue;
const Ie = Number(g.yPos) + de + 10, Ct = Number(Be.yPos);
Ie > Ct + Number(Be.height) && (Be.height = Ie - Ct, Be.vectorPath && (Be.vectorPath = dt(Number(Be.width), Be.height, Me(Be.vectorPath))));
}
const h = (w, g, b, M = !1) => {
const T = c.get(ae.column(w));
T && (T.borderColor = g, T.borderWidth = b, delete T.borderStyle);
const W = M && c.get(ae.lane(w));
W && (W.borderColor = g, W.borderWidth = b);
}, m = G?.cardId ?? Z?.cardId;
Xe = /* @__PURE__ */ new Map();
const p = !i?.dropTargets;
if (m) {
const w = o.cards.find((M) => M.id === m)?.laneId, g = ds(o, m);
if (!i || i.laneCues)
for (const M of g) M.id !== w && (h(M.id, os, 2), Xe.set(M.id, "open"));
if (i?.laneCues) {
for (const M of o.lanes) if (!g.includes(M)) {
const T = c.get(ae.column(M.id));
T && (T.backgroundColor = "#e9e8e2"), Xe.set(M.id, "closed");
}
}
const b = G ? G.outcome : Z?.laneId ? { kind: "candidate", laneId: Z.laneId } : null;
b?.kind === "candidate" && (p && h(b.laneId, ns, 3, !0), Xe.set(b.laneId, "over")), b?.kind === "refused" && (p && h(b.laneId, fr, 3), Xe.set(b.laneId, "refused"));
}
if (we && !m) {
for (const w of we.open) w !== we.laneId && (h(w, os, 2), Xe.set(w, "open"));
we.laneId && !we.refusal && (h(we.laneId, ns, 3, !0), Xe.set(we.laneId, "over")), we.laneId && we.refusal && (h(we.laneId, fr, 3), Xe.set(we.laneId, "refused"));
}
if (Z?.laneId === null && Z.spot) {
const w = c.get(ae.card(Z.cardId));
w && (w.xPos = Z.spot.x, w.yPos = Z.spot.y);
}
if (ce) {
Xe.set(ce.laneId, "refused"), h(ce.laneId, fr, 3, !0);
const w = c.get(ae.caption(ce.laneId));
if (w && (w.text = ce.reason, w.foregroundColor = "#b42318", !i)) {
const g = c.get(ae.column(ce.laneId));
if (g) {
w.xPos = g.xPos + 6, w.width = g.width - 12, w.height = 30;
const b = c.get(ae.lane(ce.laneId));
b && w.yPos < b.yPos + b.height && (w.yPos = b.yPos + b.height + 3), w.vectorPath = dt(w.width, 30, 0), w.backgroundColor = "transparent";
}
}
}
if (ut = /* @__PURE__ */ new Set(), C && s === C) {
const w = (b, M) => JSON.stringify(b) === JSON.stringify(M), g = (b) => {
const M = c.get(b);
M && (M.borderStyle = "dashed", M.borderColor = ad, M.borderWidth = 2, ut.add(ye(b)));
};
for (const b of s.cards) w(b, o.cards.find((M) => M.id === b.id)) || g(ae.card(b.id));
for (const b of s.lanes) w(b, o.lanes.find((M) => M.id === b.id)) || g(ae.lane(b.id));
}
for (const w of a) {
w.options.id = ye(w.options.id);
for (const g of w.relationships.associations)
g.parentId = ye(g.parentId), g.childId = ye(g.childId);
}
return a;
}
function Yo() {
return G || Z ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
}
function Ti(s, a) {
const c = s?.svgGroup?.node;
if (!c || typeof document > "u") return;
let h = [...c.children].find((m) => m.hasAttribute("data-sb-hit"));
if (!a.hitBox) {
h?.remove();
return;
}
h || (h = document.createElementNS("http://www.w3.org/2000/svg", "rect"), h.setAttribute("data-sb-hit", ""), h.setAttribute("fill", "transparent"), h.setAttribute("pointer-events", "all"), c.insertBefore(h, c.firstChild)), h.setAttribute("width", String(a.width)), h.setAttribute("height", String(a.height));
}
function K(s, a = {}) {
if ($) return;
ve = a.layout ?? te, Re = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
const c = Li(s), h = [];
let m = !1;
for (const { options: w } of c) {
const g = w.id;
if (z.has(g)) continue;
const b = _t.get(g);
_t.delete(g);
const M = b && a.animate !== !1 && !En() ? { ...w, xPos: b.x, yPos: b.y } : w, T = e.nodes.add(zl(M));
z.set(g, T), T.atBack = _o(g), ie.set(g, { ...M }), T.ready && h.push(T.ready.then(() => {
if (z.get(g) !== T) return;
T.applyGovernance?.(), Ti(T, w), _o(g) && (T.svgGroup?.back?.(), m = !0), xe(g)?.kind === "handle" && T.svgGroup?.front?.();
const W = Pi(Re?.model ?? s, g);
W && T.svgGroup?.node?.setAttribute("aria-label", W);
}).catch(() => {
}));
}
const p = Re;
ue = Promise.all([ue, ...h]).then(() => {
m && !$ && (e.keepFramesBehind?.({ list: !1 }), e.keepLinesUnderNotes?.()), !($ || Re !== p) && ja(Li(p.model), p);
}).catch((w) => console.warn("WORKSHOP: could not draw the workshop", w));
}
function ja(s, a) {
const c = new Set(s.map((m) => m.options.id)), h = e.getSelectedNodes?.() ?? [];
e.withPolicyAuthority(() => {
for (const [p, w] of [...z]) {
if (c.has(p)) continue;
for (const [b, M] of [...pe])
M.parentId !== p && M.childId !== p || (M.parent.relationships?.removeAssociation(b), pe.delete(b));
e.deselectNode?.(w), w.editor?.cancelInline?.(), z.delete(p), ie.delete(p);
const g = Pe.get(p);
g && (Pe.delete(p), Ee.delete(g)), e.nodes.remove(p);
}
for (const { options: p } of s) {
const w = p.id, g = z.get(w);
if (!g?.svgGroup) continue;
const b = ie.get(w) ?? {}, M = g.editor?.isInlineEditing?.();
(p.fontSize !== b.fontSize || p.foregroundColor !== b.foregroundColor || p.fontWeight !== b.fontWeight || p.textOpacity !== b.textOpacity || p.textYAlign !== b.textYAlign || p.textXAlign !== b.textXAlign) && (g.options.fontSize = p.fontSize, g.options.fontColor = p.foregroundColor, g.options.fontWeight = p.fontWeight, p.textOpacity !== b.textOpacity && (g.options.textOpacity = p.textOpacity ?? 1), p.textYAlign !== b.textYAlign && (g.options.textYAlign = p.textYAlign), p.textXAlign !== b.textXAlign && (g.options.textXAlign = p.textXAlign ?? "center"), g.applyTextStyle?.()), (p.width !== b.width || p.height !== b.height || p.vectorPath && p.vectorPath !== b.vectorPath) && (p.vectorPath ? (g.options.width = p.width, g.options.height = p.height, g.setShape?.(g.options.shape, p.vectorPath), _o(w) && g.toBack?.(!1)) : g.setSize?.(p.width, p.height)), p.text !== b.text && !M && g.setText?.(p.text), p.backgroundColor !== b.backgroundColor && g.setColors?.(p.backgroundColor), (p.borderColor !== b.borderColor || p.borderWidth !== b.borderWidth || p.borderStyle !== b.borderStyle) && (g.options.borderColor = p.borderColor, g.options.borderWidth = p.borderWidth, g.options.borderStyle = p.borderStyle, g.applyBorder?.());
const T = p.xPos !== b.xPos || p.yPos !== b.yPos || Math.abs((g.options.x ?? 0) - p.xPos) > 0.5 || Math.abs((g.options.y ?? 0) - p.yPos) > 0.5;
if (w !== (a.skip && ye(ae.card(a.skip))) && w !== (a.grip && ye(a.grip)) && T) {
const j = a.animate && !En() ? 180 : 0, D = h.includes(g) ? () => {
!$ && z.get(w) === g && (e.getSelectedNodes?.() ?? []).includes(g) && e.updateSelectionResizeRotate?.();
} : void 0;
D && j && h.length === 1 && g.resizeRotate?.disable?.(), g.position(p.xPos, p.yPos, D, void 0, j);
}
const W = Pi(a.model, w);
W && g.svgGroup.node.getAttribute("aria-label") !== W && g.svgGroup.node.setAttribute("aria-label", W), ut.has(w) ? g.svgGroup.node.setAttribute("data-workshop-proposed", "") : g.svgGroup.node.removeAttribute("data-workshop-proposed"), g.svgGroup.node.toggleAttribute?.("data-workshop-focused", _e), g.svgGroup.node.toggleAttribute?.("data-workshop-draft", q);
const Q = xe(w);
if (Q?.kind === "column") {
const j = Xe.get(Q.key);
j ? g.svgGroup.node.setAttribute("data-workshop-drop", j) : g.svgGroup.node.removeAttribute("data-workshop-drop");
}
Q?.kind === "handle" && g.svgGroup.front?.(), Ti(g, p), ie.set(w, { ...p });
}
const m = /* @__PURE__ */ new Map();
for (const p of s) for (const w of p.relationships.associations) m.set(w.id, w);
for (const [p, w] of [...pe])
m.has(p) && z.get(w.parentId) === w.parent && z.get(w.childId) === w.child || (w.parent.relationships?.removeAssociation(p), pe.delete(p));
for (const [p, w] of m) {
if (pe.has(p)) continue;
const g = z.get(w.parentId), b = z.get(w.childId);
!g?.relationships || !b?.svgGroup || (g.relationships.addAssociation(b, Mn(w)), pe.set(p, { parentId: w.parentId, childId: w.childId, parent: g, child: b }));
}
Ea(a.model);
}), St(a.model), Qt(), On = a.model, Qo(), Ko(a.model), e.notifyNodeChanged?.();
}
let On = null;
function Ln() {
return !!ve.narrow || ve.lanesPerRow === 1;
}
function Jo() {
let s;
try {
s = Yd(o, {}, i).width;
} catch {
s = void 0;
}
return { layout: ve, focused: _e, draft: q, scale: k, tagScale: v, narrow: Ln(), room: s, ...E && { lesson: E } };
}
function Mi() {
if (y === 1) return [1, 1];
const s = no(), a = Math.min(y, Er(s));
return [a, Math.round(wo(s, Ln() && !q, a) * 20) / 20];
}
function Qo() {
if (!f || $) return;
[k, v] = Mi();
const s = On ?? o, a = i ? i.places(s, ve) : lt(s, { layout: ve }), c = i || s.lanes[0]?.station ? void 0 : a.places;
let h = null;
for (const w of z.values()) {
const g = w.svgGroup?.node;
g?.parentNode && (!h || g.compareDocumentPosition(h) & 4) && (h = g);
}
f.draw({
board: s,
scope: r,
origin: X,
size: { width: a.width, height: a.height },
...Jo(),
places: c,
under: h,
maxScale: y,
...n.onFocusDone && { onDone: () => J(n.onFocusDone) }
});
const m = i ? Nl(a.parts, a.width, a.height).places : void 0;
Yt = { places: c?.map((w) => ({ ...w, ...pa(s, w, Ze) })) ?? m, width: a.width, height: a.height }, en();
}
function qa() {
return ($ ? [] : e.getSelectedNodes?.() ?? []).some((a) => z.get(a.id) === a);
}
function en() {
const s = Fs, a = On ?? o;
if (!!!(s && Yt && !$ && !P && !q && !L && !C && !O && We !== "off" && (We === "always" || _e || qa()))) {
Ve?.remove(), Ve = null;
return;
}
let h;
try {
h = s.controls(a, Yt, { scale: Math.min(2, k), finger: Ln() });
} catch {
h = [];
}
Ve ? Ve.update(h, X) : Ve = s.draw(e, r ?? "main", h, {
origin: X,
announce: (m) => e.announce?.(m),
onRuleEdit: (m, p) => {
if ($ || P || !n.onRuleEdit) return !1;
const w = J(n.onRuleEdit, m, p);
return w instanceof Promise ? w.then(Boolean, () => !1) : !!w;
}
});
}
function Ba() {
const s = e.canvas?.node, a = Mi;
if ([k, v] = a(), y === 1 || !f || !s || typeof MutationObserver > "u") return;
let c = null;
const h = new MutationObserver(() => {
c && clearTimeout(c), c = setTimeout(() => {
c = null;
const [m, p] = a();
$ || m === k && p === v || (k = m, v = p, Qo());
}, 120);
});
h.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), I = () => {
h.disconnect(), c && clearTimeout(c);
};
}
let qe = null;
function Ei(s) {
const a = xe(s);
return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, De(s)) ?? null : null;
}
function $i() {
if (x) return i?.cardOfPart?.(o, x.name) ?? null;
if (G) return G.cardId;
if (Zn) return Zn;
const s = $ ? [] : e.getSelectedNodes?.() ?? [];
return s.length === 1 && z.get(s[0].id) === s[0] ? Ei(s[0].id) : null;
}
let Zo = null;
function Ni() {
$ || !u || !qe || $i() !== Zo && St(qe);
}
function St(s) {
if (u) {
qe = s, Zo = $i();
const a = o.lanes.map((m) => z.get(ye(ae.column(m.id)))?.svgGroup?.node).reduce((m, p) => p && (!m || m.compareDocumentPosition(p) & 4) ? p : m, null), c = e.canvas?.viewbox?.(), h = c && [c.x, c.y, c.width, c.height].every(Number.isFinite) ? { x: c.x - X.x, y: c.y - X.y, width: c.width, height: c.height } : null;
u.draw(o, s === o ? null : s, {
origin: X,
layout: ve,
above: a,
view: h,
announce: (m) => e.announce?.(m),
focus: Zo,
boardFocused: _e,
picked: S,
onPick: Ga,
gripSize: pn,
release: H,
earlier: le,
answering: O,
clamp: x?.last?.clampedReason ? { name: x.name, text: x.last.clampedReason } : G?.outcome.kind === "candidate" && G.outcome.said ? { name: "card-" + G.cardId, text: G.outcome.said } : !x && se ? { name: se.name, text: se.reason } : null,
refused: !!x?.last?.refusal || !x && !!se,
onUnlink: (m, p) => {
if (P || C || G || x || rt()) return;
const w = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: p }, to: { id: m } } : { kind: "unlink_tasks", card: { id: m }, waitsOn: { id: p } }, g = tt(o, [w]);
"refused" in g ? e.announce?.(g.refused.reason) : ro(g.workshop, o.lanes[0]?.station ? { laneId: p } : { cardId: m });
}
});
}
}
function pt(s) {
return { x: s.x - X.x, y: s.y - X.y };
}
function Xo(s, a) {
const c = i?.noteDay?.(o, pt(a), ve);
return typeof c == "number" && Number.isFinite(c) && (s.day = c), s;
}
function Vo(s, a) {
const c = i?.noteCell?.(o, pt(a), ve);
return c ? s.cell = c : delete s.cell, s;
}
function mt(s) {
return i ? i.places(s, ve) : { ...lt(s, { layout: te }), parts: [] };
}
function Fa(s, a) {
const c = i.places(s, ve).parts.find((h) => h.name === a);
return c ? { x: c.x, y: c.y, width: c.width, height: c.height } : void 0;
}
function no() {
try {
const s = e.getZoom?.();
return typeof s == "number" && s > 0 ? s : 1;
} catch {
return 1;
}
}
function Da() {
Kn?.(), Kn = null, pn = ur(no());
const s = e.canvas?.node;
if (!oo() || !s || typeof MutationObserver > "u") return;
let a = null;
const c = () => {
if (a = null, $ || !oo()) return;
if (x || G) {
a = setTimeout(c, 250);
return;
}
const m = ur(no());
Math.abs(m - pn) < 2 || (pn = m, K(C ?? o));
}, h = new MutationObserver(() => {
a && clearTimeout(a), a = setTimeout(c, 200);
});
h.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), Kn = () => {
h.disconnect(), a && clearTimeout(a);
};
}
function oo() {
return !i && !!o.lanes[0]?.station && _e && !P && !C && !rt();
}
function Ha(s) {
const a = zs(s);
if (!a || !oo()) return null;
const c = o;
return (h) => {
const m = nd(c, h), p = rd(c, a, a.kind === "link" && m === a.from ? null : m);
return p.next ? { next: p.next } : { next: c, clampedReason: p.refusal, refusal: p.refusal };
};
}
function Ga(s) {
if ($ || _e) return;
const a = e.getSelectedNodes?.() ?? [];
N = new Set(a.map((p) => p.id)), S = s, a.length && e.clearSelection?.(), qe && St(qe), Zt();
const [c, h] = s.split(">"), m = (p) => o.lanes.find((w) => w.id === p)?.label ?? p;
e.announce?.(`Path from ${m(c)} to ${m(h)}. A map's paths stay as they are; change this board to edit them.`);
}
function er(s, a) {
if (!i) {
const c = Kd(s, { native: !0, origin: X, rows: a, layout: te, style: Ze }).nodes;
return oo() ? [...c, ...Bs(o, X, pn)] : c;
}
return i.notes(s, ve, X, Ze);
}
function ro(s, a, c) {
const h = i ? i.editsBetween(o, s) : id(o, s);
if (!h.length) return !1;
const m = tt(o, h);
return "refused" in m ? (e.announce?.(m.refused.reason), J(n.onRefuse, { ...a, laneId: m.refused.laneId, reason: m.refused.reason }), !1) : (o = m.workshop, K(o, { skip: c }), e.announce?.(m.report.edits.map((p) => p.said).join(" ")), J(n.onChange, Ue(o), { ...a, edits: h }), !0);
}
function Pi(s, a) {
const c = xe(a);
if (c?.kind === "lane" || c?.kind === "caption") {
if (c.kind === "caption" && s.lanes.some((m) => m.station)) return null;
const h = s.lanes.find((m) => m.id === c.key);
return h ? `${h.label}, ${Mt(s, h.id)}` : null;
}
if (c?.kind === "card") {
const h = s.cards.find((w) => w.id === c.key), m = h && i?.cardName?.(s, h.id);
if (m) return m;
const p = h && s.lanes.find((w) => w.id === h.laneId);
return h && p ? `${h.label || "Empty card"}, in ${p.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
}
return c?.kind === "handle" ? i ? i.label?.(s, De(a)) ?? null : od(s, De(a)) : null;
}
function tr(s, a) {
const c = er(s).find((h) => h.options.id === a)?.options;
return c ? { x: c.xPos, y: c.yPos } : null;
}
function jt() {
(G || x) && e.cancelGovernedDrag?.("host"), G = null, x = null, Z && (Z = null, J(n.onPreview, null)), Se(!1);
}
return {
toCanvas(s) {
if ($ || P || rt() || O) return "This workshop is view-only here.";
if (!o.cards.some((p) => p.id === s)) return "That card is no longer on the board.";
const a = go(o, s);
if (a) return a;
Z && At(), C && (jt(), C = null, K(o), e.refreshGovernance?.());
const { width: c } = mt(o), h = z.get(ye(ae.card(s)))?.options, m = o.cards.find((p) => p.id === s);
return eo(s, mn({
x: X.x + c + 32,
y: h?.y ?? X.y,
width: m?.asNote?.width ?? h?.width ?? 228,
height: m?.asNote?.height ?? h?.height ?? 76
})), null;
},
get value() {
return o;
},
get origin() {
return { ...X };
},
get layout() {
return { ...te };
},
get bounds() {
const { width: s, height: a } = mt(o);
return { x: X.x, y: X.y, width: s, height: a };
},
get frame() {
const { width: s, height: a } = mt(o);
if (!f) return { x: X.x, y: X.y, width: s, height: a };
const c = $r(o, { width: s, height: a }, { ...Jo(), scale: 1, tagScale: wo(1, Ln() && !q) });
return { x: X.x + c.x, y: X.y + c.y, width: c.width, height: c.height };
},
frameAt(s) {
const { width: a, height: c } = mt(o);
if (!f) return { x: X.x, y: X.y, width: a, height: c };
const h = Math.min(y, Er(s)), m = $r(o, { width: a, height: c }, { ...Jo(), scale: h, tagScale: y === 1 ? 1 : Math.round(wo(s, Ln() && !q, h) * 20) / 20 });
return { x: X.x + m.x, y: X.y + m.y, width: m.width, height: m.height };
},
get focused() {
return _e;
},
setRelease(s) {
$ || (H = s ?? null, Ko(On ?? o), qe && St(qe));
},
setEarlier(s) {
$ || (le = s ?? null, qe && St(qe));
},
setFocused(s) {
if ($) return;
const a = _e;
_e = !!s;
for (const c of z.values()) c.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", _e);
a !== _e && (S && (S = null, queueMicrotask(Zt)), !i && o.lanes[0]?.station ? (jt(), Da(), K(C ?? o)) : qe && St(qe), Qo());
},
pulse() {
return !$ && !!f?.pulse();
},
get written() {
return Object.fromEntries(_);
},
setControls(s) {
$ || (We = s === "always" || s === "selected" ? s : "off", en());
},
setLayout(s) {
if ($) throw new Error("This workshop has been detached.");
const a = as(s, E);
i ? i.places(o, a) : lt(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(te) && (jt(), te = a, K(C ?? o));
},
whenDrawn: () => ue,
update(s) {
if ($) throw new Error("This workshop has been detached.");
const a = fe(s);
jt(), o = a;
const c = P;
P = A || d(o), K(C ?? o), P !== c && e.refreshGovernance?.();
},
preview(s) {
if ($) throw new Error("This workshop has been detached.");
const a = s ? fe(s) : null;
jt(), C = a, en(), K(C ?? o), e.refreshGovernance?.();
},
refuse(s, a) {
const c = o.lanes.find((h) => h.id === s);
$ || !c || (Se(!1), ce = { laneId: s, reason: a, timer: setTimeout(() => Se(), 1500) }, ft(), e.announce?.(`${c.label}: ${a}`));
},
setReadOnly(s) {
A = !!s;
const a = A || d(o);
$ || P === a || (jt(), P = a, en(), K(C ?? o), e.refreshGovernance?.());
},
destroy() {
if (!$) {
jt(), $ = !0, Nn.get(e)?.delete(qo), Kn?.(), I?.(), f?.destroy(), Rr.delete(ai), Ve?.remove(), Ve = null, se && clearTimeout(se.timer), e.element?.removeEventListener?.("pointerdown", pi, !0), e.element?.removeEventListener?.("pointermove", di), e.element?.removeEventListener?.("focusin", ci), e.element?.removeEventListener?.("focusout", ui), e.element?.ownerDocument?.removeEventListener?.("keydown", fi), yn && cancelAnimationFrame(yn), oe = null, vt.destroy(), e.element?.removeEventListener?.("pointerover", Wo), ot && clearTimeout(ot), e.element?.ownerDocument?.removeEventListener?.("pointerup", mi, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Bo, !0), Aa?.();
for (const [s, a] of ht) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
for (const s of ht.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
ht.clear(), u && e.element?.removeEventListener?.("pointerover", hi), e.withPolicyAuthority(() => {
for (const [s, a] of ze) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
for (const [s, a] of pe) a.parent.relationships?.removeAssociation(s);
for (const [s, a] of z)
e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
}), pe.clear(), ze.clear(), z.clear(), ie.clear(), Ee.clear(), Pe.clear(), xa(), u?.destroy(), Yn = !1, Zt(), e.notifyNodeChanged?.();
}
}
};
}
function Ue(e) {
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
function pr(e, t, n) {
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
function cd(e) {
const t = e.nodes?.allNodes ?? [];
if (!t.length) return { x: 40, y: 40 };
let n = -1 / 0, r = 1 / 0;
for (const o of t)
n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
return { x: Math.round(n + 80), y: Math.round(r) };
}
function ud(e) {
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
const fd = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Zc = (e, t) => ee().axisFraction(e, t);
function ke(e) {
return fd.includes(e.kind) ? e.kind : void 0;
}
function Ne(e) {
if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
return e;
}
function nt(e, t = 80) {
if (typeof e != "string" || !e.trim() || e.trim().length > t)
throw new Error(`Labels must contain 1 to ${t} characters.`);
if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
return e.trim();
}
function hd(e) {
if (e == null) return "";
if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
const t = Mo(e);
if (t.length > 80) throw new Error("A card holds up to 80 characters.");
return t;
}
function Mo(e) {
return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function ho(e) {
const t = ke(e);
return t ? Ke(t).cards[0] : Ys;
}
const Eo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function _r(e) {
if (typeof e != "string" || !Eo.test(e)) throw new Error("A line names its notes by their ids.");
return e;
}
function Ds(e) {
return e.noteId ?? e.id;
}
function $o(e) {
const t = Mo(String(e ?? ""));
if (t.length <= 80) return t;
const n = t.slice(0, 79), r = n.lastIndexOf(" ");
return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function Hs(e) {
const t = Ne(e);
let n;
try {
n = new URL(nt(t.src, 2048));
} catch {
throw new Error("Use a full HTTPS address for the image.");
}
if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
throw new Error("Use an HTTPS image address without sign-in details.");
return { src: n.href, alt: nt(t.alt, 240) };
}
function et(e) {
if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
throw new Error("IDs must be short alphanumeric slugs.");
return e;
}
const Gs = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, pd = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function Wr(e) {
const t = Ne(e), n = {}, r = (i) => {
if (typeof i != "string" || !Gs.test(i)) throw new Error("Use a color such as #f0f0f0 for a card.");
return i;
}, o = (i, d, u) => {
if (typeof i != "number" || !Number.isFinite(i) || i < d || i > u) throw new Error("A card size is out of range.");
return i;
};
if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
if (typeof t.fontFamily != "string" || !pd.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
n.fontFamily = t.fontFamily;
}
return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function Us(e) {
const t = {};
for (const [n, r] of Object.entries(e ?? {}))
if (r !== void 0)
try {
Wr({ [n]: r }) && (t[n] = r);
} catch {
}
return Wr(t);
}
function zr(e) {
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
return !!So({ link: e });
} catch {
return !1;
}
}
function So(e) {
const t = Ne(e), n = {};
if (t.text !== void 0) {
if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
n.text = r;
}
if (t.image !== void 0) {
const r = Ne(t.image);
if (!zr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
const un = 96, md = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, wd = ["solid", "dashed", "dotted"], gd = 1e7;
function fn(e) {
const t = Ne(e);
if (typeof t.id != "string" || !md.test(t.id)) throw new Error("A line needs a short id.");
const n = { id: t.id, parentId: _r(t.parentId), childId: _r(t.childId) };
if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
const r = (o, i, d) => {
const u = t[o];
if (u != null) {
if (typeof u != "number" || !Number.isFinite(u) || u < i || u > d) throw new Error("A line's look is out of range.");
n[o] = u;
}
};
if (t.lineColor !== void 0 && t.lineColor !== null) {
if (typeof t.lineColor != "string" || !Gs.test(t.lineColor)) throw new Error("Use a color such as #666666 for a line.");
n.lineColor = t.lineColor;
}
if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
if (!wd.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
const o = Ne(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= gd;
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
function yd(e, t) {
if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
const n = e.map(fn).map((r) => Ks(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
if (Et(n.map((r) => r.id), "line ID"), n.length > un) throw new Error(`A workshop holds up to ${un} lines.`);
return n;
}
function Ks(e, t) {
if (!e.targetPoint || !t.has(e.childId)) return e;
const { targetPoint: n, ...r } = e;
return r;
}
function Et(e, t) {
if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function ei({ lanes: e, presentationOrder: t }) {
if (t === void 0) return e.slice();
if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
throw new Error("Presentation order must include every lane exactly once.");
return Array.from(t, (n) => {
const r = e.find((o) => o.id === n);
if (!r) throw new Error("Presentation order refers to an unknown lane.");
return r;
});
}
function kd(e) {
return (e.signals ?? []).map((t) => {
const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
});
}
const ln = (e) => "lane-" + e, kt = (e) => "card-" + e, Co = (e) => "image-" + e;
function Xc(e, t = {}) {
const n = kd(e), r = ae.of(t.scope);
return ei(e).map((o) => {
const i = e.cards.filter((f) => f.laneId === o.id), d = n.filter((f) => f.laneId === o.id), u = [r.lane(o.id)];
return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...u, ...i.map((f) => r.card(f.id))] };
});
}
const ti = 5, Ys = 24, Oo = 3;
function bd(e, t, n) {
if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
const r = e, o = (d, u) => typeof d == "string" && d.trim().length > 0 && d.length <= u && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : vd(r.was);
if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function vd(e) {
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
function fe(e) {
const t = Ne(e);
if (t.version !== 1) throw new Error("Unsupported workshop version.");
if (t.kind !== void 0 && t.kind !== "release-plan" && !ke(t)) throw new Error("Unsupported workshop kind.");
const n = t.kind === "release-plan", r = ke(t), o = r ? Ke(r) : void 0, i = { id: et }, d = nt(t.title, 120), u = t.quiz !== void 0 && t.quiz !== null, f = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), k = u && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
if (!Array.isArray(t.lanes) || t.lanes.length < (f ? 1 : 2) || t.lanes.length > (k ? qi.slots + 1 : ti + (u ? 1 : 0)))
throw new Error(u ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
const v = o?.cards ?? [Ys, "A workshop supports up to 24 cards."];
if (!Array.isArray(t.cards) || t.cards.length > v[0]) throw new Error(v[1]);
const I = t.lanes.map((L) => {
const l = Ne(L), y = { id: et(l.id), label: nt(l.label) };
if (l.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
if (l.capacity !== void 0) {
const A = n ? 576 : 24;
if (typeof l.capacity != "number" || !Number.isInteger(l.capacity) || l.capacity < 1 || l.capacity > A)
throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
y.capacity = l.capacity;
}
if (o?.readLane?.(l, y, i), l.station !== void 0) {
const A = Ne(l.station), O = k ? qi.columns : Oo, E = (H, le = Oo) => {
if (typeof H != "number" || !Number.isInteger(H) || H < 0 || H >= le)
throw new Error("Use map coordinates from 0 to " + (le - 1) + ".");
return H;
};
if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
const F = A.next.map(et);
Et(F, "onward stop"), y.station = { column: E(A.column, O), row: E(A.row), next: F, outcome: nt(A.outcome, 160) }, A.image !== void 0 && (y.station.image = Hs(A.image));
}
return y;
}), S = I.map((L) => L.id);
Et(S, "lane ID");
const N = t.weigh === void 0 ? void 0 : xd(t.weigh, S, !!(n || r || t.experience !== void 0 || I.some((L) => L.station)));
if (r && I.some((L) => L.station)) throw new Error("A business board has no map stations.");
if ((n || I.some((L) => L.station)) && !t.cards.length)
throw new Error("Maps and release plans need at least one card.");
if (I.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
throw new Error("A map needs at least one token.");
if (I.some((L) => L.station)) {
if (!I.every((L) => L.station)) throw new Error("Give every station on the map a position.");
Et(I.map((L) => L.station.column + "," + L.station.row), "map position");
for (const L of I)
if (L.station.next.some((l) => l === L.id || !S.includes(l))) throw new Error("Connect each stop to another station on this map.");
}
const x = t.cards.map((L) => {
const l = Ne(L), y = { id: et(l.id), label: r ? nt(l.label) : hd(l.label), laneId: et(l.laneId) };
if (!S.includes(y.laneId)) throw new Error("Card refers to an unknown lane.");
if (l.override !== void 0) {
if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
y.override = bd(l.override, S, y.laneId);
}
if (l.allowedLaneIds !== void 0) {
if (!Array.isArray(l.allowedLaneIds) || l.allowedLaneIds.length > I.length) throw new Error("Invalid allowed lanes.");
if (y.allowedLaneIds = l.allowedLaneIds.map(et), Et(y.allowedLaneIds, "allowed lane"), !y.allowedLaneIds.includes(y.laneId) && !y.override || !y.allowedLaneIds.every((A) => S.includes(A)))
throw new Error("Allowed lanes must exist and include the starting lane.");
}
if (l.look !== void 0) {
const A = Wr(l.look);
A && (y.look = A);
}
if (l.asNote !== void 0) {
const A = So(l.asNote);
A && (y.asNote = A);
}
if (l.noteId !== void 0 && l.noteId !== y.id && (y.noteId = _r(l.noteId)), l.free !== void 0) {
if (l.free !== !0 || !I.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
y.free = !0;
}
if (o?.readCard(l, y, i), !r && t.rank !== void 0 && t.rank !== null && l.order !== void 0 && (y.order = ee().readRankKey(l.order)), N && l.points !== void 0 && (y.points = Id(l.points)), n) {
if (typeof l.points != "number" || !Number.isInteger(l.points) || l.points < 1 || l.points > 24)
throw new Error("Give each feature 1 to 24 effort points.");
if (y.points = l.points, l.dependsOn !== void 0) {
if (!Array.isArray(l.dependsOn) || l.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
y.dependsOn = l.dependsOn.map(et), Et(y.dependsOn, "dependency");
}
}
return y;
});
Et(x.map((L) => L.id), "card ID");
const C = { version: 1, title: d, lanes: I, cards: x };
if (N && (C.weigh = N), t.experience !== void 0) {
const L = Ne(t.experience);
if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
throw new Error("Unsupported workshop experience.");
C.experience = { version: 1, kind: L.kind };
}
if (t.signals !== void 0) {
if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
C.signals = t.signals.map((L) => {
const l = Ne(L), y = et(l.cardId), A = et(l.laneId);
if (!x.some((O) => O.id === y) || !S.includes(A))
throw new Error("Each placement outcome must refer to a card and lane on this board.");
return {
id: et(l.id),
label: nt(l.label),
cardId: y,
laneId: A,
whenPresent: nt(l.whenPresent, 160),
whenAbsent: nt(l.whenAbsent, 160)
};
}), Et(C.signals.map((L) => L.id), "placement outcome ID");
}
if (t.lines !== void 0 && !r) {
const L = yd(t.lines, new Set(x.map((l) => l.id)));
L.length && (C.lines = L);
}
if (t.presentationOrder !== void 0) {
if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
C.presentationOrder = ei({ lanes: I, presentationOrder: t.presentationOrder }).map((L) => L.id);
}
if (t.quiz !== void 0 && t.quiz !== null) {
const L = r === "nest" && t.nest?.layout === "tree";
if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
C.quiz = yl(t.quiz, S, x.map((l) => l.id));
}
if (t.rank !== void 0 && t.rank !== null && (C.rank = ee().readRank(t.rank, S, C.quiz?.tray, !!(n || r || t.experience !== void 0 || I.some((L) => L.station)))), C.quiz?.questions.some((L) => L.lanes.length < 2) && !C.rank && r !== "nest")
throw new Error("Question " + (C.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
if (t.truth !== void 0 && t.truth !== null && (C.truth = ee().readTruth(t.truth, C)), t.tally !== void 0 && t.tally !== null) {
const L = C.rank && t.tally.as === "rank";
C.tally = L ? ee().readRankTally(t.tally, x.map((l) => l.id)) : As(t.tally, S);
}
const q = ud(t.callout);
if (q && (C.callout = q), t.behaviour !== void 0) {
const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
C.behaviour = Fe().validate(t.behaviour, { ...C, ...L, kind: t.kind });
}
if (t.appearance !== void 0) {
const L = Ka(t.appearance, Ya({ lanes: I, kind: t.kind, nest: t.nest }));
L && (C.appearance = L);
}
if (t.look === "studio" && (C.look = "studio"), C.rank?.top !== void 0 && ee().checkRankTop(C), n)
return C.kind = "release-plan", Za(C), C;
if (r && o) {
C.kind = r, o.readBoard(t, C, i);
const L = o.validate(C);
if (L) throw new Error(L);
return C;
}
for (const L of I)
if (bt({ cards: x.filter((l) => !l.override) }, L.id) > (L.capacity ?? 1 / 0))
throw new Error(`Lane "${L.label}" exceeds its capacity.`);
return C;
}
function bt(e, t) {
return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function xd(e, t, n) {
if (n) throw new Error("Only a board of plain columns weighs one column against another.");
const r = Ne(e), o = (d) => {
const u = et(d);
if (!t.includes(u)) throw new Error("A board weighs two of its own columns.");
return u;
}, i = { for: o(r.for), against: o(r.against) };
if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
return i;
}
function Id(e) {
if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > qn) throw new Error("A card weighs from 1 to " + qn + ".");
return e;
}
const Js = 65536;
function Vc(e) {
const t = JSON.stringify(fe(e)), n = "#" + new URLSearchParams({ model: t }).toString();
if (n.length > Js) throw new Error("This workshop is too large to open from a link.");
return n;
}
function eu(e) {
if (e.length > Js) throw new Error("This workshop is too large to open from a link.");
const t = new URLSearchParams(e.slice(1)), n = t.get("model");
if (!e.startsWith("#") || !n || Array.from(t.keys()).length !== 1)
throw new Error("This link needs one workshop model.");
let r;
try {
r = JSON.parse(n);
} catch {
throw new Error("This link contains unreadable workshop data.");
}
return fe(r);
}
function ni(e, t, n) {
const r = ke(e);
return r ? Ke(r).planMove(e, t, n) : void 0;
}
function Lo(e, t) {
if (ke(e)) return e.lanes.filter((r) => ni(e, t.id, r.id));
if (e.kind === "release-plan") return e.lanes.filter((r) => Hn(e, t, r.id) !== null);
const n = e.lanes.find((r) => r.id === t.laneId)?.station;
return n && t.free ? e.lanes : n && bs(e, t) ? e.lanes.filter((r) => r.id === t.laneId || bt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && bt(e, r.id) < (r.capacity ?? 1 / 0));
}
function jr(e, t, n) {
const r = e.cards.find((d) => d.id === t), o = ni(e, t, n);
if (o !== void 0) {
if (!o) throw new Error("Move is unavailable.");
return o;
}
if (r && e.kind === "release-plan") {
const d = Hn(e, r, n);
if (!d) throw new Error("Move is unavailable.");
return d;
}
if (!r || !Lo(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
if (r.laneId === n) return e;
const i = { ...e, cards: e.cards.map((d) => d === r ? No({ ...r, laneId: n }) : d) };
return e.rank?.lane === n ? ee().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? ee().rankRemove(i, t, n) : i;
}
function Ad(e, t, n) {
if (!t.cards.find((u) => u.id === n)?.override) return t;
const o = { ...t, cards: t.cards.map((u) => u.id === n ? No(u) : u) };
let i = !1;
try {
fe(o);
} catch {
i = !0;
}
const d = ke(e);
return !i && d && (i = Ke(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in Fe().check(e, o)), i ? t : o;
}
function No(e) {
if (!e.override) return e;
const { override: t, ...n } = e;
return n;
}
function Pt(e, t, n) {
const r = oi(e, t, n);
if (!r || r === e) return r;
const o = Ad(e, r, t);
return e.behaviour && "refused" in Fe().check(e, o) ? null : o;
}
function Sd(e) {
return e.kind !== "release-plan" && !e.experience;
}
function tu(e, t) {
return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Cd(e, t) {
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
return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || Pt(e, t, n) || Dn(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : yt(e, t, n) ?? "That move is not available.";
}
function Qs(e) {
return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Od(e, t, n, r) {
return { ...Qs(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function Dn(e, t, n, r) {
const o = e.cards.find((k) => k.id === t);
if (!o || o.laneId === n || !e.lanes.some((k) => k.id === n) || !Sd(e) || Pt(e, t, n)) return null;
const i = yt(e, t, n) ?? "That move is not available.", d = oi(e, t, n), u = d && d !== e ? d : ke(e) ? { ...e, cards: [...e.cards.filter((k) => k.id !== t), o] } : e, f = Od(o, i, r);
try {
return fe({ ...u, cards: u.cards.map((k) => k.id === t ? { ...No(k), laneId: n, override: f } : k) });
} catch {
return null;
}
}
function iu(e, t, n) {
const r = new Map(e.cards.map((i) => [i.id, i]));
if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
const o = t.cards.map((i) => {
const d = r.get(i.id), u = No(i);
if (!d) return u;
const f = d.laneId !== i.laneId, k = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
if (!f && !k) return d.override ? { ...u, override: d.override } : u;
if (!i.override) return u;
if (f && !k) {
const x = Dn(e, i.id, i.laneId, n)?.cards.find((C) => C.id === i.id)?.override;
return x ? { ...u, override: x } : u;
}
const v = e.kind === "launch-plan" || e.kind === "hiring-plan", I = ke(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : v ? [
{ kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
] : [];
if (!I.length) return u;
const S = tt(e, I, { actor: { by: Qs(n).by, via: "chat" }, now: n.at }), N = "refused" in S ? void 0 : S.workshop.cards.find((x) => x.id === i.id);
return N?.override && N.laneId === i.laneId && (N.lag ?? 0) === (i.lag ?? 0) && N.duration === i.duration && (N.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: N.override } : u;
});
return { ...t, cards: o };
}
const Ld = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function qr(e) {
if (!e.override) return null;
const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Ld[t.getMonth()] + " " + t.getDate();
return "Moved anyway by " + e.override.by + n;
}
function oi(e, t, n) {
const r = e.cards.find((d) => d.id === t);
if (!r || !e.lanes.some((d) => d.id === n)) return null;
if (r.laneId === n) return e;
if (e.kind === "release-plan") return Hn(e, r, n);
const o = ni(e, t, n);
if (o !== void 0) return o;
const i = Qd(e, t, n);
return i || (n === "prototype" && Kt(e) === "customer-interviews" ? null : Lo(e, r).some((d) => d.id === n) ? jr(e, t, n) : null);
}
function ds(e, t) {
return e.lanes.filter((n) => Pt(e, t, n.id) !== null);
}
function yt(e, t, n) {
const r = oi(e, t, n);
if (r !== null) {
const I = r === e || !e.behaviour ? null : Fe().check(e, r);
return I && "refused" in I ? I.refused.sentence : null;
}
const o = e.cards.find((I) => I.id === t), i = e.lanes.find((I) => I.id === n);
if (!o || !i) return "That move is not available.";
const d = ke(e), u = d && Ke(d).refusal;
if (u) return u(e, t, n);
const f = `This card can't go in ${i.label}.`;
if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return f;
if (e.kind === "release-plan") {
if (i.capacity === void 0) return f;
const I = Gt(e, n), S = { ...e, lanes: e.lanes.map((x) => x === i ? { id: i.id, label: i.label } : x) }, N = Hn(S, o, n);
return N ? `Needs ${Gt(N, n) - I} points. It already holds ${I} of ${i.capacity} points.` : f;
}
const k = e.lanes.find((I) => I.id === o.laneId);
if (k?.station && !bs(e, o) && !k.station.next.includes(n)) return `${i.label} can't be reached from ${k.label}.`;
const v = bt(e, n);
if (i.capacity !== void 0 && v >= i.capacity && !(k?.station && o.free)) {
const I = k?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
return `It already holds ${v} of ${i.capacity} ${I}.`;
}
return f;
}
function mr(e) {
return !0;
}
function Td(e) {
return !e.kind && !e.lanes.some((t) => t.station) && !Kt(e);
}
function Md(e) {
const t = Kt(e);
return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Ed(e) {
const t = Mo(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const $d = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function hn(e, t) {
const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
return typeof t == "string" && $d.test(t) && !n.has(t) ? t : Gn(e, "card");
}
function Bt(e, t, n) {
const r = e.lanes.find((u) => u.id === t);
if (!r) return "That lane is no longer on the board.";
const o = Md(e);
if (o) return o;
if (e.kind === "release-plan")
return e.cards.length >= ho(e) ? `This board is at its size limit of ${ho(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : ta(e, t, n) ? null : yt(ea(e, t, n), hn(e, n.id), t);
if (ke(e)) {
if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
const u = na(e, t, n);
return typeof u == "string" ? u : cs(e, u);
}
if (e.cards.length >= ho(e)) return `This board is at its size limit of ${ho(e)} cards. Remove a card to make room.`;
const i = e.lanes.some((u) => u.station);
if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
const d = bt(e, t);
if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
if (n.lines !== void 0) {
const u = Xs(n.lines);
if (!u) return "A line of this note can't be joined to a card.";
const f = new Set((e.lines ?? []).map((k) => k.id));
if ((e.lines?.length ?? 0) + u.filter((k) => !f.has(k.id)).length > un)
return `A workshop holds up to ${un} lines.`;
}
return cs(e, { ...e, cards: [...e.cards, { id: hn(e, n.id), label: $o(ri(n) || Ut(e)), laneId: t }] });
}
function cs(e, t) {
if (!e.behaviour) return null;
const n = Fe().check(e, t);
return "refused" in n ? n.refused.sentence : null;
}
function Zs(e) {
try {
return e && typeof e == "object" ? Us(e) : void 0;
} catch {
return;
}
}
function Br(e) {
if (!e || typeof e != "object" || Array.isArray(e)) return;
const t = {};
for (const [n, r] of Object.entries(e))
try {
So({ [n]: r }) && (t[n] = r);
} catch {
}
return Object.keys(t).length ? So(t) : void 0;
}
function Xs(e) {
const t = Array.isArray(e) ? e : [e], n = [];
for (const r of t) {
let o = null;
try {
o = fn(r);
} catch {
const i = (u) => {
const { id: f, parentId: k, childId: v, targetPoint: I } = Ne(r);
return fn({ id: f, parentId: k, childId: v, ...u ? { targetPoint: I } : {} });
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
function Po(e, t, n) {
return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function nn(e, t, n) {
return e && e.map((r) => Po(r, t, n));
}
function Vs(e, t) {
const n = new Map(t.map((r) => [r.id, r]));
return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function Pn(e, t, n, r) {
if (Bt(e, t, n) !== null) return null;
if (e.kind === "release-plan") return ta(e, t, n, r);
if (ke(e)) {
const q = na(e, t, n), L = q.cards[q.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((y) => y.id === r && y.laneId === t);
return l < 0 ? q : { ...q, cards: [...e.cards.slice(0, l), L, ...e.cards.slice(l)] };
}
const o = Zs(n.look), i = ri(n), d = i || Ut(e);
let u = Br(n.asNote);
i || (u = { ...u, text: "" }), d.length > 80 && u?.text === void 0 && d.length <= 4e3 && (u = { ...u, text: d });
const f = hn(e, n.id), k = f !== n.id && typeof n.id == "string" && Eo.test(n.id) ? n.id : void 0, v = e.lanes.some((q) => q.station), I = e.weigh && !u?.text ? Rl(d) : void 0, S = {
id: f,
label: $o(I?.weight ? I.label : d),
laneId: t,
...I?.weight ? { points: I.weight } : {},
...o ? { look: o } : {},
...u ? { asNote: u } : {},
...k ? { noteId: k } : {},
...v ? { free: !0 } : {}
}, N = r === void 0 ? -1 : e.cards.findIndex((q) => q.id === r && q.laneId === t), x = N < 0 ? [...e.cards, S] : [...e.cards.slice(0, N), S, ...e.cards.slice(N)], C = n.lines === void 0 ? void 0 : Vs(e, Xs(n.lines).map((q) => Po(q, n.id, S.id)));
return fe({ ...e, cards: x, ...C ? { lines: C } : {} });
}
function ea(e, t, n, r) {
const { label: o, points: i } = Ed(typeof n.label == "string" ? n.label : ""), d = hn(e, n.id), u = d !== n.id && typeof n.id == "string" && Eo.test(n.id) ? n.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, k = r === void 0 ? -1 : e.cards.findIndex((v) => v.id === r && v.laneId === t);
return { ...e, cards: k < 0 ? [...e.cards, f] : [...e.cards.slice(0, k), f, ...e.cards.slice(k)] };
}
function ta(e, t, n, r) {
const o = ea(e, t, n, r), i = hn(e, n.id), d = o.cards.find((f) => f.id === i);
if (d.laneId === t) return fe(o);
const u = Hn(o, d, t);
return u ? fe(u) : null;
}
function na(e, t, n) {
const r = ri(n), o = Ke(ke(e)).fromNote(e, r, Ut(e, n.under), n);
if (typeof o == "string") return o;
const i = tt(e, [{
kind: "add_card",
lane: { id: t },
...o,
...n.under && { under: { id: n.under } },
...n.cell && { row: n.cell.row, col: n.cell.col }
}]);
if ("refused" in i) return i.refused.reason;
const d = i.workshop.cards, u = hn(e, n.id), f = u !== n.id && typeof n.id == "string" && Eo.test(n.id) ? n.id : void 0, k = Zs(n.look), v = r ? Br(n.asNote) : { ...Br(n.asNote), text: "" };
d[d.length - 1] = {
...d[d.length - 1],
id: u,
...f ? { noteId: f } : {},
...k ? { look: k } : {},
...v ? { asNote: v } : {}
};
const I = Ke(ke(e));
return typeof n.day == "number" && Number.isFinite(n.day) && I.landNote ? I.landNote(i.workshop, u, n.day) : i.workshop;
}
function ri(e) {
return typeof e?.label == "string" ? Mo(e.label) : "";
}
function us(e, t) {
const n = t.asNote?.text;
return n === "" && (t.label === Ut(e, t.parentId) || t.label === Ut(e)) ? "" : n !== void 0 && n !== "" && $o(n) === t.label ? n : Fr(e, t);
}
function oa(e, t) {
if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
if (e.weigh && t.points !== void 0) {
const i = qr(t);
return t.label + `
weight ` + t.points + (i ? `
` + i : "");
}
const n = ke(e), r = qr(t), o = n ? Ke(n).cardText(e, t) : e.rank ? ee().rankCardText(e, t, t.label) : t.label;
return r ? o + `
` + r : o;
}
function Fr(e, t) {
if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
const n = ke(e);
return n ? Ke(n).noteText(e, t) : t.label;
}
function go(e, t) {
const n = e.cards.find((r) => r.id === t);
if (!n) return "That card is no longer on the board.";
if (Kt(e)) return "This card stays on the board.";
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
function fs(e, t, n = ra(e, t)) {
if (go(e, t) !== null) return null;
const r = e.cards.filter((i) => i.id !== t).map((i) => {
if (!i.dependsOn?.includes(t)) return i;
const d = { ...i, dependsOn: i.dependsOn.filter((u) => u !== t) };
return d.dependsOn.length || delete d.dependsOn, d;
}), o = e.lines?.map((i) => Po(i, t, n));
return fe({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Nd(e, t, n = ra(e, t)) {
const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => Po(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function ra(e, t) {
const n = e.cards.find((r) => r.id === t);
return n ? Ds(n) : t;
}
function wr(e, t) {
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
return n = Ks(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= un ? `A workshop holds up to ${un} lines.` : null;
}
const Pd = "Lines join the cards of a lane workshop to notes and to each other.";
function yo(e, t) {
return Wn(e, t) !== null ? null : fe({ ...e, lines: Vs(e, [fn(t)]) });
}
function hs(e, t) {
return (e.lines ?? []).some((n) => n.id === t) ? fe({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function ia(e, t, n, r = {}) {
const o = new Set((e.lines ?? []).map((d) => d.id));
let i = `${t}->${n}`;
for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
return fn({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Rd(e, t) {
const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function sa(e, t) {
return aa(e, t, !1);
}
function Mt(e, t) {
return aa(e, t, !0);
}
function aa(e, t, n) {
const r = e.lanes.find((x) => x.id === t);
if (!r) return "";
if (e.kind === "release-plan") {
const x = Gt(e, t);
return r.capacity ? x + (n ? " of " : " / ") + r.capacity + " points" : x + " points";
}
const o = ke(e);
if (o) return Ke(o).caption(e, t);
const i = Zd(e, t);
if (i) return "$" + i.amount + " · " + i.description;
const d = e.rank && ee().rankLaneCaption(e, t, e.behaviour ? Fe().laneLimit(e, t) : r.capacity, n);
if (typeof d == "string") return d;
const u = Cl(e, t, n);
if (u !== null) return u;
const f = e.cards.filter((x) => x.laneId === t).length, k = e.behaviour ? Fe().laneLimit(e, t) : r.capacity, v = bt(e, t), I = (x) => x + (x === 1 ? " card" : " cards");
if (n) {
const x = ps(e, t) ? ", weighing " + Sr(e, t) : "";
return k !== void 0 && v !== f ? v + " of " + k + " · " + I(f - v) + x : (k !== void 0 ? f + " of " + k : I(f)) + x;
}
const S = k !== void 0 && v !== f ? v + " / " + k + " · +" + (f - v) : k !== void 0 ? f + " / " + k : String(f);
if (!ps(e, t)) return S;
const N = (e.weigh.for === t ? "+" : "−") + Sr(e, t);
return k !== void 0 ? S + " · " + N : N;
}
const ps = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function _d(e, t) {
const n = e.lanes.find((o) => o.id === t);
if (!n || n.station || ke(e) || e.kind === "release-plan") return !1;
const r = e.behaviour ? Fe().laneLimit(e, t) : n.capacity;
return r !== void 0 && bt(e, t) >= r;
}
const Ye = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, at = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function la(e, t = Ye, n = 28, r) {
const { pitch: o, row: i, top: d } = t, u = !!e.lanes[0].station, f = e.lanes.map((I) => e.cards.filter((S) => S.laneId === I.id).length), k = d + Math.max(1, ...r ?? f) * i + 36, v = e.lanes.map((I, S) => ({
x: u ? I.station.column * (o + n) : S * o,
y: u ? I.station.row * k : 0
}));
return {
points: v,
width: Math.max(...v.map((I) => I.x)) + o,
height: Math.max(...v.map((I, S) => I.y + d + (u ? Math.max(1, f[S]) : f[S] + 1) * i))
};
}
const su = (e) => ({ ...e, look: "studio" });
function au() {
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
function da(e) {
const t = fe(e);
if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
return t;
}
function Wd(e, t) {
const n = da(e), r = Gn(n, "lane");
return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), fe(n);
}
function zd(e, t, n) {
const r = da(e);
return r.cards.push({
id: Gn(r, "card"),
label: n.label,
laneId: t,
...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
}), fe(r);
}
function lu() {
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
function ms(e, t, n) {
const r = fe(e);
if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
const o = r.lanes.find((v) => v.id === t);
if (!o?.station) throw new Error("Choose a station on this map.");
if (r.lanes.length >= ti) throw new Error("A map can have up to five stations.");
const i = nt(n?.label), d = nt(n?.outcome, 160), u = Gn(r, "station");
let f, k = 1 / 0;
for (let v = 0; v < Oo; v++)
for (let I = 0; I < Oo; I++) {
if (r.lanes.some((N) => N.station.column === I && N.station.row === v)) continue;
const S = Math.abs(o.station.column - I) + Math.abs(o.station.row - v);
S < k && (k = S, f = { column: I, row: v });
}
if (!f) throw new Error("There is no free station position.");
return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...f, next: [], outcome: d, ...n.image === void 0 ? {} : { image: Hs(n.image) } } }), r.presentationOrder?.push(u), r;
}
const du = {
version: 1,
title: "Can the last train meet the shuttle?",
lanes: [
{ id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
{ id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
{ id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
{ id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
],
cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, Dr = (e) => "caption-" + e, an = (e) => "column-" + e, ws = "rules-board";
function Un(e) {
if (!(e == null || e === "main")) {
if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
return e;
}
}
function cu(e, t) {
const n = Un(t);
return n ? n + ":" + e : e;
}
const ae = {
lane: ln,
card: kt,
image: Co,
caption: Dr,
column: an,
rules: ws,
of(e) {
const t = Un(e), n = (r) => t ? t + ":" + r : r;
return {
lane: (r) => n(ln(r)),
card: (r) => n(kt(r)),
image: (r) => n(Co(r)),
caption: (r) => n(Dr(r)),
column: (r) => n(an(r)),
rules: n(ws)
};
}
};
function ca(e, t) {
if (!t) return;
const n = (r) => t + ":" + r;
for (const r of e) {
r.options.id = n(r.options.id);
for (const o of r.relationships.associations)
o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
}
}
function ua(e, t) {
let n = 2;
for (; t(`${e}--${n}`); ) n++;
return `${e}--${n}`;
}
function dt(e, t, n) {
const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function gs(e, t) {
const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
return "#" + n(1) + n(3) + n(5);
}
const fa = 152, Hr = fa + 12, jd = 12;
function qd(e, t) {
const n = e?.lanesPerRow;
if (n === void 0) return t;
if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
return Math.min(n, t);
}
function Bd(e) {
const t = e?.laneWidth;
if (t === void 0) return Ye.pitch;
if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
return Math.round(t);
}
function ha(e) {
const t = e?.writeCardHeight;
if (t === void 0) return 0;
if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
return Math.round(t);
}
function ii(e) {
const t = /* @__PURE__ */ new Set();
for (const n of e.behaviour?.rules ?? []) {
const r = n;
r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
}
return t;
}
function Fd(e, t, n, r = ii(e)) {
return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - Ye.height) : 0;
}
function lt(e, t = {}) {
const n = fe(e), { row: r, top: o } = Ye, i = !!n.lanes[0].station, d = i ? Ye.pitch : Bd(t.layout), u = i ? 0 : ha(t.layout), f = ii(n), k = n.lanes.map((L) => n.cards.filter((l) => l.laneId === L.id).length), { rows: v } = t, I = Array.isArray(v) ? v : void 0, S = (L) => Math.max(k[L], (I ? I[L] : v) ?? 0), N = n.lanes.some((L) => L.station?.image), x = qd(t.layout, n.lanes.length), C = (L) => !!t.layout?.lesson && n.quiz?.tray === n.lanes[L].id && S(L) === 0, q = [];
if (i) {
const { points: L } = la(n, void 0, void 0, I);
n.lanes.forEach((l, y) => q.push({
laneId: l.id,
x: L[y].x,
y: L[y].y + (N ? l.station.row * Hr : 0),
width: d,
height: o + (l.station.image ? Hr : 0) + Math.max(C(y) ? 0 : 1, S(y)) * r,
column: l.station.column,
row: l.station.row
}));
} else {
let L = 0;
for (let l = 0; l < n.lanes.length; l += x) {
const y = n.lanes.slice(l, l + x), A = y.map((E, F) => l + F).filter((E) => !C(E)), O = A.length ? o + (Math.max(...A.map(S)) + 1) * r + Math.max(0, ...y.map((E) => Fd(n, E.id, u, f))) : o + 12;
y.forEach((E, F) => q.push({ laneId: E.id, x: F * d, y: L, width: d, height: C(l + F) ? o + 12 : O, column: F, row: l / x })), L += O + jd;
}
}
return n.look && ee().layUnder(n, q, S, I, x), { places: q, width: Math.max(...q.map((L) => L.x + L.width)), height: Math.max(...q.map((L) => L.y + L.height)) };
}
function pa(e, t, n = {}) {
const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? Ft.fontSize) - 1), o = sa(e, t.laneId), i = t.head ?? (t.width ?? Ye.pitch) - 16, d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24), u = Os(e), f = n.laneNames === "wrap", k = Ml(r);
if (e.look && u && !f) return ee().laneHeaderStudio(t.x, t.y, d, i, k);
const { label: v, counter: I } = f ? $l(t.x, t.y, d, i, k, Hd(e, n, i)) : Ls(t.x, t.y, d, i, k, u);
return { label: v, value: I };
}
const Dd = Ye.top - 6 - 4;
function Hd(e, t, n) {
const r = t.laneFontSize ?? (t.fontSize ?? Ft.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => Ts(d.label, r, o))));
return i > 1 ? Math.min(Dd, Math.ceil(i * r * 1.3 + 10)) : Nt;
}
const Gd = 4;
function Ud(e, t) {
const { pitch: n, width: r, row: o, height: i, top: d } = Ye, u = t.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: k } = lt(e, t), v = t.style ?? {}, I = v.textColor ?? Ft.fontColor, S = v.borderColor ?? Ft.borderColor, N = v.borderWidth ?? Ft.borderWidth, x = v.cornerRadius ?? 0, C = v.fontSize ?? Ft.fontSize, q = v.laneFontSize ?? C + 2, L = v.captionFontSize ?? Math.max(11, C - 1), l = f ? 0 : ha(t.layout), y = ii(e), A = [], O = /* @__PURE__ */ new Map(), E = Object.fromEntries(Object.entries({
backgroundColor: v.backgroundColor,
textColor: v.textColor,
fontFamily: v.fontFamily,
borderColor: v.borderColor,
borderWidth: v.borderWidth,
cornerRadius: v.cornerRadius
}).filter(([, _]) => _ !== void 0));
E.backgroundColor && !E.borderColor && (E.borderColor = Ar(E.backgroundColor) ?? Gi.borderColor);
const F = (_) => {
const P = { options: {
shapeHint: "rectangle",
vectorPath: dt(_.width, _.height, x),
foregroundColor: I,
borderColor: S,
borderWidth: N,
...v.fontFamily ? { fontFamily: v.fontFamily } : {},
..._
}, relationships: { associations: [] } };
return A.push(P), P;
};
e.lanes.forEach((_, P) => {
const $ = k[P], z = u.x + $.x, ie = u.y + $.y, pe = _.station?.image, Ee = f ? n : $.width, Pe = Ee - 16;
F({
id: an(_.id),
text: "",
name: _.label,
xPos: z + 2,
yPos: ie,
width: Ee - 4,
height: $.height,
vectorPath: dt(Ee - 4, $.height, x ? x + 2 : 0),
backgroundColor: f ? "#fcf9ed" : gs(at[P % at.length], 0.6),
borderColor: f ? "#a8b5aa" : gs(at[P % at.length], 0.1),
borderWidth: 1,
...f ? { borderStyle: "dashed" } : {}
});
const G = f ? null : pa(e, $, v), Z = G?.label ?? { x: z + 8 - u.x, y: ie + 6 - u.y, width: Pe, height: 58 }, Je = f && e.truth ? ee().pipelineCaption(e, _.id) : "", be = !!v.lesson && !!Je, we = lr(Je && !be ? _.label + `
` + Je : _.label, q, Z.width - 16, Z.height - 8);
F({
id: ln(_.id),
text: we.text,
name: _.label,
xPos: u.x + Z.x,
yPos: u.y + Z.y,
width: Z.width,
height: Z.height,
backgroundColor: at[P % at.length],
fontSize: we.fontSize
});
const Qe = f ? be ? Je : "" : sa(e, _.id), ct = Math.ceil(L * 1.3 * Gd + 12), _t = be ? Rn(Je, L, n - 20, ct - 8) : L, ce = be ? { x: z + 2 - u.x, y: ie + $.height + 10 - u.y, width: n - 4, height: ct } : G?.value ?? { x: z + 8 - u.x, y: ie + 68 - u.y, width: Pe, height: 22 };
F({
id: Dr(_.id),
text: Qe,
name: _.label,
xPos: u.x + ce.x,
yPos: u.y + ce.y,
width: ce.width,
height: ce.height,
vectorPath: dt(ce.width, ce.height, f ? 0 : Math.round(ce.height / 2)),
backgroundColor: f ? "transparent" : _d(e, _.id) ? at[P % at.length] : "rgba(255,255,255,0.72)",
borderWidth: 0,
fontSize: _t
}), pe && A.push({ options: {
id: Co(_.id),
name: pe.alt,
text: "",
xPos: z + 8,
yPos: ie + d,
width: r,
height: fa,
shapeHint: "rectangle",
image: pe.src,
borderWidth: 0
}, relationships: { associations: [] } });
let se = 0;
e.cards.filter((he) => he.laneId === _.id).forEach((he, ue) => {
const Re = oa(e, he), te = l > i && y.has(he.id), ve = f ? r - 20 : Pe, Ze = f ? i - 6 : te ? l : i, Xe = se;
te && (se += l - i);
const ut = f && !he.free, _e = !ut && !he.look && !v.card && !v.plainCards ? { ...Gi, ...E } : v.card, We = ut ? {} : { ..._e, ...he.look }, Ve = ut ? x : _e?.cornerRadius ?? x, Yt = ut || he.look ? void 0 : _e?.effect;
O.set(kt(he.id), Ve), F({
id: kt(he.id),
text: Re,
name: he.label,
xPos: z + (f ? 18 : 8),
yPos: ie + d + (pe ? Hr : 0) + ue * o + Xe,
width: ve,
height: Ze,
...Ve !== x ? { vectorPath: dt(ve, Ze, Ve) } : {},
backgroundColor: ut ? "#ffda75" : We.backgroundColor ?? v.backgroundColor ?? Ft.backgroundColor,
...We.textColor ? { foregroundColor: We.textColor } : {},
...We.fontFamily ? { fontFamily: We.fontFamily } : {},
...We.borderColor ? { borderColor: We.borderColor } : {},
...We.borderWidth !== void 0 ? { borderWidth: We.borderWidth } : {},
...Yt ? { filters: { vect: Yt } } : {},
...te ? { textInset: { left: 0.025, right: 0.025, top: 18 / Ze, bottom: 12 / Ze } } : {},
fontSize: Rn(Re, We.fontSize ?? C, ve - 16, Ze - 8)
});
});
});
const H = (_) => ({ fill: _.backgroundColor, line: _.borderColor, lineWidth: _.borderWidth, fontSize: _.fontSize }), le = (_, P) => {
if (!/^lane-/.test(_.id) || !P.fontSize || P.fontSize === _.fontSize) return;
const $ = lr(String(_.name ?? _.text ?? ""), P.fontSize, _.width - 16, _.height - 8);
P.fontSize = $.fontSize, _.text = $.text;
}, V = (_, P) => Object.assign(
_,
{ backgroundColor: P.fill, borderColor: P.line, borderWidth: P.lineWidth, fontSize: P.fontSize },
P.weight && { fontWeight: P.weight },
P.ink && { foregroundColor: P.ink }
);
if (e.appearance) for (const { options: _ } of A) {
const P = Ja(e.appearance, _.id, { ...H(_), height: _.height });
P.height !== _.height && (_.vectorPath = dt(_.width, P.height, O.get(_.id) ?? v.card?.cornerRadius ?? x), P.fontSize = Rn(String(_.text ?? ""), P.fontSize ?? C, _.width - 16, P.height - 8)), le(_, P), V(_, P).height = P.height;
}
if (e.look && ee().studioColumns(A, e, k, v, q, Os(e), { box: dt, fitName: lr, cardEdge: Ar }), v.lesson) for (const { options: _ } of A) {
const P = _.id;
if (/^column-/.test(P) && e.quiz?.tray === P.slice(7) && !e.cards.some((z) => z.laneId === e.quiz.tray) && Object.assign(_, { borderStyle: "dashed", backgroundColor: "transparent" }), !/^(lane|caption)-/.test(P)) continue;
if (f && /^caption-/.test(P)) {
const z = Ri(e.appearance, "lane-" + P.slice(8), { fill: "transparent" });
String(_.text ?? "").trim() && Object.assign(_, { backgroundColor: "transparent", borderWidth: 0, textYAlign: "top" }, z.ink && { foregroundColor: z.ink });
continue;
}
const $ = Ri(e.appearance, P, H(_), String(_.text ?? ""));
f && /^lane-/.test(P) ? $.fontSize = _.fontSize : le(_, $), V(_, $), /^lane-/.test(P) && v.headerFontFamily && (_.fontFamily = v.headerFontFamily);
}
if (f && e.truth?.t === "slots") {
const _ = ee().pipelineMarks(e);
for (const { options: P } of A) {
const $ = /^card-/.test(P.id) ? P.id.slice(5) : null;
if (!$ || _[$] === void 0) continue;
const z = _[$] ? cn.right : cn.wrong, ie = z.icon + " " + String(P.text ?? "");
Object.assign(P, {
borderColor: z.borderColor,
borderWidth: z.borderWidth,
text: ie,
fontSize: Rn(ie, P.fontSize, P.width - 16, P.height - 8)
});
}
}
for (const { options: _ } of A) /^caption-/.test(_.id) && !String(_.text ?? "").trim() && (_.backgroundColor = "transparent");
const Oe = new Map(A.map((_) => [_.options.id, _]));
for (const _ of e.lanes)
_.station && (Oe.get(an(_.id)).relationships.associations = _.station.next.map((P) => ({
id: _.id + "-to-" + P,
parentId: an(_.id),
childId: an(P),
lineType: "straight",
lineColor: "#506b61",
lineWidth: 2,
showChildArrow: !0
})));
if (e.kind === "release-plan")
for (const _ of e.cards)
for (const P of _.dependsOn ?? []) {
const $ = kt(P), z = kt(_.id);
Oe.get($).relationships.associations.push({
id: `dependency-${P.length}-${P}-${_.id}`,
parentId: $,
childId: z,
lineType: "straight",
lineColor: "#566a67",
lineWidth: 2,
showChildArrow: !0
});
}
if (ca(A, Un(t.scope)), t.beside) {
const _ = new Set(t.beside), P = new Set(A.map((ie) => ie.options.id)), $ = /* @__PURE__ */ new Map();
for (const ie of [...P]) {
if (!_.has(ie)) continue;
const pe = ua(ie, (Ee) => _.has(Ee) || P.has(Ee));
P.add(pe), $.set(ie, pe);
}
const z = (ie) => $.get(ie) ?? ie;
for (const ie of A) {
ie.options.id = z(ie.options.id);
for (const pe of ie.relationships.associations)
pe.parentId = z(pe.parentId), pe.childId = z(pe.childId);
}
}
return { options: { name: e.title }, shareId: "", nodes: A };
}
function uu(e, t, n = {}) {
return e.behaviour ? Fe().note(e, t, n) : null;
}
function Kd(e, t) {
const n = fe(e), r = Un(t?.scope);
if (t?.native) return Ud(n, t);
const { width: o, row: i, height: d, top: u } = Ye, f = [];
function k(x, C, q, L, l, y) {
f.push({ options: {
id: x,
text: C,
name: C,
xPos: q,
yPos: L,
width: o,
height: l,
shapeHint: "rectangle",
backgroundColor: y,
foregroundColor: "#18302d",
fontSize: 18,
borderColor: "#667872",
borderWidth: 1
}, relationships: { associations: [] } });
}
const { points: v } = la(n), I = 152, S = I + 12, N = n.lanes.some((x) => x.station?.image);
n.lanes.forEach((x, C) => {
const q = v[C].x, L = v[C].y + (N ? (x.station?.row ?? 0) * S : 0), l = x.station?.image, y = n.kind === "release-plan" ? x.label + `
` + (x.capacity ? Gt(n, x.id) + " / " + x.capacity + " points" : Gt(n, x.id) + " points") : x.label;
k(ln(x.id), y, q, L, u - 12, at[C % at.length]), l && f.push({ options: {
id: Co(x.id),
name: l.alt,
text: "",
xPos: q,
yPos: L + u,
width: o,
height: I,
shapeHint: "rectangle",
image: l.src,
borderWidth: 0
}, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === x.id).forEach((A, O) => k(kt(A.id), oa(n, A), q, L + u + (l ? S : 0) + O * i, d, "#fffdf6"));
});
for (const x of n.lanes) {
if (!x.station) continue;
const C = f.find((q) => q.options.id === ln(x.id));
C.relationships.associations = x.station.next.map((q) => ({ id: x.id + "-to-" + q, parentId: C.options.id, childId: ln(q), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), C.options.text = x.label + `
` + x.station.outcome, C.options.fontSize = 13;
}
if (n.kind === "release-plan") {
const x = new Map(f.map((C) => [C.options.id, C]));
for (const C of n.cards)
for (const q of C.dependsOn ?? []) {
const L = kt(q), l = kt(C.id);
x.get(L).relationships.associations.push({
id: `dependency-${q.length}-${q}-${C.id}`,
parentId: L,
childId: l,
lineType: "straight",
lineColor: "#566a67",
lineWidth: 2,
showChildArrow: !0
});
}
}
return ca(f, r), { options: { name: n.title }, shareId: "", nodes: f };
}
function Yd(e, t = {}, n) {
const r = fe(e), o = t.narrow ? void 0 : t.width;
if (ke(r)) {
if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
const { width: u, height: f } = n.places(r, o !== void 0 ? { width: o } : {});
return { width: Math.max(u, o ?? 0), height: f };
}
const { width: i, height: d } = lt(r, {});
return { width: Math.max(ti * Ye.pitch, i), height: d };
}
function Jd(e, t, n = 1, r = 32) {
let o = e.x;
const i = t.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
for (let d = 0; d <= i.length; d++) {
const u = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
if (!u) break;
o = n > 0 ? u.x + u.width + r : u.x - r - e.width;
}
return { x: Math.round(o), y: Math.round(e.y) };
}
const fu = {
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
}, Gr = [
{ id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
{ id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
{ id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], si = [
{ id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
{ id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
{ id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function hu() {
return {
version: 1,
experience: { version: 1, kind: "customer-interviews" },
title: "Design partner interviews · first client import",
lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
presentationOrder: ["prototype", "interviews"],
cards: Gr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
signals: Gr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
};
}
function pu() {
return {
version: 1,
experience: { version: 1, kind: "experiment-budget" },
title: "Design partner pilot · $600 launch budget",
lanes: [{ id: "reserve", label: "Unallocated" }, ...si.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
};
}
function Kt(e) {
if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...si.map((r) => r.id)];
if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => Gr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
return t;
}
function Qd(e, t, n) {
const r = Kt(e), o = e.cards.find((d) => d.id === t);
if (!r || !o || o.laneId === n) return null;
let i = e;
if (r === "customer-interviews") {
if (n !== "prototype") return null;
const d = e.cards.find((u) => u.laneId === n);
if (d) {
if (!Lo(e, d).some((u) => u.id === "interviews")) return null;
i = jr(e, d.id, "interviews");
}
}
return Lo(i, o).some((d) => d.id === n) ? jr(i, t, n) : null;
}
function Zd(e, t) {
if (Kt(e) !== "experiment-budget") return null;
const n = si.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
Vl as CHROME_CHIPS_MAX_SCALE,
Bn as CHROME_MAX_SCALE,
Gi as DEFAULT_CARD_LOOK,
Ft as DEFAULT_NOTE_STYLE,
Xl as DRAFT_TAG,
Tl as H,
Nt as L,
Gd as LESSON_CAPTION_LINES,
Rc as PLAIN_CARD_FILL,
vs as WORKSHOP_BOARD_KINDS,
po as WorkshopReferenceError,
Lc as a,
ms as addWorkshopBranch,
zd as addWorkshopCard,
Wd as addWorkshopLane,
sc as appearanceChips,
ic as appearanceEditsBetween,
Ya as appearanceKeys,
Ja as appearanceLook,
dn as appearancePalette,
ko as appearanceQuadrants,
vc as applyPlacements,
tt as applyWorkshopEdits,
Qc as attachWorkshop,
Lo as availableLanes,
xl as axisAnswerCards,
Zc as axisFraction,
Oc as b,
uu as behaviourNote,
Ot as blend,
Xi as boardBadgeShapes,
$r as boardChromeBox,
ed as boardChromeLabel,
_s as boardChromeLayout,
Zi as boardChromeShapes,
Yc as boardChromeStyles,
Zr as boardLegend,
Ur as boardPalette,
fd as businessBoardKinds,
ke as businessKind,
gt as c,
_l as canHangPanel,
Ar as cardEdge,
si as channels,
pl as checkWorkshopReplacement,
Ae as chromeInk,
Er as chromeScaleAt,
wo as chromeTagScaleAt,
bo as contrast,
tl as countWord,
Hl as createBoardLayer,
pu as createBudgetWorkshop,
hu as createInterviewWorkshop,
au as createLaneWorkshop,
lu as createWorkshopMap,
$t as d,
eu as decodeWorkshopFragment,
Fc as describeFocusDarkroom,
hc as describeWorkshopEdits,
Ht as e,
Vc as encodeWorkshopFragment,
_c as f,
bs as freeOfPaths,
lr as g,
Ac as gradeQuiz,
Ec as gradeResponse,
Rn as h,
nc as handoffSummary,
jc as hangGalleryPanel,
Ic as i,
fu as industrialWorkshop,
Bc as initialFocusDarkroom,
Gr as interviews,
il as isPipeline,
sl as isRuleEdit,
ge as j,
mc as k,
Os as l,
at as laneColors,
pc as laterQuestionTypes,
_n as layerInk,
rl as learnModelLoaded,
Wl as learnRuleLimits,
Ri as lessonLook,
Dt as listed,
io as listeningRoom,
rc as listeningRoomCaption,
gr as luminance,
wc as m,
Cc as markQuizResults,
qn as maxCardWeight,
Ys as maxWorkshopCards,
un as maxWorkshopLines,
$e as mix,
Wc as moonGallery,
jr as moveWorkshopCard,
vr as n,
uc as named,
Gn as nextWorkshopId,
du as nightTransfer,
qc as normalizeFocusDarkroom,
oc as normalizeListeningRoom,
zc as normalizeMoonGallery,
Vd as normalizeOfflineHandoff,
xr as o,
Xd as offlineHandoff,
on as p,
qi as pipelineLimits,
Qd as planStartupMove,
nl as pointing,
Es as printFields,
fc as q,
kl as quizAnswerRule,
Lt as quizLimits,
cn as quizMarkLook,
ml as quizQuestionTypes,
gc as quizResponseTags,
Sc as quizScoreText,
xc as quizStageBoard,
Nl as r,
yc as readAnswerQuestions,
Ka as readAppearance,
ud as readCallout,
bl as readPlacements,
yl as readQuiz,
bc as readQuizKey,
kc as readQuizKeyEntry,
Mc as readResponse,
Tc as readResponseKeyEntry,
Hc as readRevealBody,
As as readTally,
Nc as readTallyShow,
Gc as readWriteBody,
vo as readableOn,
Jc as registerRuleControls,
cc as registerRulebook,
lc as registerWorkshopRules,
Gt as releaseLoad,
ac as releasePlan,
rn as renderLayerShapes,
tc as resolveHandoff,
kd as resolveWorkshopSignals,
wl as responseQuestionTypes,
Dc as revealAfters,
Ui as revealRule,
Uc as revealRuleSentence,
ec as reviewHandoff,
dt as roundedBox,
Fe as rulebook,
Va as rulebookLoaded,
R as said,
Kt as startupExperienceKind,
su as studioBoard,
Ss as tallyAnswered,
$c as tallyAses,
Cl as tallyCaption,
Sl as tallyCounts,
Al as tallyRule,
Pc as tallyRuleSentence,
Il as tallyShows,
vl as unmarkedLabel,
Kr as unquoted,
fe as validateWorkshop,
Hi as w,
Qa as withAppearance,
Io as workshopBoardKind,
Un as workshopBoardScope,
Zd as workshopBudgetResult,
Pt as workshopCandidate,
fs as workshopCardAsNote,
go as workshopCardAsNoteRefusal,
$o as workshopCardLabelOf,
Nd as workshopCardLines,
Us as workshopCardLookOf,
Fr as workshopCardNoteText,
us as workshopCardNoteWords,
oa as workshopCardText,
Ms as workshopCardWeight,
ds as workshopDestinations,
br as workshopEditKinds,
yr as workshopFinder,
Jd as workshopFreeSpot,
Cd as workshopFreshOverride,
ru as workshopHardLimit,
tu as workshopHasMarks,
ls as workshopKeepsLink,
zr as workshopKeepsPicture,
sa as workshopLaneCaption,
_d as workshopLaneFull,
pa as workshopLaneHeader,
bt as workshopLaneHeld,
ou as workshopLaneOverridden,
lt as workshopLanePlaces,
Mt as workshopLaneSpoken,
Sr as workshopLaneWeight,
Ye as workshopLayout,
Pl as workshopLean,
Wn as workshopLineRefusal,
wr as workshopLinesOf,
Pd as workshopLinesSentence,
Ut as workshopNewCardName,
ia as workshopNewLine,
ae as workshopNodeIds,
Pn as workshopNoteCandidate,
Ds as workshopNoteIdOf,
Bt as workshopNoteRefusal,
Dn as workshopOverrideCandidate,
qr as workshopOverrideLine,
Od as workshopOverrideMark,
nu as workshopOverrideUndone,
la as workshopPositions,
ei as workshopPresentationLanes,
Xc as workshopPresentationScenes,
dl as workshopReferences,
yt as workshopRefusal,
nn as workshopRenamedLines,
Yd as workshopReserve,
Bi as workshopRuleSchema,
Ke as workshopRules,
dc as workshopRulesLoaded,
cu as workshopScopedId,
Ad as workshopShedMark,
iu as workshopStampOverrides,
ua as workshopStandInId,
Td as workshopTakesLines,
mr as workshopTakesNotes,
Kd as workshopToSlate,
Rl as workshopWeightOf,
yo as workshopWithLine,
Rd as workshopWithoutCardLines,
hs as workshopWithoutLine,
Kc as writeRuleSentence,
co as writeRules,
Ki as writtenText
};
