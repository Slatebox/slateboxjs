import { partNotes as he, headlessDrag as pe, inside as N, tint as $, o as me, w as we, partsGeometry as xe, registerBoardKit as ye } from "./boards.mjs";
import { createBoardLayer as ge, applyWorkshopEdits as j, appearanceEditsBetween as ke, H as b, layerInk as J } from "./workshop-model.mjs";
import { nestKids as R, nestAreas as D, nestSubtree as Q, nestPlace as U, checkNest as se, nestLegal as Ie, nestEmptyDrop as re, nestRules as ze, nestRoots as oe, nestCardText as Me } from "./workshop-nest.mjs";
import { nestScores as F, nestAxes as de, nestQuadrants as ve, quadrantOf as _e } from "./workshop-nest-plus.mjs";
const Se = {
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
}, Ae = (e) => Se[e.role ?? ""] ?? "#fffdf6", L = 64, P = 8, W = 220, T = 84, ee = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, C = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", le = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function ce(e) {
  const t = !!e.narrow, l = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: l, left: t ? 8 : W + 16, top: t ? 56 : T + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function Oe(e, t, l, r = 0) {
  const i = e.left + t / 10 * e.size, s = e.top + (10 - l) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, i - e.w / 2 + r)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, s - e.h / 2 + r)) };
}
function Ee(e, t) {
  const l = (r) => Math.max(0, Math.min(10, Math.round(r)));
  return { x: l((t.x + e.w / 2 - e.left) / e.size * 10), y: l(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function G(e, t) {
  const l = [], r = (i, s) => {
    l.push({ card: i, depth: s });
    for (const c of R(e, i.id)) r(c, s + 1);
  };
  for (const i of oe(e, t)) r(i, 0);
  return l;
}
const ne = (e, t) => we(Me(e, t), t);
function q(e, t = {}) {
  const l = C(e, t), { main: r, tray: i } = D(e), s = [], c = (o, w, x, I, v) => {
    s.push({ name: "lane-" + o, x: w, y: x, width: I - b, height: 40, text: e.lanes.find((_) => _.id === o).label, fill: o === i ? "#e9e5da" : "#d5e9e3", fontSize: 16 }), s.push({ name: "caption-" + o, x: w, y: x + 44, width: I, height: 26, text: v, fill: "transparent", lineWidth: 0, fontSize: 14 });
  }, f = (o) => ze.caption(e, o), m = (o, w, x, I, v = L) => s.push({ name: "card-" + o.id, x: w, y: x, width: I, height: v, text: ne(e, o), fill: Ae(o), fontSize: 14 });
  if (l === "matrix") {
    const o = ce(t), w = de(e), x = (u) => (e.behaviour?.rules ?? []).find((g) => g.on && g.kind === "quadrant" && g.quadrant === u);
    for (const u of ve) {
      const g = o.left + (u.high[0] ? o.size / 2 : 0), O = o.top + (u.high[1] ? 0 : o.size / 2), S = e.cards.filter((H) => _e(e, H) === u.id).length, A = x(u.id);
      s.push({ name: "column-q-" + u.id, x: g, y: O, width: o.size / 2, height: o.size / 2, fill: $(ee[u.id], 0.35), line: $(ee[u.id], 0.1) }), s.push({
        name: "caption-q-" + u.id,
        x: g + 6,
        y: O + (u.high[1] ? 6 : o.size / 2 - 32),
        width: o.size / 2 - 12 - b,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: o.narrow ? 12 : 14,
        text: u.label + " · " + (A ? S + " / " + A.max : String(S)),
        ...A && S > A.max && { ink: me.ink }
      });
    }
    s.push({ name: "caption-axis-y", x: o.left, y: o.top - 26, width: 200, height: 22, text: "↑ " + w.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), s.push({ name: "caption-axis-x", x: o.left + o.size - 200, y: o.top + o.size + 4, width: 200, height: 22, text: w.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const I = /* @__PURE__ */ new Map();
    for (const u of e.cards) {
      const g = F(e, u);
      if (!g) continue;
      const O = g.x + ":" + g.y, S = (I.get(O) ?? 0) * 8;
      I.set(O, (I.get(O) ?? 0) + 1);
      const A = Oe(o, g.x, g.y, S);
      s.push({ name: "card-" + u.id, x: A.x, y: A.y, width: o.w, height: o.h, text: ne(e, u), fill: "#fffdf6", fontSize: o.narrow ? 11 : 13 });
    }
    const v = G(e, i);
    let _, z;
    if (o.narrow) {
      let u = o.top + o.size + 34;
      c(i, 8, u, o.size, f(i)), u += 76, v.forEach(({ card: g }) => {
        m(g, 8, u, o.size, 40), u += 46;
      }), _ = o.size + 16, z = u + 10, s.unshift({ name: "column-" + i, x: 2, y: o.top + o.size + 30, width: _ - 4, height: z - o.top - o.size - 30, fill: $("#e9e5da", 0.5), line: $("#e9e5da", 0.1) });
    } else
      c(i, 8, 6, W - 16, f(i)), v.forEach(({ card: u }, g) => m(u, 8, T + g * (L + P), W - 16)), _ = o.left + o.size + 16, z = Math.max(T + Math.max(1, v.length + 1) * (L + P), o.top + o.size + 34), s.unshift({ name: "column-" + i, x: 2, y: 0, width: W - 4, height: z, fill: $("#e9e5da", 0.5), line: $("#e9e5da", 0.1) });
    return c(r, o.left, o.narrow ? 0 : 6, o.narrow ? o.size : Math.min(o.size, 640), f(r)), s.splice(s.findIndex((u) => u.name === "caption-" + r), 1), s.unshift({ name: "column-" + r, x: o.left - 6, y: (o.narrow, 0), width: o.size + 12, height: o.top + o.size + 30, fill: $("#d5e9e3", 0.75), line: $("#d5e9e3", 0.1) }), { parts: s, width: _, height: z };
  }
  if (l === "outline") {
    const o = Math.max(300, t.width ?? 358);
    let w = 0;
    for (const x of [r, i]) {
      const I = w;
      c(x, 8, w + 6, o - 16, f(x)), w += 82;
      for (const { card: v, depth: _ } of G(e, x))
        m(v, 8 + 20 * _, w, o - 16 - 20 * _, 44), w += 52;
      w += 44, s.unshift({ name: "column-" + x, x: 2, y: I, width: o - 4, height: w - I, fill: $(x === i ? "#e9e5da" : "#d5e9e3", 0.6), line: $("#d5e9e3", 0.1) }), w += 10;
    }
    return { parts: s, width: o, height: w };
  }
  const a = G(e, i);
  c(i, 8, 6, W - 16, f(i)), a.forEach(({ card: o }, w) => m(o, 8, T + w * (L + P), W - 16));
  const M = T + Math.max(1, a.length + 1) * (L + P), h = W + 16;
  let y, k;
  if (l === "clusters") {
    const x = oe(e, r);
    let I = T, v = 0;
    x.forEach((_, z) => {
      z && z % 4 === 0 && (I += v + 16, v = 0);
      const u = h + z % 4 * 220;
      let g = I;
      const O = (S, A) => {
        m(S, u + 12 * A, g, 208 - 12 * A, A ? L : 56), g += (A ? L : 56) + 6;
        for (const H of R(e, S.id)) O(H, A + 1);
      };
      O(_, 0), v = Math.max(v, g - I);
    }), y = h + 4 * 220 + 8, k = Math.max(M, I + v + L + 40), c(r, h, 6, Math.min(y - h - 8, 640), f(r));
  } else {
    const w = L + 44, x = le(e, t) ? e.nest.owners : [], I = T + (x.length ? 64 : 0);
    x.forEach((u, g) => {
      const O = e.cards.filter((S) => S.owner === u.id).length;
      s.push({ name: "caption-owner-" + u.id, x: h + g * 152, y: T - 4, width: 140, height: 52, text: u.label + `
` + O, fill: "#f3eee0", fontSize: 14 });
    });
    let v = 0, _ = 0;
    const z = (u, g) => {
      _ = Math.max(_, g);
      const S = R(e, u.id).map((H) => z(H, g + 1)), A = S.length ? (S[0] + S[S.length - 1]) / 2 : v++;
      return m(u, h + A * 192, I + g * w, 176), A;
    };
    for (const u of R(e, null, r)) z(u, 0);
    y = h + Math.max(3, v, x.length * 152 / 192) * 192 + 8, k = Math.max(M, I + (_ + 1) * w + 56), c(r, h, 6, Math.min(y - h - 8, 640), f(r));
  }
  return s.unshift(
    { name: "column-" + r, x: h - 6, y: 0, width: y - h + 4, height: k, fill: $("#d5e9e3", 0.75), line: $("#d5e9e3", 0.1) },
    { name: "column-" + i, x: 2, y: 0, width: W - 4, height: k, fill: $("#e9e5da", 0.5), line: $("#e9e5da", 0.1) }
  ), { parts: s, width: y, height: k };
}
function $e(e, t) {
  if (C(e, t.layout) !== "tree") return [];
  const { parts: l } = q(e, t.layout), r = new Map(l.map((i) => [i.name, i]));
  return e.cards.flatMap((i) => {
    const s = i.parentId && r.get("card-" + i.parentId), c = r.get("card-" + i.id);
    if (!s || !c) return [];
    const f = s.x + s.width / 2, m = s.y + s.height, a = c.x + c.width / 2, M = c.y, h = (m + M) / 2;
    return [{ t: "path", d: `M ${f} ${m} V ${h} H ${a} V ${M}`, color: J.week, width: 2 }];
  }).concat(De(e, r));
}
function De(e, t) {
  if (e.truth?.t !== "parents") return [];
  const l = [];
  for (const [r, i] of Object.entries(e.truth.parent)) {
    if (i === null) continue;
    const s = e.cards.find((w) => w.id === r), c = t.get("card-" + i), f = t.get("card-" + r);
    if (!s || !c || !f) continue;
    const m = c.x + c.width / 2, a = c.y + c.height, M = f.x + f.width / 2, h = f.y;
    if (s.parentId === i) {
      const w = (a + h) / 2;
      l.push({ t: "path", d: `M ${m} ${a} V ${w} H ${M} V ${h}`, color: J.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const y = f.x + f.width / 2, k = f.y, o = Math.atan2(a - k, m - y) * 180 / Math.PI;
    l.push({ t: "path", d: `M ${y} ${k} L ${m} ${a}`, color: J.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x: m, y: a, angle: o } });
  }
  return l;
}
function K(e, t, l) {
  for (let r = e.length - 1; r >= 0; r--) {
    const i = e[r];
    if (i.name.startsWith("card-") && !l.has(i.name.slice(5)) && N(i, t)) return i.name.slice(5);
  }
  return null;
}
function Y(e, t, l) {
  const r = e.cards.find((i) => i.id === l);
  return r.laneId === D(e).tray ? null : t === "tree" || !r.parentId || e.cards.some((i) => i.parentId === l) ? l : r.parentId;
}
function Re(e, t, l, r, i, s) {
  const c = e.cards.find((h) => h.id === l);
  if (Y(e, t, l) === l) return { laneId: c.laneId, under: l, before: null };
  const m = c.parentId ?? null, a = (m ? R(e, m) : R(e, null, c.laneId)).filter((h) => h.id !== s), M = r.y > i.y + i.height / 2;
  return { laneId: c.laneId, under: m, before: M ? a[a.findIndex((h) => h.id === l) + 1]?.id ?? null : l };
}
const Be = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function te(e, t, l, r, i) {
  const { main: s, tray: c } = D(e);
  return e.cards.find((f) => f.id === r)?.laneId !== c || t === "outline" && R(e, null, s).length ? !1 : N(l.find((f) => f.name === "column-" + s), i) && !K(l, i, /* @__PURE__ */ new Set());
}
function ie(e, t) {
  const { main: l, tray: r } = D(e), i = e.cards.find((a) => a.id === t);
  if (!i || i.laneId !== r) return null;
  const s = re(e, t);
  if (s) return { board: s };
  if ((e.behaviour?.rules ?? []).find((a) => a.on && a.kind === "emptyDrop")?.drop === "unsorted" && R(e, null, l).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const f = U(e, t, { laneId: l, under: null, before: null });
  if (!f) return null;
  const m = e.behaviour ? se(e, f) : null;
  return m && "refused" in m ? { refused: m.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: l } }, to: "to " + e.lanes[0].label } } : { board: f };
}
function Le(e, t) {
  const l = [], r = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, d] of t.nest?.aliases ?? [])
    !r.has(n) && e.cards.some((p) => p.id === n) && !t.cards.some((p) => p.id === n) && l.push({ kind: "merge_cards", card: { id: n }, into: { id: d } });
  let i = e;
  if (l.length) {
    const n = j(e, l);
    "refused" in n || (i = n.workshop);
  }
  const s = new Map(i.cards.map((n) => [n.id, n])), c = /* @__PURE__ */ new Set(), f = [], m = [], a = [], M = [], h = [], y = [], k = [];
  for (const n of t.cards) {
    if (s.has(n.id) || n.parentId || n.role !== "pile") continue;
    const d = t.cards.filter((p) => p.parentId === n.id);
    d.length !== 1 || !s.has(d[0].id) || (f.push({ kind: "start_pile", card: { id: d[0].id }, ...n.label !== "New pile" && { label: n.label } }), c.add(n.id).add(d[0].id));
  }
  for (const n of i.cards) t.cards.some((d) => d.id === n.id) || m.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (i.nest?.fields ?? []).some((d) => d.id === n.id) || a.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const d = (i.nest?.fields ?? []).find((p) => p.id === n.id);
    d && d.label !== n.label && a.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (i.nest?.owners ?? []).some((d) => d.id === n.id) || a.push({ kind: "add_owner", label: n.label });
  t.nest && i.nest?.layout !== t.nest.layout && a.push({ kind: "set_layout", layout: t.nest.layout });
  const o = de(t), w = new Set(o ? t.cards.filter((n) => {
    const d = s.get(n.id), p = F(t, n);
    if (!p || c.has(n.id)) return !1;
    const E = d && F(i, d);
    return !E || E.x !== p.x || E.y !== p.y;
  }).map((n) => n.id) : []), x = [...w].map((n) => {
    const d = F(t, t.cards.find((p) => p.id === n));
    return { kind: "score_card", card: { id: n }, x: d.x, y: d.y };
  }), I = t.cards.filter((n) => !s.has(n.id) && !c.has(n.id)), v = /* @__PURE__ */ new Set();
  for (; v.size < I.length; ) {
    const n = I.filter((d) => !v.has(d.id) && (!d.parentId || !I.some((p) => p.id === d.parentId) || v.has(d.parentId)));
    if (!n.length) break;
    for (const d of n)
      v.add(d.id), M.push({
        kind: "add_card",
        lane: { id: d.laneId },
        label: d.label,
        ...d.parentId && { under: { id: d.parentId } },
        ...d.role && { role: d.role },
        ...d.source && { source: d.source }
      });
  }
  const _ = (n) => {
    let d = 0;
    for (let p = t.cards.find((E) => E.id === n); p?.parentId && d < 12; p = t.cards.find((E) => E.id === p.parentId)) d++;
    return d;
  }, z = (n, d) => (d.parentId ? R(n, d.parentId) : R(n, null, d.laneId)).map((p) => p.id), u = t.cards.filter((n) => {
    const d = s.get(n.id);
    if (!d || c.has(n.id) || w.has(n.id)) return !1;
    if (d.parentId !== n.parentId || d.laneId !== n.laneId && !n.parentId) return !0;
    const p = z(t, n).filter((B) => s.has(B)), E = z(i, d).filter((B) => p.includes(B));
    return p[p.indexOf(n.id) - 1] !== E[E.indexOf(n.id) - 1];
  }), g = new Map(u.map((n) => [n.id, z(t, n).indexOf(n.id)]));
  u.sort((n, d) => _(n.id) - _(d.id) || (n.parentId ?? n.laneId).localeCompare(d.parentId ?? d.laneId) || g.get(d.id) - g.get(n.id));
  for (const n of u) {
    const d = z(t, n), p = d[d.indexOf(n.id) + 1];
    h.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...p && { before: { id: p } } });
  }
  for (const n of t.cards) {
    const d = s.get(n.id);
    !d || c.has(n.id) || (d.label !== n.label && k.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && d.role !== n.role && y.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && d.source !== n.source && k.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const d = s.get(n.id);
    for (const p of /* @__PURE__ */ new Set([...Object.keys(d?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      w.has(n.id) && (p === o.x.id || p === o.y.id) || d?.fields?.[p] !== n.fields?.[p] && k.push({ kind: "set_field", card: { id: n.id }, field: p, value: n.fields?.[p] ?? null });
  }
  const O = [], S = /* @__PURE__ */ new Map(), A = (n) => {
    if (S.has(n.id)) return S.get(n.id);
    const d = t.cards.find((E) => E.id === n.parentId), p = s.has(n.id) ? s.get(n.id).owner : d ? s.has(d.id) ? s.get(d.id).owner : A(d) : void 0;
    return S.set(n.id, p), p;
  };
  t.cards.forEach(A);
  for (const n of [...t.cards].sort((d, p) => _(d.id) - _(p.id))) {
    const d = S.get(n.id);
    if (!n.owner || n.owner === d) continue;
    const E = Q(t, n.id).slice(1).filter((B) => S.get(B) === d && t.cards.find((ue) => ue.id === B).owner === n.owner);
    O.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: E.map((B) => ({ id: B })) });
    for (const B of [n.id, ...E]) S.set(B, n.owner);
  }
  for (const n of t.lanes) {
    const d = i.lanes.find((p) => p.id === n.id);
    d && d.label !== n.label && k.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && k.push({ kind: "rename_workshop", title: t.title });
  const H = [...l, ...f, ...m, ...a, ...M], X = [...x, ...k, ...O, ...ke(e, t)], V = [...H, ...h, ...y, ...X];
  if (!h.length || !y.length) return V;
  const Z = [...H, ...y, ...h, ...X];
  return "refused" in j(e, V) && !("refused" in j(e, Z)) ? Z : V;
}
function ae(e, t, l) {
  if (!le(e, l)) return null;
  const r = q(e, l).parts.find((i) => i.name.startsWith("caption-owner-") && N(i, t));
  return r ? r.name.slice(14) : null;
}
function qe(e, t, l) {
  const r = /* @__PURE__ */ new Map();
  return (i) => {
    const s = ae(e, i, l);
    if (s) {
      if (!r.has(s)) {
        const c = j(e, [{ kind: "set_owner", card: { id: t }, owner: s }]);
        r.set(s, "refused" in c ? null : c.workshop);
      }
      return r.get(s);
    }
  };
}
function fe(e, t, l, r, i) {
  const s = ce(i), { parts: c } = q(e, i), f = e.cards.find((k) => k.id === t);
  if (f.laneId !== D(e).tray && N(c.find((k) => k.name === "column-" + D(e).tray), r)) {
    const k = U(e, t, { laneId: D(e).tray, under: null, before: null });
    return k ? { board: k } : null;
  }
  const m = { x: r.x - l.x, y: r.y - l.y };
  if (!N({ x: s.left - s.w / 2, y: s.top - s.h / 2, width: s.size + s.w, height: s.size + s.h }, { x: m.x + s.w / 2, y: m.y + s.h / 2 })) return null;
  const { x: a, y: M } = Ee(s, m), h = F(e, f);
  if (h && h.x === a && h.y === M) return { board: e };
  const y = j(e, [{ kind: "score_card", card: { id: t }, x: a, y: M }]);
  return "refused" in y ? { refused: y.refused.reason } : { board: y.workshop };
}
function He(e, t, l, r) {
  const i = /* @__PURE__ */ new Map();
  return (s) => {
    const c = Math.round(s.x) + ":" + Math.round(s.y);
    if (!i.has(c)) {
      const f = fe(e, t, l, s, r);
      i.size > 400 && i.clear(), i.set(c, f && "board" in f ? f.board : e);
    }
    return i.get(c);
  };
}
const We = {
  laneCues: !0,
  places: (e, t) => q(e, t),
  notes: (e, t, l, r) => he(q(e, t).parts, e, l, r),
  editsBetween: Le,
  layer: (e) => ge(e, $e),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const l = e.cards.find((i) => "card-" + i.id === t);
    if (!l) return null;
    const r = e.cards.find((i) => i.id === l.parentId);
    return l.label + (l.role ? ", " + l.role : "") + (r ? ", under " + r.label : ", in " + e.lanes.find((i) => i.id === l.laneId).label);
  },
  chooser(e, t, l, r = {}) {
    if (C(e, r) === "matrix") return He(e, t, l, r);
    const i = qe(e, t, r), s = Ie(e, t), c = s.map((x) => x.next), { main: f, tray: m } = D(e), a = e.cards.find((x) => x.id === t), M = C(e, r), h = c.length > 1 ? pe(e, "card-" + t, l, (x) => xe(q(x, r).parts), (x, I) => x.closest(c, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(I, { gapIn: 40, gapOut: 56 })) : null, { parts: y } = q(e, r), k = new Set(Q(e, t));
    let o, w;
    return (x) => {
      const I = i(x);
      if (I !== void 0) return I ?? e;
      const v = M === "outline" ? null : K(y, x, k);
      if (v) {
        const z = Re(e, M, v, x, y.find((g) => g.name === "card-" + v), t), u = s.find((g) => g.spot.laneId === z.laneId && g.spot.under === z.under && g.spot.before === z.before);
        if (u) return u.next;
      }
      if (te(e, M, y, t, x)) {
        if (w === void 0 && (w = ie(e, t)), w && "refused" in w) return e;
        const z = h ? h(x) : e;
        if (z.cards.find((u) => u.id === t)?.laneId === f) return z;
        if (w) return w.board;
      }
      const _ = h ? h(x) : e;
      return Be(_, e) ? a.laneId !== m && N(y.find((z) => z.name === "column-" + m), x) ? U(e, t, { laneId: m, under: null, before: null }) ?? e : N(y.find((z) => z.name === "column-" + f), x) && !K(y, x, /* @__PURE__ */ new Set()) ? (o === void 0 && (o = re(e, t)), o ?? e) : _ : _;
    };
  },
  refusalAt(e, t, l, r, i) {
    const s = C(e, i);
    if (s === "matrix") {
      const o = fe(e, t, l, r, i);
      return o && "refused" in o ? { laneId: D(e).main, reason: o.refused } : null;
    }
    const c = ae(e, r, i);
    if (c) {
      const o = j(e, [{ kind: "set_owner", card: { id: t }, owner: c }]);
      return "refused" in o ? { laneId: D(e).main, reason: o.refused.reason } : null;
    }
    const { parts: f } = q(e, i);
    if (te(e, s, f, t, r)) {
      const o = ie(e, t);
      return o && "refused" in o ? { laneId: D(e).main, reason: o.refused, ...o.override && { override: o.override } } : null;
    }
    if (s === "outline") return null;
    const m = K(f, r, new Set(Q(e, t))), a = m && Y(e, s, m), M = e.cards.find((o) => o.id === t);
    if (!a || a === M.parentId) return null;
    const h = U(e, t, { laneId: D(e).main, under: a, before: null }), y = h && e.behaviour ? se(e, h) : null, k = e.cards.find((o) => o.id === a);
    return y && "refused" in y ? {
      laneId: D(e).main,
      reason: y.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: a } }, to: "under " + (k?.label || "that card") }
    } : null;
  },
  noteUnder(e, t, l) {
    if (C(e, l) === "matrix") return null;
    const r = K(q(e, l).parts, t, /* @__PURE__ */ new Set());
    return r ? Y(e, C(e, l), r) : null;
  },
  keyEdit(e, t, l) {
    const r = e.cards.find((a) => "card-" + a.id === t);
    if (!r) return null;
    const i = F(e, r);
    if (e.nest?.layout === "matrix") {
      const a = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [M, h] = a[l.key] ?? [0, 0];
      if (!i || !M && !h) return null;
      const y = i.x + M, k = i.y + h;
      return y < 0 || y > 10 || k < 0 || k > 10 ? null : [{ kind: "score_card", card: { id: r.id }, x: y, y: k }];
    }
    const s = r.parentId ? R(e, r.parentId) : R(e, null, r.laneId), c = s.findIndex((a) => a.id === r.id), f = { id: r.id }, m = (a) => a ? { under: { id: a } } : { lane: { id: r.laneId } };
    switch (l.key) {
      case "ArrowRight":
        return c > 0 && r.laneId !== D(e).tray ? [{ kind: "nest_card", card: f, under: { id: s[c - 1].id } }] : null;
      case "ArrowLeft": {
        const a = e.cards.find((y) => y.id === r.parentId);
        if (!a) return null;
        const M = a.parentId ? R(e, a.parentId) : R(e, null, a.laneId), h = M[M.findIndex((y) => y.id === a.id) + 1];
        return [{ kind: "nest_card", card: f, ...m(a.parentId), ...h && { before: { id: h.id } } }];
      }
      case "ArrowUp":
        return c > 0 ? [{ kind: "nest_card", card: f, ...m(r.parentId), before: { id: s[c - 1].id } }] : null;
      case "ArrowDown":
        return c >= 0 && c < s.length - 1 ? [{ kind: "nest_card", card: f, ...m(r.parentId), ...s[c + 2] && { before: { id: s[c + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
ye("nest", We);
export {
  Le as nestEditsBetween,
  We as nestKit,
  q as nestLayout
};
