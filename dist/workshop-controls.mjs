import { appearanceChips as $e, d as le, l as Ae, workshopLaneHeader as Ee, H as ye, L as Be, e as W, f as Se, registerRuleControls as Pe } from "./workshop-model.mjs";
import { r as Qe } from "./workshop-model.mjs";
const ae = 98, V = 88, we = 228, ce = 24, ve = 5, ue = 6, pe = 40, Te = 30;
function Ie(n) {
return n.kind === "pipeline" ? "pipeline" : n.kind === "launch-plan" || n.kind === "hiring-plan" ? "time" : n.kind === "nest" ? "nest" : Ae(n) ? "lanes" : null;
}
const Ce = (n) => n.behaviour?.rules ?? [], fe = (n, d) => n ? [{ kind: "remove_rule", rule: n.id }] : [{ kind: "add_rule", rule: d }], N = (n) => n && { ruleId: n.id }, De = (n, d) => n.lanes.find((u) => u.id === d)?.label ?? d, Oe = (n, d) => n.cards.filter((u) => u.laneId === d).length, he = (n, d, u) => Math.max(d, Math.min(u, n)), G = (n, d, u, f) => ({ x: Math.round(n - u / 2), y: Math.round(d - f / 2), width: Math.round(u), height: Math.round(f) }), xe = (n, d, u = !0) => Math.ceil((n.length * 13 * 0.55 + (u ? 22 : 0) + 24) * d);
function _e(n, d) {
const u = Ce(n).find((f) => f.kind === "capacity" && f.where === d.id);
return u ? { max: u.max, rule: u } : d.capacity !== void 0 ? { max: d.capacity } : null;
}
function se(n, d, u) {
const f = _e(n, d);
return (f?.max ?? null) === u ? [] : f?.rule ? u === null ? [{ kind: "remove_rule", rule: f.rule.id }] : [{ kind: "set_rule", rule: f.rule.id, max: u }] : f || !n.behaviour ? [{ kind: "set_lane_capacity", lane: { id: d.id }, capacity: u }] : u === null ? [] : [{ kind: "add_rule", rule: { kind: "capacity", where: d.id, max: u } }];
}
const He = (n, d, u = !1) => d === null ? n + " holds any number of cards" : n + " holds " + d + (u ? " (a warning only)" : "");
function be(n, d, u) {
const f = d === "lanes" ? Math.min(we, u.width) : u.width, a = d === "lanes" && !u.label ? Ee(n, u) : null, i = u.label ?? a?.label ?? { x: u.x + 6, y: u.y + 6, width: Math.min(we, u.width - 12) - ye, height: Be }, r = u.strip ?? a?.strip, s = r ? void 0 : u.value ?? a?.value, y = r?.y ?? Math.max(i.y + i.height, u.caption ? u.caption.y + u.caption.height : -1 / 0) + le;
return { label: i, value: s, strip: y, bar: r, slot: r ? 0 : ye, wide: f, below: (d === "lanes" || d === "pipeline" ? y + W : i.y + i.height) + 14 };
}
function Re(n, d, u = {}) {
const f = Ie(n);
if (!f) return [];
const a = he(u.scale ?? 1, 1, 3), i = 44 * a, r = { width: d?.width ?? n.lanes.length * 244, height: d?.height ?? ae + V }, s = d?.places ?? [], y = [], b = Ce(n);
let O = 0;
const Z = r.height + 18 * a, h = (o) => {
const l = o.look.label ?? "", t = o.look.shape ?? "chip", e = t === "step" ? i : Math.max(i, xe(l, a, !!o.look.icon));
y.push({ anchor: { kind: "board" }, ...o, look: { ...o.look, shape: t }, hit: { x: Math.round(O), y: Math.round(Z), width: e, height: Math.round(i) } }), O += e + 8 * a;
}, { rail: _, swatches: $ } = $e(n, s.map((o) => o.laneId)), A = (o, l, t, e) => ({
...e,
group: o,
anchor: { kind: "lane", id: l.laneId },
hintAt: { x: e.hit.x + e.hit.width / 2, y: t.below },
hintBounds: { left: l.x + 4, right: l.x + t.wide - 4 }
}), J = (o) => {
const l = $.find((v) => v.key === o), t = s.find((v) => v.laneId === o);
if (!l || !t) return null;
const e = be(n, f, t), m = e.bar ? e.label.x + W * 1.5 + le : e.label.x + e.label.width + le + W / 2;
if (m + W / 2 > t.x + t.width + 0.5) return null;
const c = n.lanes.find((v) => v.id === o)?.label ?? l.sentence.split(":")[0], p = l.now ?? "own", g = l.edit.color;
let w = e.bar ? e.strip + W / 2 : e.label.y + e.label.height / 2;
for (const v of [t.caption, e.value]) v && Se(G(m, w, W, W), v) && (w = Math.max(t.y + W / 2, v.y - W / 2));
const k = G(m, w, W, W);
return A(c, t, e, {
id: "color:" + l.key,
primitive: "look",
hit: k,
state: { value: l.now, sentence: l.sentence },
label: c + " color: " + p + ". Press for " + (g && g !== "none" ? g : "its own color") + ".",
hint: "Change color (now: " + p + ")",
look: { shape: "badge", icon: "color", swatch: l.swatch },
gestures: { tap: [l.edit] }
});
}, M = /* @__PURE__ */ new Set();
if (f === "lanes" || f === "pipeline") {
for (const o of n.lanes) {
const l = s.find((I) => I.laneId === o.id);
if (!l) continue;
const t = _e(n, o), e = t?.rule?.severity === "warn", m = b.find((I) => I.kind === "bin" && I.lane === o.id), c = !!m, p = o.label, g = Oe(n, o.id), w = Math.max(1, g), k = He(p, t?.max ?? null, e), v = be(n, f, l), L = v.wide, E = W, T = v.strip + E / 2, R = Math.max(v.label.x + v.label.width + v.slot, l.x + L - 6), C = { value: t?.max ?? null, sentence: k, ...N(t?.rule) }, B = (I) => y.push(A(p, l, v, I)), Y = J(o.id);
if (Y && (v.bar || y.push(Y), M.add(o.id)), f === "lanes")
B({
id: "bin:" + o.id,
primitive: "bin",
hit: G(v.label.x + E / 2, T, E, E),
pressed: c,
state: { value: c, sentence: m ? p + " is a bin: it archives the cards dropped in it" : p + " is not a bin", ...N(m) },
label: m ? p + " is a bin. Press to make it an ordinary column." : "Make " + p + " a bin that archives cards" + (t ? " (its limit goes)" : "") + ".",
look: { shape: "badge", icon: "bin", on: c },
gestures: { tap: m ? [{ kind: "remove_rule", rule: m.id }] : [...se(n, o, null), { kind: "add_rule", rule: { kind: "bin", lane: o.id } }] }
}), Y && v.bar && y.push(Y);
else if (o.role === "won" || !o.role) {
const I = !!o.role, S = I ? void 0 : b.find((de) => de.kind === "gate" && de.into === o.id), D = I || !!S, z = p + " needs an amount";
B({
id: "gate:" + o.id,
primitive: "gate",
hit: G(v.label.x + E / 2, T, E, E),
pressed: D,
...I && { disabled: !0, hint: "Always needs an amount" },
state: { value: D, sentence: D ? z : p + " takes any deal", ...N(S) },
label: I ? z + ". Every pipeline asks a won deal for one, so this stays on." : S ? z + ". Press to let any deal in." : "Make " + p + " need an amount.",
look: { shape: "badge", icon: "gate", on: D },
gestures: I ? {} : { tap: fe(S, { kind: "gate", into: o.id, needs: ["amount"] }) }
});
}
const F = t?.rule ? [{ kind: "set_rule", rule: t.rule.id, severity: e ? "refuse" : "warn" }] : void 0, ie = t && !t.rule ? w : 1, H = t ? t.max <= 1 ? null : t.max - 1 : null, j = t ? Math.min(ce, t.max + 1) : w, ne = f === "pipeline" ? "deal" : "card", X = !v.value && !v.bar && !c ? t ? "limit " + t.max : "no limit" : "", oe = Math.max(E, xe(X, 1, !1)), ee = X ? G(R - E - le - oe / 2, T, oe, E) : null, K = (v.value ?? ee ?? { x: R - E }).x - le - E / 2, te = H !== null && H < ie;
if (t && !c && B({
id: "capacity-minus:" + o.id,
primitive: "capacity",
hit: G(K, T, E, E),
state: C,
...te ? {
disabled: !0,
label: p + " holds " + g + " " + ne + "s now, so its limit of " + t.max + " cannot go lower. Move a " + ne + " out first.",
hint: "Holds " + g + ": cannot go lower",
look: { shape: "step", icon: "minus", on: !1 },
gestures: {}
} : {
label: t.max <= 1 ? "Remove the limit on " + p : p + ": hold one fewer " + ne + " (now " + t.max + ")",
hint: t.max <= 1 ? "Remove the limit" : "One fewer (now " + t.max + ")",
look: { shape: "step", icon: "minus", on: !0 },
gestures: { tap: se(n, o, H) }
}
}), ee && B({
id: "capacity-value:" + o.id,
primitive: "capacity",
hit: ee,
state: C,
label: k,
look: { shape: "value", label: X, on: !!t },
gestures: {}
}), !c && (!t || t.max < ce) && B({
id: "capacity-plus:" + o.id,
primitive: "capacity",
hit: G(R - E / 2, T, E, E),
state: C,
label: t ? p + ": hold one more " + ne + " (now " + t.max + ")" : "Give " + p + " a limit of " + j,
hint: t ? "One more (now " + t.max + ")" : "Give it a limit of " + j,
look: { shape: "step", icon: "plus", on: !!t },
gestures: { tap: se(n, o, j), ...F && { hold: F } }
}), f === "lanes" && !c) {
const I = (q) => l.y + ae + q * V - 6, S = l.y + l.height, D = Math.min(t ? I(t.max) : 1 / 0, S - 8 * a), z = (q) => {
const U = D + q;
return U > Math.max(S, D + V) + V * 0.75 ? null : he(t ? t.max + Math.round(q / V) : Math.round((U + 6 - l.y - ae) / V), ie, ce);
}, de = ({ dy: q }) => {
const U = z(q);
return !t && (U === null || U >= w + 1) ? [] : se(n, o, U);
};
y.push({
id: "capacity:" + o.id,
primitive: "capacity",
anchor: { kind: "lane", id: o.id },
group: p,
pointerOnly: !0,
hit: G(l.x + L / 2, Math.min(D, S - i / 2), Math.max(i * 2.4, 104 * a), i),
state: C,
label: k + ". Drag the line, or press the up and down arrows, to change it" + (t ? "; Delete removes it" : "") + (F ? "; Shift+Enter makes it " + (e ? "refuse" : "a warning only") : "") + ".",
look: { shape: "line", label: t ? "holds " + t.max : "no limit", on: !!t, warn: e, x1: l.x + 6, x2: l.x + L - 6, y: D },
gestures: {
drag: de,
step: V,
axis: "y",
preview: (q) => {
const U = z(q.dy);
return U ? "holds " + U : "No limit";
},
...F && { hold: F },
...t && { remove: se(n, o, null) }
}
});
}
}
if (f === "lanes") {
for (let l = 0; l + 1 < n.lanes.length; l++) {
const t = n.lanes[l], e = n.lanes[l + 1], m = s.find((L) => L.laneId === t.id), c = s.find((L) => L.laneId === e.id);
if (!m || !c || (m.row ?? 0) !== (c.row ?? 0)) continue;
const p = b.find((L) => L.kind === "path" && L.from === t.id && Array.isArray(L.to)), g = !!p?.to.includes(e.id), w = p ? g ? p.to.length === 1 ? [{ kind: "remove_rule", rule: p.id }] : [{ kind: "set_rule", rule: p.id, to: p.to.filter((L) => L !== e.id) }] : p.to.length >= 4 ? [] : [{ kind: "set_rule", rule: p.id, to: [...p.to, e.id] }] : [{ kind: "add_rule", rule: { kind: "path", from: t.id, to: [e.id] } }], k = g ? t.label + " → " + p.to.map((L) => De(n, L)).join(" or ") + " only" : "Cards move freely between " + t.label + " and " + e.label, v = (m.x + m.width + c.x) / 2;
y.push({
id: "path:" + t.id + ">" + e.id,
primitive: "path",
anchor: { kind: "edge", id: t.id, to: e.id },
hit: G(v, m.y + ae + V / 2, i, i),
pressed: g,
state: { value: g, sentence: k, ...N(p) },
label: g ? k + ". Press to let cards move freely." : "Make cards in " + t.label + " go only to " + e.label + ".",
look: { shape: "badge", icon: g ? "oneway" : "twoway", on: g },
gestures: { tap: w }
});
}
if (n.lanes.length < ve && s.length) {
const l = s.filter((c) => (c.row ?? 0) === 0), t = l[l.length - 1], e = t.x + Math.min(we, t.width) + 16 * a;
y.push({
id: "add-lane",
primitive: "addLane",
anchor: { kind: "board" },
hit: { x: Math.round(e), y: Math.round(t.y), width: Math.round(Math.max(i, 64 * a)), height: Math.round(Math.max(i, Math.min(t.height, ae + V))) },
state: { sentence: n.lanes.length + " of " + ve + " columns" },
label: "Add a column",
look: { shape: "ghost", icon: "plus" },
gestures: { tap: [{ kind: "add_lane", label: "New column" }] }
});
}
const o = b.find((l) => l.kind === "path" && l.from === "any" && l.noSkip);
h({
id: "path:any",
primitive: "path",
pressed: !!o,
state: { value: !!o, sentence: o ? "Cards move one column at a time" : "Cards may skip columns", ...N(o) },
label: o ? "Cards move one column at a time. Press to let them skip columns." : "Make cards move one column at a time.",
look: { label: "One column at a time", icon: "step", on: !!o },
gestures: { tap: fe(o, { kind: "path", from: "any", noSkip: !0 }) }
}), Ne(n, b, h);
}
}
if (f === "time") {
const o = n.kind === "hiring-plan" ? "Hires" : "Tasks", l = b.find((m) => m.kind === "snap"), t = l?.unit, e = t ? o + " snap to whole " + t + "s" : o + " do not snap";
if (h({
id: "snap",
primitive: "snap",
anchor: { kind: "axis" },
state: { value: t ?? null, sentence: e, ...N(l) },
label: e + ". Press for " + (t === "day" ? "whole weeks" : t === "week" ? "no snap" : "whole days") + ".",
look: { label: "Snap: " + (t === "day" ? "Day" : t === "week" ? "Week" : "Off"), icon: "snap", on: !!t },
gestures: { tap: l ? t === "day" ? [{ kind: "set_rule", rule: l.id, unit: "week" }] : [{ kind: "remove_rule", rule: l.id }] : [{ kind: "add_rule", rule: { kind: "snap", unit: "day" } }] }
}), n.kind === "launch-plan") {
const m = b.find((k) => k.kind === "deadline"), c = m?.severity === "warn", p = n.launch?.name === "go-live" ? "Go-live" : "Launch day";
h({
id: "deadline",
primitive: "deadline",
anchor: { kind: "axis" },
state: { value: m ? c ? "soft" : "hard" : null, sentence: m ? p + " is a " + (c ? "soft" : "hard") + " line" : p + " has no rule yet", ...N(m) },
label: m ? p + " is a " + (c ? "soft" : "hard") + " line. Press to make it " + (c ? "hard" : "soft") + "." : "Make " + p.toLowerCase() + " a hard line.",
look: { label: m ? c ? "Soft line" : "Hard line" : "Line: none", icon: "flag", on: !!m, warn: c },
gestures: {
tap: m ? [{ kind: "set_rule", rule: m.id, severity: c ? "refuse" : "warn" }] : [{ kind: "add_rule", rule: { kind: "deadline", at: "launch" } }],
...m && { remove: [{ kind: "remove_rule", rule: m.id }] }
}
});
const g = b.find((k) => k.kind === "cascade"), w = g?.onConflict;
h({
id: "cascade",
primitive: "cascade",
state: { value: w ?? null, sentence: w ? "A slip " + (w === "stop" ? "stops at" : "pushes") + " the tasks that wait on it" : "A slip does what the plan does by itself", ...N(g) },
label: (w ? "A slip " + (w === "stop" ? "stops at" : "pushes") + " what waits on it" : "No rule for a slip") + ". Press for " + (w === "push" ? "stop" : w === "stop" ? "no rule" : "push") + ".",
look: { label: "A slip: " + (w === "push" ? "pushes" : w === "stop" ? "stops" : "no rule"), icon: "push", on: !!w },
gestures: { tap: g ? w === "push" ? [{ kind: "set_rule", rule: g.id, onConflict: "stop" }] : [{ kind: "remove_rule", rule: g.id }] : [{ kind: "add_rule", rule: { kind: "cascade", onConflict: "push" } }] }
});
}
}
if (f === "nest") {
const o = n.nest?.layout;
if (o !== "matrix") {
const c = b.find((C) => C.kind === "depth"), p = c ? c.max : null, g = p ?? ue, w = -44 * a, k = 8 * a, v = Te * a, L = k + (g - 1) * v, E = (C) => {
const B = Math.round((L + C - k) / v) + 1;
return B > ue ? null : he(B, 1, ue);
}, T = (C) => C === null ? "Cards nest as deep as they like" : C === 1 ? "Cards nest one level deep" : "Cards nest up to " + C + " levels deep", R = (C) => C === p ? [] : C === null ? [{ kind: "remove_rule", rule: c.id }] : c ? [{ kind: "set_rule", rule: c.id, max: C }] : [{ kind: "add_rule", rule: { kind: "depth", max: C } }];
y.push({
id: "depth",
primitive: "depth",
anchor: { kind: "board" },
hit: G(w, L, i, i),
state: { value: p, sentence: T(p), ...N(c) },
label: T(p) + ". Drag the ladder, or press the up and down arrows, to change it" + (c ? "; Delete removes it" : "") + ".",
look: { shape: "ladder", rungs: ue, lit: g, on: !!c, y: k, x1: w, rungGap: v, label: p === null ? "any depth" : p + (p === 1 ? " level" : " levels") },
gestures: { drag: ({ dy: C }) => R(E(C)), preview: ({ dy: C }) => T(E(C)), step: v, axis: "y", ...c && { remove: R(null) } }
});
}
const l = b.find((c) => c.kind === "children" && !c.role), t = l ? l.max : null, e = Math.max(1, ...n.cards.map((c) => n.cards.filter((p) => p.parentId === c.id).length)), m = t === null ? "A card holds any number under it" : "A card holds at most " + t + " under it";
if (h({
id: "children",
primitive: "children",
pressed: !!l,
state: { value: t, sentence: m, ...N(l) },
label: m + ". Press to " + (l ? "remove the limit." : "give cards a limit of " + Math.min(pe, Math.max(e, 3)) + "."),
look: { label: t === null ? "Holds: any" : "Holds " + t, icon: "holds", on: !!l },
gestures: { tap: fe(l, { kind: "children", max: Math.min(pe, Math.max(e, 3)) }) }
}), l && h({
id: "children-minus",
primitive: "children",
state: { value: t, sentence: m },
label: t === null ? "No limit on how many a card holds" : t <= 1 ? "Remove the limit on how many a card holds" : "A card holds one fewer",
look: { shape: "step", icon: "minus", on: !!l },
gestures: { tap: t <= 1 ? [{ kind: "remove_rule", rule: l.id }] : [{ kind: "set_rule", rule: l.id, max: t - 1 }] }
}), l && t < pe && h({
id: "children-plus",
primitive: "children",
state: { value: t, sentence: m },
label: "A card holds one more",
look: { shape: "step", icon: "plus", on: !0 },
gestures: { tap: [{ kind: "set_rule", rule: l.id, max: t + 1 }] }
}), o === "clusters") {
const c = b.find((B) => B.kind === "emptyDrop"), p = c?.drop, g = n.lanes[1]?.label ?? "Unsorted";
h({
id: "empty-drop",
primitive: "emptyDrop",
state: { value: p ?? null, sentence: p === "unsorted" ? "A card let go in empty space goes to " + g : "A card let go in empty space starts a new pile", ...N(c) },
label: "Where a card let go in empty space goes: " + (p === "unsorted" ? g : p === "new-pile" ? "a new pile" : "a new pile (no rule)") + ". Press to change it.",
look: { label: "Far drop: " + (p === "unsorted" ? g : p === "new-pile" ? "new pile" : "no rule"), icon: "drop", on: !!c },
gestures: { tap: c ? p === "unsorted" ? [{ kind: "set_rule", rule: c.id, drop: "new-pile" }] : [{ kind: "remove_rule", rule: c.id }] : [{ kind: "add_rule", rule: { kind: "emptyDrop", drop: "unsorted" } }] }
});
const w = b.find((B) => B.kind === "rank"), k = w?.by, v = (n.nest?.fields ?? []).filter((B) => !B.flag).map((B) => ({ id: B.id, label: B.label })), L = [{ id: "count", label: "count" }, { id: "sources", label: "customers" }, ...v], E = k ? L.findIndex((B) => B.id === k) : -1, T = L[E + 1], R = (B) => L.find((Y) => Y.id === B)?.label ?? B ?? "", C = k ? "Piles rank by " + R(k) : "Piles keep their order";
h({
id: "rank",
primitive: "rank",
state: { value: k ?? null, sentence: C, ...N(w) },
label: C + ". Press for " + (T ? "rank by " + T.label : "no ranking") + ".",
look: { label: "Rank: " + (k ? R(k) : "off"), icon: "rank", on: !!w },
gestures: { tap: w ? T ? [{ kind: "set_rule", rule: w.id, by: T.id }] : [{ kind: "remove_rule", rule: w.id }] : [{ kind: "add_rule", rule: { kind: "rank", by: "count" } }] }
});
}
}
for (const o of _) h({ id: o.id, primitive: "look", pressed: o.on, state: { value: o.on, sentence: o.label }, label: o.said, look: { label: o.label, on: o.on }, gestures: { tap: [o.edit] } });
for (const o of $) {
if (M.has(o.key)) continue;
const l = J(o.key);
l && y.push(l);
}
return y;
}
const me = {
"after-answer": { chip: "Results: after you answer", sentence: "Each column shows what share of everyone chose it, once you have answered" },
always: { chip: "Results: always", sentence: "Each column shows what share of everyone chose it" },
host: { chip: "Results: host only", sentence: "Only the host sees what share of everyone chose each column" }
}, ke = ["after-answer", "always", "host"], Me = [140, 280, 500, 1e3];
function Ne(n, d, u) {
const f = d.find((i) => i.kind === "tally");
if (f) {
const i = String(f.show), r = ke[(ke.indexOf(i) + 1) % ke.length], s = me[i] ?? me["after-answer"], y = me[r];
u({
id: "tally",
primitive: "tally",
pressed: f.on !== !1,
state: { value: i, sentence: s.sentence, ruleId: f.id },
label: s.sentence + ". Press for: " + y.sentence.toLowerCase() + ".",
look: { label: s.chip, on: f.on !== !1 },
gestures: { tap: [{ kind: "set_rule", rule: f.id, show: r }] }
});
}
const a = d.find((i) => i.kind === "reveal");
if (a) {
const i = a.on !== !1, r = (a.notes ?? []).length, y = (r === 1 ? "One note" : r + " notes") + (i ? " stay hidden until you answer" : " show from the start");
u({
id: "reveal",
primitive: "reveal",
pressed: i,
state: { value: i, sentence: y, ruleId: a.id },
label: y + (i ? ". Press to show them from the start." : ". Press to keep them hidden until an answer."),
look: { label: i ? "Reveal after answer" : "Reveal: off", on: i },
gestures: { tap: [{ kind: "set_rule", rule: a.id, on: !i }] }
});
}
for (const i of d.filter((r) => r.kind === "write")) {
const r = i.maxChars, s = Me.find((b) => b > r) ?? Me[0], y = n.cards.find((b) => b.id === i.card)?.label || "The card";
u({
id: "write:" + String(i.card),
primitive: "write",
anchor: { kind: "card", id: String(i.card) },
state: { value: r, sentence: y + " takes " + r + " characters", ruleId: i.id },
label: y + " takes up to " + r + " characters" + (i.private ? ", kept private" : "") + ". Press for " + s + ".",
look: { label: "Room: " + r + " characters", on: !0 },
gestures: { tap: [{ kind: "set_rule", rule: i.id, maxChars: s }] }
});
}
}
const Fe = ["add_rule", "set_rule", "remove_rule", "set_lane_capacity", "add_lane", "set_appearance"], We = "http://www.w3.org/2000/svg", Xe = 400, Ge = 10, x = {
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
}, Ye = "var(--slatebox-board-font, system-ui, sans-serif)", je = (n) => /, *([^)]+)/.exec(n)?.[1] ?? n;
function P(n, d, u) {
const f = document.createElementNS(We, n);
for (const [a, i] of Object.entries(d)) f.setAttribute(a, String(i));
for (const a in u) {
const i = u[a] ?? "(";
/^(var\()?[^(\\]+$/.test(i) && (f.setAttribute(a, je(i)), f.style.setProperty(a, i));
}
return f;
}
function ge(n, d, u, f, a) {
const i = {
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
if (!n || !i[n]) return null;
const r = f / 12;
return P("path", {
d: i[n],
transform: `translate(${d} ${u}) scale(${r})`,
fill: "none",
"stroke-width": 1.7,
"stroke-linecap": "round",
"stroke-linejoin": "round",
"vector-effect": "non-scaling-stroke",
"pointer-events": "none"
}, { stroke: a });
}
function Q(n, d, u, f, a, i = "start", r = !1, s = !1) {
const y = P("text", {
x: n,
y: d,
"font-size": f,
"text-anchor": i,
"font-family": "system-ui, sans-serif",
"pointer-events": "none",
...r ? { "font-weight": 600 } : {},
...s ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
}, { fill: a, ...s ? { stroke: x.halo } : {} });
return y.style.setProperty("font-family", Ye), y.textContent = u, y;
}
const re = (n, d, u, f, a) => `M${n + a},${d} H${n + u - a} A${a},${a} 0 0 1 ${n + u},${d + a} V${d + f - a} A${a},${a} 0 0 1 ${n + u - a},${d + f} H${n + a} A${a},${a} 0 0 1 ${n},${d + f - a} V${d + a} A${a},${a} 0 0 1 ${n + a},${d} Z`;
function ze(n) {
const d = n.hint || n.label.split(/\.\s/)[0].replace(/\.$/, "").replace(/\s*\([^)]*\)/g, "");
return d.length > 42 ? d.slice(0, 41).replace(/\s+\S*$/, "") + "…" : d;
}
function Ue(n, d) {
if (n.length <= d) return [n];
const u = n.lastIndexOf(" ", d), f = u > 0 ? n.slice(0, u + 1) : n.slice(0, d);
let a = n.slice(f.length);
return a.length > d && (a = a.slice(0, d - 1).replace(/\s+\S*$/, "") + "…"), [f, a];
}
function Le(n, d, u, f) {
const a = P("g", { "pointer-events": "none" }), { hit: i, look: r } = n, s = i.height / 44, y = i.x + i.width / 2, b = i.y + i.height / 2, O = r.warn ? x.warn : x.line, Z = r.on ? O : x.offLine;
if (r.shape === "line") {
const h = (r.y ?? b) + d.dy;
a.appendChild(P("line", {
x1: r.x1 ?? i.x,
x2: r.x2 ?? i.x + i.width,
y1: h,
y2: h,
"stroke-width": r.on ? 2.5 : 1.5,
"stroke-dasharray": r.on ? "8 5" : "3 5",
"stroke-linecap": "round",
...r.on ? {} : { opacity: 0.7 }
}, { stroke: Z }));
const _ = u ?? (n.pointerOnly ? "" : r.label ?? ""), $ = _ || f ? Math.max(84 * s, (Math.max(_.length, f ? 7 : 0) * 13 * 0.56 + 40) * s) : 40 * s, A = 26 * s;
a.appendChild(P("path", { d: re(y - $ / 2, h - A / 2, $, A, A / 2), "stroke-width": 1.5 }, { fill: r.on ? x.off : x.chip, stroke: Z })), a.appendChild(P("path", {
d: `M${y - $ / 2 + 10 * s} ${h - 2 * s} l${4 * s} ${-4 * s} l${4 * s} ${4 * s} M${y - $ / 2 + 10 * s} ${h + 2 * s} l${4 * s} ${4 * s} l${4 * s} ${-4 * s}`,
fill: "none",
"stroke-width": 1.6,
"stroke-linecap": "round",
"stroke-linejoin": "round"
}, { stroke: r.on ? O : x.ink })), (_ || f) && a.appendChild(Q(y + 8 * s, h + 4.5 * s, f ? "Saving…" : _, 13 * s, x.ink, "middle", !!r.on));
} else if (r.shape === "value") {
const h = Math.min(30, i.height - 8), _ = b - h / 2;
a.appendChild(P("path", { d: re(i.x, _, i.width, h, h / 2), "stroke-width": 1 }, { fill: r.on ? x.off : x.chip, stroke: x.offLine })), a.appendChild(Q(y, b + 4.5, r.label ?? "", 13, x.ink, "middle", !!r.on));
} else if (r.shape === "chip") {
const h = 30 * s, _ = b - h / 2;
a.appendChild(P(
"path",
{ d: re(i.x, _, i.width, h, h / 2), "stroke-width": 1.2, ...r.warn ? { "stroke-dasharray": "3 3" } : {} },
{ fill: r.on ? x.on : x.chip, stroke: r.on ? x.on : x.offLine }
));
const $ = r.on ? x.onInk : x.ink, A = ge(r.icon, i.x + 12 * s, b - 6.5 * s, 13 * s, $);
A && a.appendChild(A), a.appendChild(Q(i.x + (A ? 32 : 14) * s, b + 4.5 * s, f ? "Saving…" : r.label ?? "", 13 * s, $, "start", !!r.on));
} else if (r.shape === "badge" || r.shape === "step") {
const h = (r.shape === "step" ? 13 : 15) * s, _ = r.shape === "badge" && !!r.on;
a.appendChild(P(
"circle",
{ cx: y, cy: b, r: h, "stroke-width": 1.4 },
{ fill: r.swatch ?? (_ ? x.on : x.off), stroke: r.swatch ? x.ink : _ ? x.on : r.shape === "step" && r.on ? O : x.offLine }
));
const $ = ge(r.icon, y - 7 * s, b - 7 * s, 14 * s, _ ? x.onInk : x.ink);
$ && a.appendChild($), f && a.appendChild(P("circle", { cx: y, cy: b, r: h + 3 * s, fill: "none", "stroke-width": 2, "stroke-dasharray": "4 4" }, { stroke: x.line }));
} else if (r.shape === "ghost") {
const h = Math.min(s, i.width / 64);
a.appendChild(P("path", { d: re(i.x, i.y, i.width, i.height, 10 * h), "stroke-width": 1.6, "stroke-dasharray": "6 5" }, { fill: "none", stroke: x.ghost }));
const _ = ge("plus", y - 9 * h, b - 16 * h, 18 * h, x.ink);
_ && a.appendChild(_), a.appendChild(Q(y, b + 18 * h, f ? "Adding…" : "Column", 12 * h, x.ink, "middle"));
} else if (r.shape === "ladder") {
const h = r.x1 ?? y, _ = r.y ?? i.y, $ = r.rungGap ?? 30 * s, A = r.rungs ?? 6, J = Math.max(1, Math.min(A, Math.round((r.lit ?? A) + d.dy / $))), M = _ + (A - 1) * $;
for (const t of [-10 * s, 10 * s]) a.appendChild(P("line", { x1: h + t, x2: h + t, y1: _ - 6 * s, y2: M + 6 * s, "stroke-width": 1.5 }, { stroke: x.offLine }));
for (let t = 0; t < A; t++) {
const e = t < J && (r.on || d.dy);
a.appendChild(P("line", { x1: h - 10 * s, x2: h + 10 * s, y1: _ + t * $, y2: _ + t * $, "stroke-width": e ? 3 : 1.5, "stroke-linecap": "round" }, { stroke: e ? O : x.offLine }));
}
const o = _ + (J - 1) * $, l = u ?? r.label ?? "";
a.appendChild(P("circle", { cx: h, cy: o, r: 12 * s, "stroke-width": 1.6 }, { fill: x.off, stroke: r.on ? O : x.ink })), a.appendChild(P("path", { d: `M${h - 4 * s} ${o - 1 * s} l${4 * s} ${-4 * s} l${4 * s} ${4 * s} M${h - 4 * s} ${o + 1 * s} l${4 * s} ${4 * s} l${4 * s} ${-4 * s}`, fill: "none", "stroke-width": 1.5 }, { stroke: x.ink })), a.appendChild(Q(h, _ - 16 * s, f ? "Saving…" : "Depth", 12 * s, x.ink, "middle", !0, !0)), (u || d.dy) && a.appendChild(Q(h + 18 * s, o + 4 * s, l, 12 * s, x.ink, "start", !0, !0));
}
return a;
}
function Ve(n, d, u, f = {}) {
const a = n?.canvas?.node;
if (!a || typeof document > "u") return { update() {
}, remove() {
} };
const i = P("g", { "data-rule-controls": "", "data-board-scope": d, role: "group", "aria-label": "How this board behaves: controls", "data-export-never": "" });
let r = u, s = f.origin ?? { x: 0, y: 0 }, y = !1, b = null, O = null, Z, h = null;
const _ = (M) => {
const o = i.getScreenCTM?.();
if (!o || typeof a.createSVGPoint != "function") return { x: M.clientX, y: M.clientY };
const l = a.createSVGPoint();
l.x = M.clientX, l.y = M.clientY;
const t = l.matrixTransform(o.inverse());
return { x: t.x, y: t.y };
};
async function $(M, o, l) {
if (!o?.length || b || y) return;
b = M.id, A();
let t = !1;
try {
t = !!await f.onRuleEdit?.(o, l);
} catch {
t = !1;
}
if (b = null, y) return;
O = { id: M.id, ok: t, until: Date.now() + 2e3 }, clearTimeout(Z), Z = setTimeout(() => {
O = null, A();
}, 2e3), A();
const e = r.find((m) => m.id === M.id);
f.announce?.(t ? (e?.state.sentence ?? l) + "." : "Not changed.");
}
function A() {
if (y) return;
const M = document.activeElement, o = M && i.contains(M) ? M.getAttribute("data-rule-control") : null;
for (; i.firstChild; ) i.removeChild(i.firstChild);
i.setAttribute("transform", `translate(${s.x} ${s.y})`);
const l = /* @__PURE__ */ new Map(), t = (e, m) => {
if (!e.group) {
i.appendChild(m);
return;
}
let c = l.get(e.group);
c || (c = P("g", { role: "group", "aria-label": e.group + " controls", "data-rule-group": e.group }), l.set(e.group, c), i.appendChild(c)), c.appendChild(m);
};
for (const e of r) {
if (e.look.shape === "value") {
const S = P("g", { "data-rule-readout": e.id, "aria-hidden": "true", "pointer-events": "none" });
S.appendChild(Le(e, { dy: 0 }, null, !1)), t(e, S);
continue;
}
const m = h?.control.id === e.id && h.moved, c = m ? h.delta : { dx: 0, dy: 0 }, p = m ? e.gestures.preview?.(c) ?? null : null, g = P("g", {
"data-rule-control": e.id,
"data-primitive": e.primitive,
role: e.gestures.drag ? "slider" : "button",
tabindex: e.pointerOnly ? -1 : 0,
...e.pointerOnly ? { "aria-hidden": "true" } : {},
...e.disabled ? { "aria-disabled": "true" } : {},
"aria-label": e.label,
...e.pressed !== void 0 && !e.gestures.drag ? { "aria-pressed": String(e.pressed) } : {},
...e.gestures.drag ? { "aria-valuetext": e.state.sentence } : {},
cursor: e.disabled ? "not-allowed" : e.gestures.drag ? e.gestures.axis === "x" ? "ew-resize" : "ns-resize" : "pointer"
});
g.style.setProperty("outline", "none");
const w = Le(e, c, p, b === e.id);
e.disabled && w.setAttribute("opacity", "0.5"), g.appendChild(w);
const { hit: k } = e, v = P("rect", {
x: k.x,
y: k.y + (e.look.shape === "line" || e.look.shape === "ladder" ? c.dy : 0),
width: k.width,
height: k.height,
rx: Math.min(k.width, k.height) / 2,
"pointer-events": "all",
"data-rule-hit": ""
}, { fill: "transparent" });
v.style.setProperty("touch-action", "none"), g.appendChild(v);
const L = P("rect", {
x: k.x - 3,
y: k.y - 3 + (e.look.shape === "line" ? c.dy : 0),
width: k.width + 6,
height: k.height + 6,
rx: Math.min(k.width, k.height) / 2 + 3,
fill: "none",
"stroke-width": 2.5,
"pointer-events": "none",
"data-rule-focus": "",
opacity: 0
}, { stroke: x.line });
g.appendChild(L);
const E = P("title", {});
E.textContent = e.label, g.appendChild(E);
const T = Math.min(k.width, k.height) / 44, R = e.look.shape === "line" || e.look.shape === "ladder" ? null : ze(e), C = 12 * T, B = C * 0.58, Y = 8 * T, F = C * 1.3, ie = e.hintBounds ? e.hintBounds.right - e.hintBounds.left : 1 / 0, H = R ? Ue(R, Math.max(8, Math.floor((ie - Y * 2) / B))) : [], j = H.length ? Math.max(...H.map((S) => S.trimEnd().length)) * B + Y * 2 : 0, ne = 22 * T + (H.length - 1) * F;
let X = e.hintAt?.x ?? k.x + k.width / 2;
const oe = e.hintAt?.y ?? k.y - 8 * T;
if (e.hintBounds) {
const { left: S, right: D } = e.hintBounds;
X = j >= D - S ? (S + D) / 2 : Math.max(S + j / 2, Math.min(D - j / 2, X));
}
const ee = H.length ? P(
"path",
{ d: re(X - j / 2, oe - 16 * T, j, ne, 11 * T), "stroke-width": 1, "pointer-events": "none", "data-rule-hint-back": "" },
{ fill: x.off, stroke: x.offLine }
) : null, K = H.length ? Q(X, oe, H.length === 1 ? H[0] : "", C, x.ink, "middle", !0, !1) : null;
K && H.length > 1 && H.forEach((S, D) => {
const z = P("tspan", { x: X, dy: D ? F : 0 });
z.textContent = S, K.appendChild(z);
});
const te = (S) => {
for (const D of [ee, K])
D?.setAttribute("opacity", S ? "1" : "0"), D?.setAttribute("visibility", S ? "visible" : "hidden");
};
ee && K && (K.setAttribute("data-rule-hint", ""), g.appendChild(ee), g.appendChild(K), te(!1));
let I;
if (g.addEventListener("focus", () => {
L.setAttribute("opacity", "1"), te(!0);
}), g.addEventListener("blur", () => {
L.setAttribute("opacity", "0"), te(!1);
}), g.addEventListener("pointerenter", () => {
clearTimeout(I), I = setTimeout(() => {
!y && g.isConnected && te(!0);
}, Xe);
}), g.addEventListener("pointerleave", () => {
clearTimeout(I), document.activeElement !== g && te(!1);
}), J(g, e), O?.id === e.id && O.until > Date.now()) {
const S = O.ok ? e.state.sentence : "Not changed";
g.appendChild(Q(X, e.hintAt ? oe : k.y - 8 * (k.height / 44), S, 13 * T, O.ok ? x.line : x.refuse, "middle", !0, !0)), g.setAttribute("data-rule-flash", S);
}
t(e, g);
}
a.lastChild !== i && a.appendChild(i), o && i.querySelector(`[data-rule-control="${CSS.escape ? CSS.escape(o) : o}"]`)?.focus({ preventScroll: !0 });
}
function J(M, o) {
const l = (t) => t.stopPropagation();
M.addEventListener("mousedown", l), M.addEventListener("touchstart", l, { passive: !0 }), M.addEventListener("dblclick", (t) => {
t.stopPropagation(), t.preventDefault();
}), M.addEventListener("pointerdown", (t) => {
if (t.stopPropagation(), t.preventDefault(), b || h) return;
const e = {
control: o,
start: _(t),
delta: { dx: 0, dy: 0 },
moved: !1,
holdDone: !1,
pointerId: t.pointerId,
client: { x: t.clientX, y: t.clientY },
strayed: !1
};
h = e;
const m = () => {
e.strayed = !0, clearTimeout(e.holdTimer);
}, c = (w) => {
h === e && w.pointerId !== e.pointerId && m();
}, p = (w) => {
if (h !== e || w.pointerId !== e.pointerId) return;
if (!e.control.gestures.drag) {
Math.hypot(w.clientX - e.client.x, w.clientY - e.client.y) >= Ge && m();
return;
}
const k = _(w), v = { dx: k.x - e.start.x, dy: k.y - e.start.y };
!e.moved && Math.hypot(v.dx, v.dy) < 5 || (w.preventDefault(), e.moved = !0, clearTimeout(e.holdTimer), e.delta = e.control.gestures.axis === "x" ? { dx: v.dx, dy: 0 } : { dx: 0, dy: v.dy }, A());
}, g = (w) => {
if (w.pointerId !== e.pointerId || (window.removeEventListener("pointermove", p, !0), window.removeEventListener("pointerup", g, !0), window.removeEventListener("pointercancel", g, !0), window.removeEventListener("pointerdown", c, !0), h !== e)) return;
h = null, clearTimeout(e.holdTimer);
const k = e.control;
if (w.type === "pointercancel" || e.holdDone || e.strayed && !e.moved) {
A();
return;
}
if (w.stopPropagation(), e.moved && k.gestures.drag) {
const v = k.gestures.preview?.(e.delta) ?? k.label, L = k.gestures.drag(e.delta);
A(), $(k, L, v);
} else k.gestures.tap ? $(k, k.gestures.tap, k.label) : A();
};
window.addEventListener("pointermove", p, !0), window.addEventListener("pointerup", g, !0), window.addEventListener("pointercancel", g, !0), window.addEventListener("pointerdown", c, !0), o.gestures.hold && (e.holdTimer = setTimeout(() => {
h !== e || e.moved || (e.holdDone = !0, $(e.control, e.control.gestures.hold, e.control.label));
}, 550));
}), M.addEventListener("click", l), M.addEventListener("contextmenu", (t) => {
t.preventDefault(), t.stopPropagation(), o.gestures.hold && $(o, o.gestures.hold, o.label);
}), M.addEventListener("keydown", (t) => {
const e = t.key, { gestures: m } = o;
let c;
if (e === "Enter" || e === " ") c = t.shiftKey && m.hold || m.tap;
else if ((e === "Delete" || e === "Backspace") && m.remove) c = m.remove;
else if (m.drag && m.step && /^Arrow(Up|Down|Left|Right)$/.test(e)) {
const p = e === "ArrowUp" || e === "ArrowLeft" ? -1 : 1;
c = m.drag(m.axis === "x" ? { dx: p * m.step, dy: 0 } : { dx: 0, dy: p * m.step });
} else return;
t.preventDefault(), t.stopPropagation(), $(o, c, o.label);
});
}
return A(), {
update(M, o) {
if (y) return;
r = M, o && (s = o);
const l = h && M.find((t) => t.id === h.control.id);
l ? h.control = l : h = null, A();
},
remove() {
y = !0, clearTimeout(Z), h && clearTimeout(h.holdTimer), i.remove();
}
};
}
Pe({ controls: Re, draw: Ve });
export {
Xe as HINT_DELAY,
Fe as RULE_CONTROL_EDITS,
Ge as STRAY_PX,
x as controlInk,
Ve as drawRuleControls,
Ue as hintLines,
ze as hintOf,
Re as ruleControls,
Ie as ruleControlsFamily,
Qe as ruleControlsLayoutOf
};
