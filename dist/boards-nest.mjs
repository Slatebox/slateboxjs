import { partNotes as me, headlessDrag as we, inside as P, tint as L, o as xe, w as ye, partsGeometry as ge, registerBoardKit as ke } from "./boards.mjs";
import { createBoardLayer as Ie, applyWorkshopEdits as F, appearanceEditsBetween as Me, H as ee, layerInk as Z } from "./workshop-model.mjs";
import { nestKids as H, nestAreas as q, nestSubtree as J, nestPlace as Y, checkNest as re, nestLegal as oe, nestEmptyDrop as le, nestRules as ze, nestRoots as de, nestCardText as Se } from "./workshop-nest.mjs";
import { nestScores as K, nestAxes as ce, nestQuadrants as ve, quadrantOf as _e } from "./workshop-nest-plus.mjs";
const Ae = {
  pile: "#fbdfac",
  theme: "#efd7dc",
  outcome: "#d5e9e3",
  opportunity: "#dedef4",
  problem: "#efd7dc",
  cause: "#fbdfac",
  action: "#dcebf3",
  objective: "#d5e9e3",
  "key result": "#dedef4",
  initiative: "#dcebf3",
  manager: "#d5e9e3",
  "open role": "#f3eee0",
  designer: "#efd7dc"
}, Oe = (e) => Ae[e.role ?? ""] ?? "#fffdf6", N = 64, G = 8, U = 220, j = 84, Ee = 1.3, ne = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, C = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", ae = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function fe(e) {
  const t = !!e.narrow, d = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: d, left: t ? 8 : U + 16, top: t ? 56 : j + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function $e(e, t, d, r = 0) {
  const s = e.left + t / 10 * e.size, o = e.top + (10 - d) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, s - e.w / 2 + r)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, o - e.h / 2 + r)) };
}
function De(e, t) {
  const d = (r) => Math.max(0, Math.min(10, Math.round(r)));
  return { x: d((t.x + e.w / 2 - e.left) / e.size * 10), y: d(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function Q(e, t) {
  const d = [], r = (s, o) => {
    d.push({ card: s, depth: o });
    for (const f of H(e, s.id)) r(f, o + 1);
  };
  for (const s of de(e, t)) r(s, 0);
  return d;
}
const te = (e, t) => ye(Se(e, t), t);
function T(e, t = {}) {
  const d = C(e, t), { main: r, tray: s } = q(e), o = [], f = t.lesson && d === "tree" ? Ee : 1, a = (l) => Math.round(l * f), h = (l, k, M, v, S) => {
    o.push({ name: "lane-" + l, x: k, y: M, width: v - ee, height: a(40), text: e.lanes.find((O) => O.id === l).label, fill: l === s ? "#e9e5da" : "#d5e9e3", fontSize: a(16) }), o.push({ name: "caption-" + l, x: k, y: M + a(44), width: v, height: a(26), text: S, fill: "transparent", lineWidth: 0, fontSize: a(14) });
  }, c = (l) => ze.caption(e, l), x = (l, k, M, v, S = N) => o.push({ name: "card-" + l.id, x: k, y: M, width: v, height: S, text: te(e, l), fill: Oe(l), fontSize: a(14) });
  if (d === "matrix") {
    const l = fe(t), k = ce(e), M = (w) => (e.behaviour?.rules ?? []).find((I) => I.on && I.kind === "quadrant" && I.quadrant === w);
    for (const w of ve) {
      const I = l.left + (w.high[0] ? l.size / 2 : 0), D = l.top + (w.high[1] ? 0 : l.size / 2), n = e.cards.filter((u) => _e(e, u) === w.id).length, i = M(w.id);
      o.push({ name: "column-q-" + w.id, x: I, y: D, width: l.size / 2, height: l.size / 2, fill: L(ne[w.id], 0.35), line: L(ne[w.id], 0.1) }), o.push({
        name: "caption-q-" + w.id,
        x: I + 6,
        y: D + (w.high[1] ? 6 : l.size / 2 - 32),
        width: l.size / 2 - 12 - ee,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: l.narrow ? 12 : 14,
        text: w.label + " · " + (i ? n + " / " + i.max : String(n)),
        ...i && n > i.max && { ink: xe.ink }
      });
    }
    o.push({ name: "caption-axis-y", x: l.left, y: l.top - 26, width: 200, height: 22, text: "↑ " + k.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), o.push({ name: "caption-axis-x", x: l.left + l.size - 200, y: l.top + l.size + 4, width: 200, height: 22, text: k.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const v = /* @__PURE__ */ new Map();
    for (const w of e.cards) {
      const I = K(e, w);
      if (!I) continue;
      const D = I.x + ":" + I.y, n = (v.get(D) ?? 0) * 8;
      v.set(D, (v.get(D) ?? 0) + 1);
      const i = $e(l, I.x, I.y, n);
      o.push({ name: "card-" + w.id, x: i.x, y: i.y, width: l.w, height: l.h, text: te(e, w), fill: "#fffdf6", fontSize: l.narrow ? 11 : 13 });
    }
    const S = Q(e, s);
    let O, $;
    if (l.narrow) {
      let w = l.top + l.size + 34;
      h(s, 8, w, l.size, c(s)), w += 76, S.forEach(({ card: I }) => {
        x(I, 8, w, l.size, 40), w += 46;
      }), O = l.size + 16, $ = w + 10, o.unshift({ name: "column-" + s, x: 2, y: l.top + l.size + 30, width: O - 4, height: $ - l.top - l.size - 30, fill: L("#e9e5da", 0.5), line: L("#e9e5da", 0.1) });
    } else
      h(s, 8, 6, U - 16, c(s)), S.forEach(({ card: w }, I) => x(w, 8, j + I * (N + G), U - 16)), O = l.left + l.size + 16, $ = Math.max(j + Math.max(1, S.length + 1) * (N + G), l.top + l.size + 34), o.unshift({ name: "column-" + s, x: 2, y: 0, width: U - 4, height: $, fill: L("#e9e5da", 0.5), line: L("#e9e5da", 0.1) });
    return h(r, l.left, l.narrow ? 0 : 6, l.narrow ? l.size : Math.min(l.size, 640), c(r)), o.splice(o.findIndex((w) => w.name === "caption-" + r), 1), o.unshift({ name: "column-" + r, x: l.left - 6, y: (l.narrow, 0), width: l.size + 12, height: l.top + l.size + 30, fill: L("#d5e9e3", 0.75), line: L("#d5e9e3", 0.1) }), { parts: o, width: O, height: $ };
  }
  if (d === "outline") {
    const l = Math.max(300, t.width ?? 358);
    let k = 0;
    for (const M of [r, s]) {
      const v = k;
      h(M, 8, k + 6, l - 16, c(M)), k += 82;
      for (const { card: S, depth: O } of Q(e, M))
        x(S, 8 + 20 * O, k, l - 16 - 20 * O, 44), k += 52;
      k += 44, o.unshift({ name: "column-" + M, x: 2, y: v, width: l - 4, height: k - v, fill: L(M === s ? "#e9e5da" : "#d5e9e3", 0.6), line: L("#d5e9e3", 0.1) }), k += 10;
    }
    return { parts: o, width: l, height: k };
  }
  const p = a(U), m = a(j), y = a(N), g = Q(e, s), A = !!t.lesson && !g.length;
  h(s, 8, 6, p - 16, c(s)), g.forEach(({ card: l }, k) => x(l, 8, m + k * (y + G), p - 16, y));
  const z = A ? m + 8 : m + Math.max(1, g.length + 1) * (y + G), _ = p + 16;
  let E, B;
  if (d === "clusters") {
    const M = de(e, r);
    let v = j, S = 0;
    M.forEach((O, $) => {
      $ && $ % 4 === 0 && (v += S + 16, S = 0);
      const w = _ + $ % 4 * 220;
      let I = v;
      const D = (n, i) => {
        x(n, w + 12 * i, I, 208 - 12 * i, i ? N : 56), I += (i ? N : 56) + 6;
        for (const u of H(e, n.id)) D(u, i + 1);
      };
      D(O, 0), S = Math.max(S, I - v);
    }), E = _ + 4 * 220 + 8, B = Math.max(z, v + S + N + 40), h(r, _, 6, Math.min(E - _ - 8, 640), c(r));
  } else {
    const l = a(192), k = y + a(44), M = ae(e, t) ? e.nest.owners : [], v = m + (M.length ? 64 : 0);
    M.forEach((w, I) => {
      const D = e.cards.filter((n) => n.owner === w.id).length;
      o.push({ name: "caption-owner-" + w.id, x: _ + I * 152, y: j - 4, width: 140, height: 52, text: w.label + `
` + D, fill: "#f3eee0", fontSize: 14 });
    });
    let S = 0, O = 0;
    const $ = (w, I) => {
      O = Math.max(O, I);
      const n = H(e, w.id).map((u) => $(u, I + 1)), i = n.length ? (n[0] + n[n.length - 1]) / 2 : S++;
      return x(w, _ + i * l, v + I * k, a(176), y), i;
    };
    for (const w of H(e, null, r)) $(w, 0);
    E = _ + Math.max(3, S, M.length * 152 / l) * l + 8, B = Math.max(z, v + (O + 1) * k + a(56)), h(r, _, 6, Math.min(E - _ - 8, 640), c(r));
  }
  return o.unshift(
    { name: "column-" + r, x: _ - 6, y: 0, width: E - _ + 4, height: B, fill: L("#d5e9e3", 0.75), line: L("#d5e9e3", 0.1) },
    { name: "column-" + s, x: 2, y: 0, width: p - 4, height: A ? z : B, fill: L("#e9e5da", 0.5), line: L("#e9e5da", 0.1), ...A && { borderStyle: "dashed" } }
  ), { parts: o, width: E, height: B };
}
function Re(e, t) {
  if (C(e, t.layout) !== "tree") return [];
  const { parts: d } = T(e, t.layout), r = new Map(d.map((s) => [s.name, s]));
  return e.cards.flatMap((s) => {
    const o = s.parentId && r.get("card-" + s.parentId), f = r.get("card-" + s.id);
    if (!o || !f) return [];
    const a = o.x + o.width / 2, h = o.y + o.height, c = f.x + f.width / 2, x = f.y, p = (h + x) / 2;
    return [{ t: "path", d: `M ${a} ${h} V ${p} H ${c} V ${x}`, color: Z.week, width: 2 }];
  }).concat(Be(e, r));
}
function Be(e, t) {
  if (e.truth?.t !== "parents") return [];
  const d = [];
  for (const [r, s] of Object.entries(e.truth.parent)) {
    if (s === null) continue;
    const o = e.cards.find((A) => A.id === r), f = t.get("card-" + s), a = t.get("card-" + r);
    if (!o || !f || !a) continue;
    const h = f.x + f.width / 2, c = f.y + f.height, x = a.x + a.width / 2, p = a.y;
    if (o.parentId === s) {
      const A = (c + p) / 2;
      d.push({ t: "path", d: `M ${h} ${c} V ${A} H ${x} V ${p}`, color: Z.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const m = a.x + a.width / 2, y = a.y, g = Math.atan2(c - y, h - m) * 180 / Math.PI;
    d.push({ t: "path", d: `M ${m} ${y} L ${h} ${c}`, color: Z.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x: h, y: c, angle: g } });
  }
  return d;
}
function V(e, t, d) {
  for (let r = e.length - 1; r >= 0; r--) {
    const s = e[r];
    if (s.name.startsWith("card-") && !d.has(s.name.slice(5)) && P(s, t)) return s.name.slice(5);
  }
  return null;
}
function b(e, t, d) {
  const r = e.cards.find((s) => s.id === d);
  return r.laneId === q(e).tray ? null : t === "tree" || !r.parentId || e.cards.some((s) => s.parentId === d) ? d : r.parentId;
}
function Le(e, t, d, r, s, o) {
  const f = e.cards.find((p) => p.id === d);
  if (b(e, t, d) === d) return { laneId: f.laneId, under: d, before: null };
  const h = f.parentId ?? null, c = (h ? H(e, h) : H(e, null, f.laneId)).filter((p) => p.id !== o), x = r.y > s.y + s.height / 2;
  return { laneId: f.laneId, under: h, before: x ? c[c.findIndex((p) => p.id === d) + 1]?.id ?? null : d };
}
function X(e, t, d, r, s) {
  if (t !== "tree") return null;
  const o = new Set(J(e, r)), f = oe(e, r);
  let a = null, h = 80;
  for (const c of d) {
    const x = c.name.slice(5), p = c.name.startsWith("card-") && c.y <= s.y && !o.has(x) && f.find((y) => y.spot.under === x && y.spot.before === null), m = Math.hypot(Math.max(c.x - s.x, 0, s.x - c.x - c.width), Math.max(c.y - s.y, 0, s.y - c.y - c.height));
    p && m <= h && (a = p.next, h = m);
  }
  return a;
}
const qe = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function se(e, t, d, r, s) {
  const { main: o, tray: f } = q(e);
  return e.cards.find((a) => a.id === r)?.laneId !== f || t === "outline" && H(e, null, o).length ? !1 : P(d.find((a) => a.name === "column-" + o), s) && !V(d, s, /* @__PURE__ */ new Set());
}
function ie(e, t) {
  const { main: d, tray: r } = q(e), s = e.cards.find((c) => c.id === t);
  if (!s || s.laneId !== r) return null;
  const o = le(e, t);
  if (o) return { board: o };
  if ((e.behaviour?.rules ?? []).find((c) => c.on && c.kind === "emptyDrop")?.drop === "unsorted" && H(e, null, d).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const a = Y(e, t, { laneId: d, under: null, before: null });
  if (!a) return null;
  const h = e.behaviour ? re(e, a) : null;
  return h && "refused" in h ? { refused: h.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: d } }, to: "to " + e.lanes[0].label } } : { board: a };
}
function He(e, t) {
  const d = [], r = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, i] of t.nest?.aliases ?? [])
    !r.has(n) && e.cards.some((u) => u.id === n) && !t.cards.some((u) => u.id === n) && d.push({ kind: "merge_cards", card: { id: n }, into: { id: i } });
  let s = e;
  if (d.length) {
    const n = F(e, d);
    "refused" in n || (s = n.workshop);
  }
  const o = new Map(s.cards.map((n) => [n.id, n])), f = /* @__PURE__ */ new Set(), a = [], h = [], c = [], x = [], p = [], m = [], y = [];
  for (const n of t.cards) {
    if (o.has(n.id) || n.parentId || n.role !== "pile") continue;
    const i = t.cards.filter((u) => u.parentId === n.id);
    i.length !== 1 || !o.has(i[0].id) || (a.push({ kind: "start_pile", card: { id: i[0].id }, ...n.label !== "New pile" && { label: n.label } }), f.add(n.id).add(i[0].id));
  }
  for (const n of s.cards) t.cards.some((i) => i.id === n.id) || h.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (s.nest?.fields ?? []).some((i) => i.id === n.id) || c.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const i = (s.nest?.fields ?? []).find((u) => u.id === n.id);
    i && i.label !== n.label && c.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (s.nest?.owners ?? []).some((i) => i.id === n.id) || c.push({ kind: "add_owner", label: n.label });
  t.nest && s.nest?.layout !== t.nest.layout && c.push({ kind: "set_layout", layout: t.nest.layout });
  const g = ce(t), A = new Set(g ? t.cards.filter((n) => {
    const i = o.get(n.id), u = K(t, n);
    if (!u || f.has(n.id)) return !1;
    const R = i && K(s, i);
    return !R || R.x !== u.x || R.y !== u.y;
  }).map((n) => n.id) : []), z = [...A].map((n) => {
    const i = K(t, t.cards.find((u) => u.id === n));
    return { kind: "score_card", card: { id: n }, x: i.x, y: i.y };
  }), _ = t.cards.filter((n) => !o.has(n.id) && !f.has(n.id)), E = /* @__PURE__ */ new Set();
  for (; E.size < _.length; ) {
    const n = _.filter((i) => !E.has(i.id) && (!i.parentId || !_.some((u) => u.id === i.parentId) || E.has(i.parentId)));
    if (!n.length) break;
    for (const i of n)
      E.add(i.id), x.push({
        kind: "add_card",
        lane: { id: i.laneId },
        label: i.label,
        ...i.parentId && { under: { id: i.parentId } },
        ...i.role && { role: i.role },
        ...i.source && { source: i.source }
      });
  }
  const B = (n) => {
    let i = 0;
    for (let u = t.cards.find((R) => R.id === n); u?.parentId && i < 12; u = t.cards.find((R) => R.id === u.parentId)) i++;
    return i;
  }, l = (n, i) => (i.parentId ? H(n, i.parentId) : H(n, null, i.laneId)).map((u) => u.id), k = t.cards.filter((n) => {
    const i = o.get(n.id);
    if (!i || f.has(n.id) || A.has(n.id)) return !1;
    if (i.parentId !== n.parentId || i.laneId !== n.laneId && !n.parentId) return !0;
    const u = l(t, n).filter((W) => o.has(W)), R = l(s, i).filter((W) => u.includes(W));
    return u[u.indexOf(n.id) - 1] !== R[R.indexOf(n.id) - 1];
  }), M = new Map(k.map((n) => [n.id, l(t, n).indexOf(n.id)]));
  k.sort((n, i) => B(n.id) - B(i.id) || (n.parentId ?? n.laneId).localeCompare(i.parentId ?? i.laneId) || M.get(i.id) - M.get(n.id));
  for (const n of k) {
    const i = l(t, n), u = i[i.indexOf(n.id) + 1];
    p.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...u && { before: { id: u } } });
  }
  for (const n of t.cards) {
    const i = o.get(n.id);
    !i || f.has(n.id) || (i.label !== n.label && y.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && i.role !== n.role && m.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && i.source !== n.source && y.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const i = o.get(n.id);
    for (const u of /* @__PURE__ */ new Set([...Object.keys(i?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      A.has(n.id) && (u === g.x.id || u === g.y.id) || i?.fields?.[u] !== n.fields?.[u] && y.push({ kind: "set_field", card: { id: n.id }, field: u, value: n.fields?.[u] ?? null });
  }
  const v = [], S = /* @__PURE__ */ new Map(), O = (n) => {
    if (S.has(n.id)) return S.get(n.id);
    const i = t.cards.find((R) => R.id === n.parentId), u = o.has(n.id) ? o.get(n.id).owner : i ? o.has(i.id) ? o.get(i.id).owner : O(i) : void 0;
    return S.set(n.id, u), u;
  };
  t.cards.forEach(O);
  for (const n of [...t.cards].sort((i, u) => B(i.id) - B(u.id))) {
    const i = S.get(n.id);
    if (!n.owner || n.owner === i) continue;
    const R = J(t, n.id).slice(1).filter((W) => S.get(W) === i && t.cards.find((pe) => pe.id === W).owner === n.owner);
    v.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: R.map((W) => ({ id: W })) });
    for (const W of [n.id, ...R]) S.set(W, n.owner);
  }
  for (const n of t.lanes) {
    const i = s.lanes.find((u) => u.id === n.id);
    i && i.label !== n.label && y.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && y.push({ kind: "rename_workshop", title: t.title });
  const $ = [...d, ...a, ...h, ...c, ...x], w = [...z, ...y, ...v, ...Me(e, t)], I = [...$, ...p, ...m, ...w];
  if (!p.length || !m.length) return I;
  const D = [...$, ...m, ...p, ...w];
  return "refused" in F(e, I) && !("refused" in F(e, D)) ? D : I;
}
function ue(e, t, d) {
  if (!ae(e, d)) return null;
  const r = T(e, d).parts.find((s) => s.name.startsWith("caption-owner-") && P(s, t));
  return r ? r.name.slice(14) : null;
}
function We(e, t, d) {
  const r = /* @__PURE__ */ new Map();
  return (s) => {
    const o = ue(e, s, d);
    if (o) {
      if (!r.has(o)) {
        const f = F(e, [{ kind: "set_owner", card: { id: t }, owner: o }]);
        r.set(o, "refused" in f ? null : f.workshop);
      }
      return r.get(o);
    }
  };
}
function he(e, t, d, r, s) {
  const o = fe(s), { parts: f } = T(e, s), a = e.cards.find((y) => y.id === t);
  if (a.laneId !== q(e).tray && P(f.find((y) => y.name === "column-" + q(e).tray), r)) {
    const y = Y(e, t, { laneId: q(e).tray, under: null, before: null });
    return y ? { board: y } : null;
  }
  const h = { x: r.x - d.x, y: r.y - d.y };
  if (!P({ x: o.left - o.w / 2, y: o.top - o.h / 2, width: o.size + o.w, height: o.size + o.h }, { x: h.x + o.w / 2, y: h.y + o.h / 2 })) return null;
  const { x: c, y: x } = De(o, h), p = K(e, a);
  if (p && p.x === c && p.y === x) return { board: e };
  const m = F(e, [{ kind: "score_card", card: { id: t }, x: c, y: x }]);
  return "refused" in m ? { refused: m.refused.reason } : { board: m.workshop };
}
function Te(e, t, d, r) {
  const s = /* @__PURE__ */ new Map();
  return (o) => {
    const f = Math.round(o.x) + ":" + Math.round(o.y);
    if (!s.has(f)) {
      const a = he(e, t, d, o, r);
      s.size > 400 && s.clear(), s.set(f, a && "board" in a ? a.board : e);
    }
    return s.get(f);
  };
}
const Ne = {
  laneCues: !0,
  places: (e, t) => T(e, t),
  notes: (e, t, d, r) => me(T(e, t).parts, e, d, r),
  editsBetween: He,
  layer: (e) => Ie(e, Re),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const d = e.cards.find((s) => "card-" + s.id === t);
    if (!d) return null;
    const r = e.cards.find((s) => s.id === d.parentId);
    return d.label + (d.role ? ", " + d.role : "") + (r ? ", under " + r.label : ", in " + e.lanes.find((s) => s.id === d.laneId).label);
  },
  chooser(e, t, d, r = {}) {
    if (C(e, r) === "matrix") return Te(e, t, d, r);
    const s = We(e, t, r), o = oe(e, t), f = o.map((z) => z.next), { main: a, tray: h } = q(e), c = e.cards.find((z) => z.id === t), x = C(e, r), p = f.length > 1 ? we(e, "card-" + t, d, (z) => ge(T(z, r).parts), (z, _) => z.closest(f, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(_, { gapIn: 40, gapOut: 56 })) : null, { parts: m } = T(e, r), y = new Set(J(e, t));
    let g, A;
    return (z) => {
      const _ = s(z);
      if (_ !== void 0) return _ ?? e;
      const E = x === "outline" ? null : V(m, z, y);
      if (E) {
        const l = Le(e, x, E, z, m.find((M) => M.name === "card-" + E), t), k = o.find((M) => M.spot.laneId === l.laneId && M.spot.under === l.under && M.spot.before === l.before);
        if (k) return k.next;
      }
      if (se(e, x, m, t, z)) {
        if (A === void 0 && (A = ie(e, t)), A && "refused" in A) return X(e, x, m, t, z) ?? e;
        const l = p ? p(z) : e;
        if (l.cards.find((k) => k.id === t)?.laneId === a) return l;
        if (A) return A.board;
      }
      const B = p ? p(z) : e;
      if (!qe(B, e)) return B;
      if (c.laneId !== h && P(m.find((l) => l.name === "column-" + h), z))
        return Y(e, t, { laneId: h, under: null, before: null }) ?? e;
      if (P(m.find((l) => l.name === "column-" + a), z) && !V(m, z, /* @__PURE__ */ new Set())) {
        const l = X(e, x, m, t, z);
        return l || (g === void 0 && (g = le(e, t)), g ?? e);
      }
      return B;
    };
  },
  refusalAt(e, t, d, r, s) {
    const o = C(e, s);
    if (o === "matrix") {
      const g = he(e, t, d, r, s);
      return g && "refused" in g ? { laneId: q(e).main, reason: g.refused } : null;
    }
    const f = ue(e, r, s);
    if (f) {
      const g = F(e, [{ kind: "set_owner", card: { id: t }, owner: f }]);
      return "refused" in g ? { laneId: q(e).main, reason: g.refused.reason } : null;
    }
    const { parts: a } = T(e, s);
    if (se(e, o, a, t, r)) {
      const g = ie(e, t);
      return g && "refused" in g && X(e, o, a, t, r) ? null : g && "refused" in g ? { laneId: q(e).main, reason: g.refused, ...g.override && { override: g.override } } : null;
    }
    if (o === "outline") return null;
    const h = V(a, r, new Set(J(e, t))), c = h && b(e, o, h), x = e.cards.find((g) => g.id === t);
    if (!c || c === x.parentId) return null;
    const p = Y(e, t, { laneId: q(e).main, under: c, before: null }), m = p && e.behaviour ? re(e, p) : null, y = e.cards.find((g) => g.id === c);
    return m && "refused" in m ? {
      laneId: q(e).main,
      reason: m.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: c } }, to: "under " + (y?.label || "that card") }
    } : null;
  },
  noteUnder(e, t, d) {
    if (C(e, d) === "matrix") return null;
    const r = V(T(e, d).parts, t, /* @__PURE__ */ new Set());
    return r ? b(e, C(e, d), r) : null;
  },
  keyEdit(e, t, d) {
    const r = e.cards.find((c) => "card-" + c.id === t);
    if (!r) return null;
    const s = K(e, r);
    if (e.nest?.layout === "matrix") {
      const c = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [x, p] = c[d.key] ?? [0, 0];
      if (!s || !x && !p) return null;
      const m = s.x + x, y = s.y + p;
      return m < 0 || m > 10 || y < 0 || y > 10 ? null : [{ kind: "score_card", card: { id: r.id }, x: m, y }];
    }
    const o = r.parentId ? H(e, r.parentId) : H(e, null, r.laneId), f = o.findIndex((c) => c.id === r.id), a = { id: r.id }, h = (c) => c ? { under: { id: c } } : { lane: { id: r.laneId } };
    switch (d.key) {
      case "ArrowRight":
        return f > 0 && r.laneId !== q(e).tray ? [{ kind: "nest_card", card: a, under: { id: o[f - 1].id } }] : null;
      case "ArrowLeft": {
        const c = e.cards.find((m) => m.id === r.parentId);
        if (!c) return null;
        const x = c.parentId ? H(e, c.parentId) : H(e, null, c.laneId), p = x[x.findIndex((m) => m.id === c.id) + 1];
        return [{ kind: "nest_card", card: a, ...h(c.parentId), ...p && { before: { id: p.id } } }];
      }
      case "ArrowUp":
        return f > 0 ? [{ kind: "nest_card", card: a, ...h(r.parentId), before: { id: o[f - 1].id } }] : null;
      case "ArrowDown":
        return f >= 0 && f < o.length - 1 ? [{ kind: "nest_card", card: a, ...h(r.parentId), ...o[f + 2] && { before: { id: o[f + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
ke("nest", Ne);
export {
  He as nestEditsBetween,
  Ne as nestKit,
  T as nestLayout
};
