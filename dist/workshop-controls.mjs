import { appearanceChips as Ce, H as be, c as Y, d as ne, l as Ae, workshopLaneHeader as _e, L as $e, e as Ee, registerRuleControls as Ie } from "./workshop-model.mjs";
import { r as Ze } from "./workshop-model.mjs";
const oe = 98, z = 88, ue = 228, re = 24, ge = 5, de = 6, he = 40, Be = 30;
function Se(i) {
return i.kind === "pipeline" ? "pipeline" : i.kind === "launch-plan" || i.kind === "hiring-plan" ? "time" : i.kind === "nest" ? "nest" : Ae(i) ? "lanes" : null;
}
const Me = (i) => i.behaviour?.rules ?? [], Pe = (i, h) => i.lanes.find((f) => f.id === h)?.label ?? h, ae = (i, h) => i.cards.filter((f) => f.laneId === h).length, ce = (i, h, f) => Math.max(h, Math.min(f, i)), W = (i, h, f, p) => ({ x: Math.round(i - f / 2), y: Math.round(h - p / 2), width: Math.round(f), height: Math.round(p) }), we = (i, h, f = !0) => Math.ceil((i.length * 13 * 0.55 + (f ? 22 : 0) + 24) * h);
function Le(i, h) {
const f = Me(i).find((p) => p.kind === "capacity" && p.where === h.id);
return f ? { max: f.max, rule: f } : h.capacity !== void 0 ? { max: h.capacity } : null;
}
function le(i, h, f) {
const p = Le(i, h);
return (p?.max ?? null) === f ? [] : p?.rule ? f === null ? [{ kind: "remove_rule", rule: p.rule.id }] : [{ kind: "set_rule", rule: p.rule.id, max: f }] : p || !i.behaviour ? [{ kind: "set_lane_capacity", lane: { id: h.id }, capacity: f }] : f === null ? [] : [{ kind: "add_rule", rule: { kind: "capacity", where: h.id, max: f } }];
}
const Te = (i, h, f = !1) => h === null ? i + " holds any number of cards" : i + " holds " + h + (f ? " (a warning only)" : "");
function ye(i, h, f) {
const p = h === "lanes" && !f.label ? _e(i, f) : null, l = f.label ?? p?.label ?? { x: f.x + 6, y: f.y + 6, width: Math.min(ue, f.width - 12) - be, height: $e }, a = f.value ?? p?.value, c = Math.max(l.y + l.height, f.caption ? f.caption.y + f.caption.height : -1 / 0) + ne;
return { label: l, value: a, strip: c, below: (h === "lanes" || h === "pipeline" ? c + Y : l.y + l.height) + 14 };
}
function De(i, h, f = {}) {
const p = Se(i);
if (!p) return [];
const l = ce(f.scale ?? 1, 1, 3), a = 44 * l, c = { width: h?.width ?? i.lanes.length * 244, height: h?.height ?? oe + z }, s = h?.places ?? [], b = [], C = Me(i);
let P = 0;
const x = c.height + 18 * l, g = (n) => {
const o = n.look.label ?? "", e = n.look.shape ?? "chip", d = e === "step" ? a : Math.max(a, we(o, l, !!n.look.icon));
b.push({ ...n, look: { ...n.look, shape: e }, hit: { x: Math.round(P), y: Math.round(x), width: d, height: Math.round(a) } }), P += d + 8 * l;
}, { rail: $, swatches: E } = Ce(i, s.map((n) => n.laneId)), T = (n) => {
const o = E.find((m) => m.key === n), e = s.find((m) => m.laneId === n);
if (!o || !e) return null;
const d = ye(i, p, e), t = d.label.x + d.label.width + ne + Y / 2;
if (t + Y / 2 > e.x + e.width + 0.5) return null;
const r = i.lanes.find((m) => m.id === n)?.label ?? o.sentence.split(":")[0], u = o.now ?? "own", v = o.edit.color;
let w = d.label.y + d.label.height / 2;
for (const m of [e.caption, d.value]) m && Ee(W(t, w, Y, Y), m) && (w = Math.max(e.y + Y / 2, m.y - Y / 2));
const k = W(t, w, Y, Y);
return {
id: "color:" + o.key,
primitive: "look",
anchor: { kind: "lane", id: o.key },
hit: k,
group: r,
state: { value: o.now, sentence: o.sentence },
label: r + " color: " + u + ". Press for " + (v && v !== "none" ? v : "its own color") + ".",
hint: "Change color (now: " + u + ")",
hintAt: { x: k.x + k.width / 2, y: d.below },
hintBounds: { left: e.x + 4, right: e.x + (p === "lanes" ? Math.min(ue, e.width) : e.width) - 4 },
look: { shape: "badge", icon: "color", swatch: o.swatch },
gestures: { tap: [o.edit] }
};
}, F = /* @__PURE__ */ new Set();
if (p === "lanes" || p === "pipeline") {
for (const n of i.lanes) {
const o = s.find((L) => L.laneId === n.id);
if (!o) continue;
const e = Le(i, n), d = e?.rule?.severity === "warn", t = C.some((L) => L.kind === "bin" && L.lane === n.id), r = n.label, u = Te(r, e?.max ?? null, d), v = p === "lanes" ? Math.min(ue, o.width) : o.width, w = ye(i, p, o), k = Y, m = w.strip + k / 2, A = Math.max(w.label.x + w.label.width + be, o.x + v - 6), N = (L) => ({ x: L.x + L.width / 2, y: w.below }), H = { left: o.x + 4, right: o.x + v - 4 }, I = (L) => b.push({ ...L, group: r, hintAt: N(L.hit), hintBounds: H }), M = T(n.id);
if (M && (b.push(M), F.add(n.id)), p === "lanes") {
const L = C.find((S) => S.kind === "bin" && S.lane === n.id);
I({
id: "bin:" + n.id,
primitive: "bin",
anchor: { kind: "lane", id: n.id },
hit: W(w.label.x + k / 2, m, k, k),
pressed: !!L,
state: { value: !!L, sentence: L ? r + " is a bin: it archives the cards dropped in it" : r + " is not a bin", ...L && { ruleId: L.id } },
label: L ? r + " is a bin. Press to make it an ordinary column." : "Make " + r + " a bin that archives cards" + (e ? " (its limit goes)" : "") + ".",
look: { shape: "badge", icon: "bin", on: !!L },
gestures: { tap: L ? [{ kind: "remove_rule", rule: L.id }] : [...le(i, n, null), { kind: "add_rule", rule: { kind: "bin", lane: n.id } }] }
});
} else if (n.role === "won")
I({
id: "gate:" + n.id,
primitive: "gate",
anchor: { kind: "lane", id: n.id },
hit: W(w.label.x + k / 2, m, k, k),
pressed: !0,
disabled: !0,
state: { value: !0, sentence: r + " needs an amount" },
label: r + " needs an amount. Every pipeline asks a won deal for one, so this stays on.",
hint: "Always needs an amount",
look: { shape: "badge", icon: "gate", on: !0 },
gestures: {}
});
else if (!n.role) {
const L = C.find((S) => S.kind === "gate" && S.into === n.id);
I({
id: "gate:" + n.id,
primitive: "gate",
anchor: { kind: "lane", id: n.id },
hit: W(w.label.x + k / 2, m, k, k),
pressed: !!L,
state: { value: !!L, sentence: L ? r + " needs an amount" : r + " takes any deal", ...L && { ruleId: L.id } },
label: L ? r + " needs an amount. Press to let any deal in." : "Make " + r + " need an amount.",
look: { shape: "badge", icon: "gate", on: !!L },
gestures: { tap: L ? [{ kind: "remove_rule", rule: L.id }] : [{ kind: "add_rule", rule: { kind: "gate", into: n.id, needs: ["amount"] } }] }
});
}
const O = e?.rule ? [{ kind: "set_rule", rule: e.rule.id, severity: d ? "refuse" : "warn" }] : void 0, K = e && !e.rule ? Math.max(1, ae(i, n.id)) : 1, q = e ? e.max <= 1 ? null : e.max - 1 : null, Q = e ? Math.min(re, e.max + 1) : Math.max(1, ae(i, n.id)), J = p === "pipeline" ? "deal" : "card", D = !w.value && !t ? e ? "limit " + e.max : "no limit" : null, U = D ? Math.max(k, we(D, 1, !1)) : 0, ee = D ? W(A - k - ne - U / 2, m, U, k) : null, V = w.value ? w.value.x - ne - k / 2 : ee ? ee.x - ne - k / 2 : A - k * 1.5 - ne, ie = !!(e && q !== null && q < K);
if (e && !t && I({
id: "capacity-minus:" + n.id,
primitive: "capacity",
anchor: { kind: "lane", id: n.id },
hit: W(V, m, k, k),
state: { value: e.max, sentence: u, ...e.rule && { ruleId: e.rule.id } },
...ie ? {
disabled: !0,
label: r + " holds " + ae(i, n.id) + " " + J + "s now, so its limit of " + e.max + " cannot go lower. Move a " + J + " out first.",
hint: "Holds " + ae(i, n.id) + ": cannot go lower",
look: { shape: "step", icon: "minus", on: !1 },
gestures: {}
} : {
label: e.max <= 1 ? "Remove the limit on " + r : r + ": hold one fewer " + J + " (now " + e.max + ")",
hint: e.max <= 1 ? "Remove the limit" : "One fewer (now " + e.max + ")",
look: { shape: "step", icon: "minus", on: !0 },
gestures: { tap: le(i, n, q) }
}
}), D && ee && I({
id: "capacity-value:" + n.id,
primitive: "capacity",
anchor: { kind: "lane", id: n.id },
hit: ee,
state: { value: e?.max ?? null, sentence: u, ...e?.rule && { ruleId: e.rule.id } },
label: u,
look: { shape: "value", label: D, on: !!e },
gestures: {}
}), !t && (!e || e.max < re) && I({
id: "capacity-plus:" + n.id,
primitive: "capacity",
anchor: { kind: "lane", id: n.id },
hit: W(A - k / 2, m, k, k),
state: { value: e?.max ?? null, sentence: u, ...e?.rule && { ruleId: e.rule.id } },
label: e ? r + ": hold one more " + J + " (now " + e.max + ")" : "Give " + r + " a limit of " + Q,
hint: e ? "One more (now " + e.max + ")" : "Give it a limit of " + Q,
look: { shape: "step", icon: "plus", on: !!e },
gestures: { tap: le(i, n, Q), ...O && { hold: O } }
}), p === "lanes" && !t) {
const L = (R) => o.y + oe + R * z - 6, S = o.y + o.height, X = Math.min(e ? L(e.max) : S - 8 * l, S - 8 * l), te = (R) => {
const j = X + R;
return j > Math.max(S, X + z) + z * 0.75 ? null : ce(e ? e.max + Math.round(R / z) : Math.round((j + 6 - o.y - oe) / z), K, re);
}, B = ({ dy: R }) => {
const j = te(R);
return !e && (j === null || j >= Math.max(1, ae(i, n.id)) + 1) ? [] : le(i, n, j);
}, G = e ? "holds " + e.max : "no limit";
b.push({
id: "capacity:" + n.id,
primitive: "capacity",
anchor: { kind: "lane", id: n.id },
group: r,
pointerOnly: !0,
hit: W(o.x + v / 2, Math.min(X, S - a / 2), Math.max(a * 2.4, 104 * l), a),
state: { value: e?.max ?? null, sentence: u, ...e?.rule && { ruleId: e.rule.id } },
label: u + ". Drag the line, or press the up and down arrows, to change it" + (e ? "; Delete removes it" : "") + (O ? "; Shift+Enter makes it " + (d ? "refuse" : "a warning only") : "") + ".",
look: { shape: "line", label: G, on: !!e, warn: d, x1: o.x + 6, x2: o.x + v - 6, y: X },
gestures: {
drag: B,
step: z,
axis: "y",
preview: (R) => {
const j = te(R.dy);
return j === null ? "No limit" : "holds " + j;
},
...O && { hold: O },
...e && { remove: le(i, n, null) }
}
});
}
}
if (p === "lanes") {
for (let o = 0; o + 1 < i.lanes.length; o++) {
const e = i.lanes[o], d = i.lanes[o + 1], t = s.find((A) => A.laneId === e.id), r = s.find((A) => A.laneId === d.id);
if (!t || !r || (t.row ?? 0) !== (r.row ?? 0)) continue;
const u = C.find((A) => A.kind === "path" && A.from === e.id && Array.isArray(A.to)), v = !!u?.to.includes(d.id), w = u ? v ? u.to.length === 1 ? [{ kind: "remove_rule", rule: u.id }] : [{ kind: "set_rule", rule: u.id, to: u.to.filter((A) => A !== d.id) }] : u.to.length >= 4 ? [] : [{ kind: "set_rule", rule: u.id, to: [...u.to, d.id] }] : [{ kind: "add_rule", rule: { kind: "path", from: e.id, to: [d.id] } }], k = v ? e.label + " → " + u.to.map((A) => Pe(i, A)).join(" or ") + " only" : "Cards move freely between " + e.label + " and " + d.label, m = (t.x + t.width + r.x) / 2;
b.push({
id: "path:" + e.id + ">" + d.id,
primitive: "path",
anchor: { kind: "edge", id: e.id, to: d.id },
hit: W(m, t.y + oe + z / 2, a, a),
pressed: v,
state: { value: v, sentence: k, ...u && { ruleId: u.id } },
label: v ? k + ". Press to let cards move freely." : "Make cards in " + e.label + " go only to " + d.label + ".",
look: { shape: "badge", icon: v ? "oneway" : "twoway", on: v },
gestures: { tap: w }
});
}
if (i.lanes.length < ge && s.length) {
const o = s.filter((r) => (r.row ?? 0) === 0), e = o[o.length - 1], d = e.x + Math.min(ue, e.width) + 16 * l;
b.push({
id: "add-lane",
primitive: "addLane",
anchor: { kind: "board" },
hit: { x: Math.round(d), y: Math.round(e.y), width: Math.round(Math.max(a, 64 * l)), height: Math.round(Math.max(a, Math.min(e.height, oe + z))) },
state: { sentence: i.lanes.length + " of " + ge + " columns" },
label: "Add a column",
look: { shape: "ghost", icon: "plus" },
gestures: { tap: [{ kind: "add_lane", label: "New column" }] }
});
}
const n = C.find((o) => o.kind === "path" && o.from === "any" && o.noSkip);
g({
id: "path:any",
primitive: "path",
anchor: { kind: "board" },
pressed: !!n,
state: { value: !!n, sentence: n ? "Cards move one column at a time" : "Cards may skip columns", ...n && { ruleId: n.id } },
label: n ? "Cards move one column at a time. Press to let them skip columns." : "Make cards move one column at a time.",
look: { label: "One column at a time", icon: "step", on: !!n },
gestures: { tap: n ? [{ kind: "remove_rule", rule: n.id }] : [{ kind: "add_rule", rule: { kind: "path", from: "any", noSkip: !0 } }] }
}), Oe(i, C, g);
}
}
if (p === "time") {
const n = i.kind === "hiring-plan" ? "Hires" : "Tasks", o = C.find((d) => d.kind === "snap"), e = o?.unit;
if (g({
id: "snap",
primitive: "snap",
anchor: { kind: "axis" },
state: { value: e ?? null, sentence: e ? n + " snap to whole " + e + "s" : n + " do not snap", ...o && { ruleId: o.id } },
label: (e ? n + " snap to whole " + e + "s" : n + " do not snap") + ". Press for " + (e === "day" ? "whole weeks" : e === "week" ? "no snap" : "whole days") + ".",
look: { label: "Snap: " + (e === "day" ? "Day" : e === "week" ? "Week" : "Off"), icon: "snap", on: !!e },
gestures: { tap: o ? e === "day" ? [{ kind: "set_rule", rule: o.id, unit: "week" }] : [{ kind: "remove_rule", rule: o.id }] : [{ kind: "add_rule", rule: { kind: "snap", unit: "day" } }] }
}), i.kind === "launch-plan") {
const d = C.find((w) => w.kind === "deadline"), t = d?.severity === "warn", r = i.launch?.name === "go-live" ? "Go-live" : "Launch day";
g({
id: "deadline",
primitive: "deadline",
anchor: { kind: "axis" },
state: { value: d ? t ? "soft" : "hard" : null, sentence: d ? r + " is a " + (t ? "soft" : "hard") + " line" : r + " has no rule yet", ...d && { ruleId: d.id } },
label: d ? r + " is a " + (t ? "soft" : "hard") + " line. Press to make it " + (t ? "hard" : "soft") + "." : "Make " + r.toLowerCase() + " a hard line.",
look: { label: d ? t ? "Soft line" : "Hard line" : "Line: none", icon: "flag", on: !!d, warn: t },
gestures: {
tap: d ? [{ kind: "set_rule", rule: d.id, severity: t ? "refuse" : "warn" }] : [{ kind: "add_rule", rule: { kind: "deadline", at: "launch" } }],
...d && { remove: [{ kind: "remove_rule", rule: d.id }] }
}
});
const u = C.find((w) => w.kind === "cascade"), v = u?.onConflict;
g({
id: "cascade",
primitive: "cascade",
anchor: { kind: "board" },
state: { value: v ?? null, sentence: v ? "A slip " + (v === "stop" ? "stops at" : "pushes") + " the tasks that wait on it" : "A slip does what the plan does by itself", ...u && { ruleId: u.id } },
label: (v ? "A slip " + (v === "stop" ? "stops at" : "pushes") + " what waits on it" : "No rule for a slip") + ". Press for " + (v === "push" ? "stop" : v === "stop" ? "no rule" : "push") + ".",
look: { label: "A slip: " + (v === "push" ? "pushes" : v === "stop" ? "stops" : "no rule"), icon: "push", on: !!v },
gestures: { tap: u ? v === "push" ? [{ kind: "set_rule", rule: u.id, onConflict: "stop" }] : [{ kind: "remove_rule", rule: u.id }] : [{ kind: "add_rule", rule: { kind: "cascade", onConflict: "push" } }] }
});
}
}
if (p === "nest") {
const n = i.nest?.layout;
if (n !== "matrix") {
const r = C.find((M) => M.kind === "depth"), u = r ? r.max : null, v = u ?? de, w = -44 * l, k = 8 * l, m = Be * l, A = k + (v - 1) * m, N = (M) => {
const O = Math.round((A + M - k) / m) + 1;
return O > de ? null : ce(O, 1, de);
}, H = (M) => M === null ? "Cards nest as deep as they like" : M === 1 ? "Cards nest one level deep" : "Cards nest up to " + M + " levels deep", I = (M) => M === u ? [] : M === null ? [{ kind: "remove_rule", rule: r.id }] : r ? [{ kind: "set_rule", rule: r.id, max: M }] : [{ kind: "add_rule", rule: { kind: "depth", max: M } }];
b.push({
id: "depth",
primitive: "depth",
anchor: { kind: "board" },
hit: W(w, A, a, a),
state: { value: u, sentence: H(u), ...r && { ruleId: r.id } },
label: H(u) + ". Drag the ladder, or press the up and down arrows, to change it" + (r ? "; Delete removes it" : "") + ".",
look: { shape: "ladder", rungs: de, lit: v, on: !!r, y: k, x1: w, rungGap: m, label: u === null ? "any depth" : u + (u === 1 ? " level" : " levels") },
gestures: { drag: ({ dy: M }) => I(N(M)), preview: ({ dy: M }) => H(N(M)), step: m, axis: "y", ...r && { remove: I(null) } }
});
}
const o = C.find((r) => r.kind === "children" && !r.role), e = o ? o.max : null, d = Math.max(1, ...i.cards.map((r) => i.cards.filter((u) => u.parentId === r.id).length)), t = e === null ? "A card holds any number under it" : "A card holds at most " + e + " under it";
if (g({
id: "children",
primitive: "children",
anchor: { kind: "board" },
pressed: !!o,
state: { value: e, sentence: t, ...o && { ruleId: o.id } },
label: t + ". Press to " + (o ? "remove the limit." : "give cards a limit of " + Math.min(he, Math.max(d, 3)) + "."),
look: { label: e === null ? "Holds: any" : "Holds " + e, icon: "holds", on: !!o },
gestures: { tap: o ? [{ kind: "remove_rule", rule: o.id }] : [{ kind: "add_rule", rule: { kind: "children", max: Math.min(he, Math.max(d, 3)) } }] }
}), o && g({
id: "children-minus",
primitive: "children",
anchor: { kind: "board" },
state: { value: e, sentence: t },
label: e === null ? "No limit on how many a card holds" : e <= 1 ? "Remove the limit on how many a card holds" : "A card holds one fewer",
look: { shape: "step", icon: "minus", on: !!o },
gestures: { tap: e <= 1 ? [{ kind: "remove_rule", rule: o.id }] : [{ kind: "set_rule", rule: o.id, max: e - 1 }] }
}), o && e < he && g({
id: "children-plus",
primitive: "children",
anchor: { kind: "board" },
state: { value: e, sentence: t },
label: "A card holds one more",
look: { shape: "step", icon: "plus", on: !0 },
gestures: { tap: [{ kind: "set_rule", rule: o.id, max: e + 1 }] }
}), n === "clusters") {
const r = C.find((M) => M.kind === "emptyDrop"), u = r?.drop, v = i.lanes[1]?.label ?? "Unsorted";
g({
id: "empty-drop",
primitive: "emptyDrop",
anchor: { kind: "board" },
state: { value: u ?? null, sentence: u === "unsorted" ? "A card let go in empty space goes to " + v : "A card let go in empty space starts a new pile", ...r && { ruleId: r.id } },
label: "Where a card let go in empty space goes: " + (u === "unsorted" ? v : u === "new-pile" ? "a new pile" : "a new pile (no rule)") + ". Press to change it.",
look: { label: "Far drop: " + (u === "unsorted" ? v : u === "new-pile" ? "new pile" : "no rule"), icon: "drop", on: !!r },
gestures: { tap: r ? u === "unsorted" ? [{ kind: "set_rule", rule: r.id, drop: "new-pile" }] : [{ kind: "remove_rule", rule: r.id }] : [{ kind: "add_rule", rule: { kind: "emptyDrop", drop: "unsorted" } }] }
});
const w = C.find((M) => M.kind === "rank"), k = w?.by, m = (i.nest?.fields ?? []).filter((M) => !M.flag).map((M) => ({ id: M.id, label: M.label })), A = [{ id: "count", label: "count" }, { id: "sources", label: "customers" }, ...m], N = k ? A.findIndex((M) => M.id === k) : -1, H = A[N + 1], I = (M) => A.find((O) => O.id === M)?.label ?? M ?? "";
g({
id: "rank",
primitive: "rank",
anchor: { kind: "board" },
state: { value: k ?? null, sentence: k ? "Piles rank by " + I(k) : "Piles keep their order", ...w && { ruleId: w.id } },
label: (k ? "Piles rank by " + I(k) : "Piles keep their order") + ". Press for " + (H ? "rank by " + H.label : "no ranking") + ".",
look: { label: "Rank: " + (k ? I(k) : "off"), icon: "rank", on: !!w },
gestures: { tap: w ? H ? [{ kind: "set_rule", rule: w.id, by: H.id }] : [{ kind: "remove_rule", rule: w.id }] : [{ kind: "add_rule", rule: { kind: "rank", by: "count" } }] }
});
}
}
for (const n of $) g({ id: n.id, primitive: "look", anchor: { kind: "board" }, pressed: n.on, state: { value: n.on, sentence: n.label }, label: n.said, look: { label: n.label, on: n.on }, gestures: { tap: [n.edit] } });
for (const n of E) {
if (F.has(n.key)) continue;
const o = T(n.key);
o && b.push(o);
}
return b;
}
const pe = {
"after-answer": { chip: "Results: after you answer", sentence: "Each column shows what share of everyone chose it, once you have answered" },
always: { chip: "Results: always", sentence: "Each column shows what share of everyone chose it" },
host: { chip: "Results: host only", sentence: "Only the host sees what share of everyone chose each column" }
}, fe = ["after-answer", "always", "host"], ve = [140, 280, 500, 1e3];
function Oe(i, h, f) {
const p = h.find((a) => a.kind === "tally");
if (p) {
const a = String(p.show), c = fe[(fe.indexOf(a) + 1) % fe.length], s = pe[a] ?? pe["after-answer"], b = pe[c];
f({
id: "tally",
primitive: "tally",
anchor: { kind: "board" },
pressed: p.on !== !1,
state: { value: a, sentence: s.sentence, ruleId: p.id },
label: s.sentence + ". Press for: " + b.sentence.toLowerCase() + ".",
look: { label: s.chip, on: p.on !== !1 },
gestures: { tap: [{ kind: "set_rule", rule: p.id, show: c }] }
});
}
const l = h.find((a) => a.kind === "reveal");
if (l) {
const a = l.on !== !1, c = (l.notes ?? []).length, s = c === 1 ? "One note" : c + " notes";
f({
id: "reveal",
primitive: "reveal",
anchor: { kind: "board" },
pressed: a,
state: { value: a, sentence: a ? s + " stay hidden until you answer" : s + " show from the start", ruleId: l.id },
label: a ? s + " stay hidden until you answer. Press to show them from the start." : s + " show from the start. Press to keep them hidden until an answer.",
look: { label: a ? "Reveal after answer" : "Reveal: off", on: a },
gestures: { tap: [{ kind: "set_rule", rule: l.id, on: !a }] }
});
}
for (const a of h.filter((c) => c.kind === "write")) {
const c = a.maxChars, s = ve.find((C) => C > c) ?? ve[0], b = i.cards.find((C) => C.id === a.card)?.label || "The card";
f({
id: "write:" + String(a.card),
primitive: "write",
anchor: { kind: "card", id: String(a.card) },
state: { value: c, sentence: b + " takes " + c + " characters", ruleId: a.id },
label: b + " takes up to " + c + " characters" + (a.private ? ", kept private" : "") + ". Press for " + s + ".",
look: { label: "Room: " + c + " characters", on: !0 },
gestures: { tap: [{ kind: "set_rule", rule: a.id, maxChars: s }] }
});
}
}
const ze = ["add_rule", "set_rule", "remove_rule", "set_lane_capacity", "add_lane", "set_appearance"], ke = "http://www.w3.org/2000/svg", He = 400, Re = 10, y = {
on: "var(--slatebox-board-focus, #1f4a3a)",
onInk: "var(--slatebox-board-focus-ink, #ffffff)",
off: "var(--slatebox-board-badge, #ffffff)",
offLine: "var(--slatebox-board-control-line, #9aa69f)",
ink: "var(--slatebox-board-ink, #34433f)",
line: "var(--slatebox-board-accept, #1f7a5c)",
warn: "var(--slatebox-board-preview, #a8761b)",
refuse: "var(--slatebox-board-refuse, #c2410c)",
halo: "var(--slatebox-board-halo, #ffffff)",
ghost: "var(--slatebox-board-grid, #b9c2bb)",
chip: "var(--slatebox-board-chip, #f2efe4)"
}, Ne = "var(--slatebox-board-font, system-ui, sans-serif)", We = (i) => /, *([^)]+)/.exec(i)?.[1] ?? i;
function _(i, h, f) {
const p = document.createElementNS(ke, i);
for (const [l, a] of Object.entries(h)) p.setAttribute(l, String(a));
for (const l in f) {
const a = f[l] ?? "(";
/^(var\()?[^(\\]+$/.test(a) && (p.setAttribute(l, We(a)), p.style.setProperty(l, a));
}
return p;
}
function me(i, h, f, p, l) {
const a = {
bin: "M1.5 2 L10.5 2 L10.5 4.5 L1.5 4.5 Z M2.5 4.5 L2.5 10.5 L9.5 10.5 L9.5 4.5 M4.5 6.8 L7.5 6.8",
gate: "M3 6 L9 6 L9 11 L3 11 Z M4.5 6 L4.5 4 Q6 1.5 7.5 4 L7.5 6",
oneway: "M1 6 L10 6 M7 3 L10 6 L7 9",
twoway: "M1 6 L11 6 M4 3 L1 6 L4 9 M8 3 L11 6 L8 9",
step: "M4 2 L8 6 L4 10",
minus: "M2.5 6 L9.5 6",
plus: "M2.5 6 L9.5 6 M6 2.5 L6 9.5",
flag: "M3 11 L3 1.5 L10 3.5 L3 6",
push: "M1 6 L7 6 M4.5 3.5 L7 6 L4.5 8.5 M9.5 2 L9.5 10",
snap: "M1 2 L1 10 M4 2 L4 10 M7 2 L7 10 M10 2 L10 10 M1 6 L10 6",
drop: "M6 1 L6 8 M3 5 L6 8 L9 5 M2 11 L10 11",
rank: "M2 10 L2 6 M6 10 L6 3 M10 10 L10 1",
depth: "M3 1 L3 11 M9 1 L9 11 M3 3 L9 3 M3 6 L9 6 M3 9 L9 9",
holds: "M6 1 L6 4 M2 7 L2 11 M6 7 L6 11 M10 7 L10 11 M2 7 L10 7 M6 4 L6 7",
color: "M6 1.5 C6 1.5 2.5 5.6 2.5 7.8 A3.5 3.5 0 0 0 9.5 7.8 C9.5 5.6 6 1.5 6 1.5 Z"
};
if (!i || !a[i]) return null;
const c = p / 12;
return _("path", {
d: a[i],
transform: `translate(${h} ${f}) scale(${c})`,
fill: "none",
"stroke-width": 1.7,
"stroke-linecap": "round",
"stroke-linejoin": "round",
"vector-effect": "non-scaling-stroke",
"pointer-events": "none"
}, { stroke: l });
}
function Z(i, h, f, p, l, a = "start", c = !1, s = !1) {
const b = _("text", {
x: i,
y: h,
"font-size": p,
"text-anchor": a,
"font-family": "system-ui, sans-serif",
"pointer-events": "none",
...c ? { "font-weight": 600 } : {},
...s ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
}, { fill: l, ...s ? { stroke: y.halo } : {} });
return b.style.setProperty("font-family", Ne), b.textContent = f, b;
}
const se = (i, h, f, p, l) => `M${i + l},${h} H${i + f - l} A${l},${l} 0 0 1 ${i + f},${h + l} V${h + p - l} A${l},${l} 0 0 1 ${i + f - l},${h + p} H${i + l} A${l},${l} 0 0 1 ${i},${h + p - l} V${h + l} A${l},${l} 0 0 1 ${i + l},${h} Z`;
function Xe(i) {
if (i.hint) return i.hint.length > 42 ? i.hint.slice(0, 41).replace(/\s+\S*$/, "") + "…" : i.hint;
const h = i.label.split(/\.\s/)[0].replace(/\.$/, "").replace(/\s*\([^)]*\)/g, "");
return h.length > 42 ? h.slice(0, 41).replace(/\s+\S*$/, "") + "…" : h;
}
function Ge(i, h) {
if (i.length <= h) return [i];
const f = i.lastIndexOf(" ", h), p = f > 0 ? i.slice(0, f + 1) : i.slice(0, h);
let l = i.slice(p.length);
return l.length > h && (l = l.slice(0, h - 1).replace(/\s+\S*$/, "") + "…"), [p, l];
}
function xe(i, h, f, p) {
const l = _("g", { "pointer-events": "none" }), { hit: a, look: c } = i, s = a.height / 44, b = a.x + a.width / 2, C = a.y + a.height / 2, P = c.warn ? y.warn : y.line;
if (c.shape === "line") {
const x = (c.y ?? C) + h.dy;
l.appendChild(_("line", {
x1: c.x1 ?? a.x,
x2: c.x2 ?? a.x + a.width,
y1: x,
y2: x,
"stroke-width": c.on ? 2.5 : 1.5,
"stroke-dasharray": c.on ? "8 5" : "3 5",
"stroke-linecap": "round",
...c.on ? {} : { opacity: 0.7 }
}, { stroke: c.on ? P : y.offLine }));
const g = f ?? (i.pointerOnly ? "" : c.label ?? ""), $ = g || p ? Math.max(84 * s, (Math.max(g.length, p ? 7 : 0) * 13 * 0.56 + 40) * s) : 40 * s, E = 26 * s;
l.appendChild(_("path", { d: se(b - $ / 2, x - E / 2, $, E, E / 2), "stroke-width": 1.5 }, { fill: c.on ? y.off : y.chip, stroke: c.on ? P : y.offLine })), l.appendChild(_("path", {
d: `M${b - $ / 2 + 10 * s} ${x - 2 * s} l${4 * s} ${-4 * s} l${4 * s} ${4 * s} M${b - $ / 2 + 10 * s} ${x + 2 * s} l${4 * s} ${4 * s} l${4 * s} ${-4 * s}`,
fill: "none",
"stroke-width": 1.6,
"stroke-linecap": "round",
"stroke-linejoin": "round"
}, { stroke: c.on ? P : y.ink })), (g || p) && l.appendChild(Z(b + 8 * s, x + 4.5 * s, p ? "Saving…" : g, 13 * s, (c.on, y.ink), "middle", !!c.on));
} else if (c.shape === "value") {
const x = Math.min(30, a.height - 8), g = C - x / 2;
l.appendChild(_("path", { d: se(a.x, g, a.width, x, x / 2), "stroke-width": 1 }, { fill: c.on ? y.off : y.chip, stroke: y.offLine })), l.appendChild(Z(b, C + 4.5, c.label ?? "", 13, y.ink, "middle", !!c.on));
} else if (c.shape === "chip") {
const x = 30 * s, g = C - x / 2;
l.appendChild(_(
"path",
{ d: se(a.x, g, a.width, x, x / 2), "stroke-width": 1.2, ...c.warn ? { "stroke-dasharray": "3 3" } : {} },
{ fill: c.on ? y.on : y.chip, stroke: c.on ? y.on : y.offLine }
));
const $ = c.on ? y.onInk : y.ink, E = me(c.icon, a.x + 12 * s, C - 6.5 * s, 13 * s, $);
E && l.appendChild(E), l.appendChild(Z(a.x + (E ? 32 : 14) * s, C + 4.5 * s, p ? "Saving…" : c.label ?? "", 13 * s, $, "start", !!c.on));
} else if (c.shape === "badge" || c.shape === "step") {
const x = (c.shape === "step" ? 13 : 15) * s, g = c.shape === "badge" ? !!c.on : !1;
l.appendChild(_(
"circle",
{ cx: b, cy: C, r: x, "stroke-width": 1.4 },
{ fill: c.swatch ?? (g ? y.on : y.off), stroke: c.swatch ? y.ink : g ? y.on : c.shape === "step" && c.on ? P : y.offLine }
));
const $ = me(c.icon, b - 7 * s, C - 7 * s, 14 * s, g ? y.onInk : y.ink);
$ && l.appendChild($), p && l.appendChild(_("circle", { cx: b, cy: C, r: x + 3 * s, fill: "none", "stroke-width": 2, "stroke-dasharray": "4 4" }, { stroke: y.line }));
} else if (c.shape === "ghost") {
const x = Math.min(s, a.width / 64);
l.appendChild(_("path", { d: se(a.x, a.y, a.width, a.height, 10 * x), "stroke-width": 1.6, "stroke-dasharray": "6 5" }, { fill: "none", stroke: y.ghost }));
const g = me("plus", b - 9 * x, C - 16 * x, 18 * x, y.ink);
g && l.appendChild(g), l.appendChild(Z(b, C + 18 * x, p ? "Adding…" : "Column", 12 * x, y.ink, "middle"));
} else if (c.shape === "ladder") {
const x = c.x1 ?? b, g = c.y ?? a.y, $ = c.rungGap ?? 30 * s, E = c.rungs ?? 6, T = Math.max(1, Math.min(E, Math.round((c.lit ?? E) + h.dy / $))), F = g + (E - 1) * $;
for (const e of [-10 * s, 10 * s]) l.appendChild(_("line", { x1: x + e, x2: x + e, y1: g - 6 * s, y2: F + 6 * s, "stroke-width": 1.5 }, { stroke: y.offLine }));
for (let e = 0; e < E; e++) {
const d = e < T && (c.on || h.dy !== 0);
l.appendChild(_("line", { x1: x - 10 * s, x2: x + 10 * s, y1: g + e * $, y2: g + e * $, "stroke-width": d ? 3 : 1.5, "stroke-linecap": "round" }, { stroke: d ? P : y.offLine }));
}
const n = g + (T - 1) * $, o = f ?? c.label ?? "";
l.appendChild(_("circle", { cx: x, cy: n, r: 12 * s, "stroke-width": 1.6 }, { fill: y.off, stroke: c.on ? P : y.ink })), l.appendChild(_("path", { d: `M${x - 4 * s} ${n - 1 * s} l${4 * s} ${-4 * s} l${4 * s} ${4 * s} M${x - 4 * s} ${n + 1 * s} l${4 * s} ${4 * s} l${4 * s} ${-4 * s}`, fill: "none", "stroke-width": 1.5 }, { stroke: y.ink })), l.appendChild(Z(x, g - 16 * s, p ? "Saving…" : "Depth", 12 * s, y.ink, "middle", !0, !0)), (f || h.dy) && l.appendChild(Z(x + 18 * s, n + 4 * s, o, 12 * s, y.ink, "start", !0, !0));
}
return l;
}
function Ye(i, h, f, p = {}) {
const l = i?.canvas?.node;
if (!l || typeof document > "u") return { update() {
}, remove() {
} };
const a = document.createElementNS(ke, "g");
a.setAttribute("data-rule-controls", ""), a.setAttribute("data-board-scope", h), a.setAttribute("role", "group"), a.setAttribute("aria-label", "How this board behaves: controls"), a.setAttribute("data-export-never", "");
let c = f, s = p.origin ?? { x: 0, y: 0 }, b = !1, C = null, P = null, x, g = null;
const $ = (n) => {
const o = a.getScreenCTM?.();
if (!o || typeof l.createSVGPoint != "function") return { x: n.clientX, y: n.clientY };
const e = l.createSVGPoint();
e.x = n.clientX, e.y = n.clientY;
const d = e.matrixTransform(o.inverse());
return { x: d.x, y: d.y };
};
async function E(n, o, e) {
if (!o?.length || C || b) return;
C = n.id, T();
let d = !1;
try {
d = !!await p.onRuleEdit?.(o, e);
} catch {
d = !1;
}
if (C = null, b) return;
P = { id: n.id, ok: d, until: Date.now() + 2e3 }, clearTimeout(x), x = setTimeout(() => {
P = null, T();
}, 2e3), T();
const t = c.find((r) => r.id === n.id);
p.announce?.(d ? (t?.state.sentence ?? e) + "." : "Not changed.");
}
function T() {
if (b) return;
const n = document.activeElement, o = n && a.contains(n) ? n.getAttribute("data-rule-control") : null;
for (; a.firstChild; ) a.removeChild(a.firstChild);
a.setAttribute("transform", `translate(${s.x} ${s.y})`);
const e = /* @__PURE__ */ new Map(), d = (t, r) => {
if (!t.group) {
a.appendChild(r);
return;
}
let u = e.get(t.group);
u || (u = _("g", { role: "group", "aria-label": t.group + " controls", "data-rule-group": t.group }), e.set(t.group, u), a.appendChild(u)), u.appendChild(r);
};
for (const t of c) {
if (t.look.shape === "value") {
const B = _("g", { "data-rule-readout": t.id, "aria-hidden": "true", "pointer-events": "none" });
B.appendChild(xe(t, { dy: 0 }, null, !1)), d(t, B);
continue;
}
const r = g?.control.id === t.id && g.moved, u = r ? g.delta : { dx: 0, dy: 0 }, v = r ? t.gestures.preview?.(u) ?? null : null, w = _("g", {
"data-rule-control": t.id,
"data-primitive": t.primitive,
role: t.gestures.drag ? "slider" : "button",
tabindex: t.pointerOnly ? -1 : 0,
...t.pointerOnly ? { "aria-hidden": "true" } : {},
...t.disabled ? { "aria-disabled": "true" } : {},
"aria-label": t.label,
...t.pressed !== void 0 && !t.gestures.drag ? { "aria-pressed": String(t.pressed) } : {},
...t.gestures.drag ? { "aria-valuetext": t.state.sentence } : {},
cursor: t.disabled ? "not-allowed" : t.gestures.drag ? t.gestures.axis === "x" ? "ew-resize" : "ns-resize" : "pointer"
});
w.style.setProperty("outline", "none");
const k = xe(t, u, v, C === t.id);
t.disabled && k.setAttribute("opacity", "0.5"), w.appendChild(k);
const { hit: m } = t, A = _("rect", {
x: m.x,
y: m.y + (t.look.shape === "line" || t.look.shape === "ladder" ? u.dy : 0),
width: m.width,
height: m.height,
rx: Math.min(m.width, m.height) / 2,
"pointer-events": "all",
"data-rule-hit": ""
}, { fill: "transparent" });
A.style.setProperty("touch-action", "none"), w.appendChild(A);
const N = _("rect", {
x: m.x - 3,
y: m.y - 3 + (t.look.shape === "line" ? u.dy : 0),
width: m.width + 6,
height: m.height + 6,
rx: Math.min(m.width, m.height) / 2 + 3,
fill: "none",
"stroke-width": 2.5,
"pointer-events": "none",
"data-rule-focus": "",
opacity: 0
}, { stroke: y.line });
w.appendChild(N);
const H = _("title", {});
H.textContent = t.label, w.appendChild(H);
const I = Math.min(m.width, m.height) / 44, M = t.look.shape === "line" || t.look.shape === "ladder" ? null : Xe(t), O = 12 * I, K = O * 0.58, q = 8 * I, Q = O * 1.3, J = t.hintBounds ? t.hintBounds.right - t.hintBounds.left : 1 / 0, D = M ? Ge(M, Math.max(8, Math.floor((J - q * 2) / K))) : [], U = D.length ? Math.max(...D.map((B) => B.trimEnd().length)) * K + q * 2 : 0, ee = 22 * I + (D.length - 1) * Q;
let V = t.hintAt?.x ?? m.x + m.width / 2;
const ie = t.hintAt?.y ?? m.y - 8 * I;
if (t.hintBounds) {
const { left: B, right: G } = t.hintBounds;
V = U >= G - B ? (B + G) / 2 : Math.max(B + U / 2, Math.min(G - U / 2, V));
}
const L = D.length ? _(
"path",
{ d: se(V - U / 2, ie - 16 * I, U, ee, 11 * I), "stroke-width": 1, "pointer-events": "none", "data-rule-hint-back": "" },
{ fill: y.off, stroke: y.offLine }
) : null, S = D.length ? Z(V, ie, D.length === 1 ? D[0] : "", O, y.ink, "middle", !0, !1) : null;
S && D.length > 1 && D.forEach((B, G) => {
const R = document.createElementNS(ke, "tspan");
R.setAttribute("x", String(V)), R.setAttribute("dy", String(G ? Q : 0)), R.textContent = B, S.appendChild(R);
});
const X = (B) => {
for (const G of [L, S])
G?.setAttribute("opacity", B ? "1" : "0"), G?.setAttribute("visibility", B ? "visible" : "hidden");
};
L && S && (S.setAttribute("data-rule-hint", ""), w.appendChild(L), w.appendChild(S), X(!1));
let te;
if (w.addEventListener("focus", () => {
N.setAttribute("opacity", "1"), X(!0);
}), w.addEventListener("blur", () => {
N.setAttribute("opacity", "0"), X(!1);
}), w.addEventListener("pointerenter", () => {
clearTimeout(te), te = setTimeout(() => {
!b && w.isConnected && X(!0);
}, He);
}), w.addEventListener("pointerleave", () => {
clearTimeout(te), document.activeElement !== w && X(!1);
}), F(w, t), P?.id === t.id && P.until > Date.now()) {
const B = P.ok ? t.state.sentence : "Not changed";
w.appendChild(Z(V, t.hintAt ? ie : m.y - 8 * (m.height / 44), B, 13 * I, P.ok ? y.line : y.refuse, "middle", !0, !0)), w.setAttribute("data-rule-flash", B);
}
d(t, w);
}
l.lastChild !== a && l.appendChild(a), o && a.querySelector(`[data-rule-control="${CSS.escape ? CSS.escape(o) : o}"]`)?.focus({ preventScroll: !0 });
}
function F(n, o) {
const e = (d) => d.stopPropagation();
n.addEventListener("mousedown", e), n.addEventListener("touchstart", e, { passive: !0 }), n.addEventListener("dblclick", (d) => {
d.stopPropagation(), d.preventDefault();
}), n.addEventListener("pointerdown", (d) => {
if (d.stopPropagation(), d.preventDefault(), C || g) return;
const t = {
control: o,
start: $(d),
delta: { dx: 0, dy: 0 },
moved: !1,
holdDone: !1,
pointerId: d.pointerId,
client: { x: d.clientX, y: d.clientY },
strayed: !1
};
g = t;
const r = () => {
t.strayed = !0, clearTimeout(t.holdTimer);
}, u = (k) => {
g === t && k.pointerId !== t.pointerId && r();
}, v = (k) => {
if (g !== t || k.pointerId !== t.pointerId) return;
if (!t.control.gestures.drag) {
Math.hypot(k.clientX - t.client.x, k.clientY - t.client.y) >= Re && r();
return;
}
const m = $(k), A = { dx: m.x - t.start.x, dy: m.y - t.start.y };
!t.moved && Math.hypot(A.dx, A.dy) < 5 || (k.preventDefault(), t.moved = !0, clearTimeout(t.holdTimer), t.delta = t.control.gestures.axis === "x" ? { dx: A.dx, dy: 0 } : { dx: 0, dy: A.dy }, T());
}, w = (k) => {
if (k.pointerId !== t.pointerId || (window.removeEventListener("pointermove", v, !0), window.removeEventListener("pointerup", w, !0), window.removeEventListener("pointercancel", w, !0), window.removeEventListener("pointerdown", u, !0), g !== t)) return;
g = null, clearTimeout(t.holdTimer);
const m = t.control;
if (k.type === "pointercancel" || t.holdDone || t.strayed && !t.moved) {
T();
return;
}
if (k.stopPropagation(), t.moved && m.gestures.drag) {
const A = m.gestures.preview?.(t.delta) ?? m.label, N = m.gestures.drag(t.delta);
T(), E(m, N, A);
} else m.gestures.tap ? E(m, m.gestures.tap, m.label) : T();
};
window.addEventListener("pointermove", v, !0), window.addEventListener("pointerup", w, !0), window.addEventListener("pointercancel", w, !0), window.addEventListener("pointerdown", u, !0), o.gestures.hold && (t.holdTimer = setTimeout(() => {
g !== t || t.moved || (t.holdDone = !0, E(t.control, t.control.gestures.hold, t.control.label));
}, 550));
}), n.addEventListener("click", e), n.addEventListener("contextmenu", (d) => {
d.preventDefault(), d.stopPropagation(), o.gestures.hold && E(o, o.gestures.hold, o.label);
}), n.addEventListener("keydown", (d) => {
const t = d.key, { gestures: r } = o;
let u;
if ((t === "Enter" || t === " ") && d.shiftKey && r.hold) u = r.hold;
else if (t === "Enter" || t === " ") u = r.tap;
else if ((t === "Delete" || t === "Backspace") && r.remove) u = r.remove;
else if (r.drag && r.step && /^Arrow(Up|Down|Left|Right)$/.test(t)) {
const v = t === "ArrowUp" || t === "ArrowLeft" ? -1 : 1;
u = r.drag(r.axis === "x" ? { dx: v * r.step, dy: 0 } : { dx: 0, dy: v * r.step });
} else return;
d.preventDefault(), d.stopPropagation(), E(o, u, o.label);
});
}
return T(), {
update(n, o) {
b || (c = n, o && (s = o), g && !n.some((e) => e.id === g.control.id) ? g = null : g && (g = { ...g, control: n.find((e) => e.id === g.control.id) }), T());
},
remove() {
b = !0, clearTimeout(x), g && clearTimeout(g.holdTimer), a.remove();
}
};
}
Ie({ controls: De, draw: Ye });
export {
He as HINT_DELAY,
ze as RULE_CONTROL_EDITS,
Re as STRAY_PX,
y as controlInk,
Ye as drawRuleControls,
Ge as hintLines,
Xe as hintOf,
De as ruleControls,
Se as ruleControlsFamily,
Ze as ruleControlsLayoutOf
};
