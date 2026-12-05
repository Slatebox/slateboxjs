import { partNotes as he, headlessDrag as pe, inside as P, tint as D, o as me, w as we, partsGeometry as xe, registerBoardKit as ye } from "./boards.mjs";
import { createBoardLayer as ge, applyWorkshopEdits as j, appearanceEditsBetween as ke, H as b, layerInk as Q } from "./workshop-model.mjs";
import { nestKids as T, nestAreas as R, nestSubtree as X, nestPlace as G, checkNest as ie, nestLegal as Ie, nestEmptyDrop as re, nestRules as Me, nestRoots as oe, nestCardText as ze } from "./workshop-nest.mjs";
import { nestScores as F, nestAxes as le, nestQuadrants as Se, quadrantOf as _e } from "./workshop-nest-plus.mjs";
const ve = {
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
}, Oe = (e) => ve[e.role ?? ""] ?? "#fffdf6", W = 64, Y = 8, K = 220, U = 84, Ae = 1.3, Ee = 1.35, Be = 54, Le = 30, ee = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, C = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", de = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function ce(e) {
  const t = !!e.narrow, l = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: l, left: t ? 8 : K + 16, top: t ? 56 : U + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function $e(e, t, l, r = 0) {
  const i = e.left + t / 10 * e.size, o = e.top + (10 - l) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, i - e.w / 2 + r)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, o - e.h / 2 + r)) };
}
function De(e, t) {
  const l = (r) => Math.max(0, Math.min(10, Math.round(r)));
  return { x: l((t.x + e.w / 2 - e.left) / e.size * 10), y: l(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function J(e, t) {
  const l = [], r = (i, o) => {
    l.push({ card: i, depth: o });
    for (const u of T(e, i.id)) r(u, o + 1);
  };
  for (const i of oe(e, t)) r(i, 0);
  return l;
}
const ne = (e, t) => we(ze(e, t), t);
function H(e, t = {}) {
  const l = C(e, t), { main: r, tray: i } = R(e), o = [], u = t.lesson && l === "tree" ? Ae : t.lesson && l === "outline" ? Ee : 1, c = (d) => Math.round(d * u), m = !!t.lesson && l === "outline", f = (d, x, S, _, M) => {
    o.push({ name: "lane-" + d, x, y: S, width: _ - b, height: c(40), text: e.lanes.find((E) => E.id === d).label, fill: d === i ? "#e9e5da" : "#d5e9e3", fontSize: c(16) }), o.push({ name: "caption-" + d, x, y: S + c(m ? 41 : 44), width: _, height: c(26), text: M, fill: "transparent", lineWidth: 0, fontSize: c(14) });
  }, y = (d) => Me.caption(e, d), p = (d, x, S, _, M = W) => o.push({ name: "card-" + d.id, x, y: S, width: _, height: M, text: ne(e, d), fill: Oe(d), fontSize: c(14) });
  if (l === "matrix") {
    const d = ce(t), x = le(e), S = (h) => (e.behaviour?.rules ?? []).find((n) => n.on && n.kind === "quadrant" && n.quadrant === h);
    for (const h of Se) {
      const n = d.left + (h.high[0] ? d.size / 2 : 0), s = d.top + (h.high[1] ? 0 : d.size / 2), a = e.cards.filter((L) => _e(e, L) === h.id).length, k = S(h.id);
      o.push({ name: "column-q-" + h.id, x: n, y: s, width: d.size / 2, height: d.size / 2, fill: D(ee[h.id], 0.35), line: D(ee[h.id], 0.1) }), o.push({
        name: "caption-q-" + h.id,
        x: n + 6,
        y: s + (h.high[1] ? 6 : d.size / 2 - 32),
        width: d.size / 2 - 12 - b,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: d.narrow ? 12 : 14,
        text: h.label + " · " + (k ? a + " / " + k.max : String(a)),
        ...k && a > k.max && { ink: me.ink }
      });
    }
    o.push({ name: "caption-axis-y", x: d.left, y: d.top - 26, width: 200, height: 22, text: "↑ " + x.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), o.push({ name: "caption-axis-x", x: d.left + d.size - 200, y: d.top + d.size + 4, width: 200, height: 22, text: x.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const _ = /* @__PURE__ */ new Map();
    for (const h of e.cards) {
      const n = F(e, h);
      if (!n) continue;
      const s = n.x + ":" + n.y, a = (_.get(s) ?? 0) * 8;
      _.set(s, (_.get(s) ?? 0) + 1);
      const k = $e(d, n.x, n.y, a);
      o.push({ name: "card-" + h.id, x: k.x, y: k.y, width: d.w, height: d.h, text: ne(e, h), fill: "#fffdf6", fontSize: d.narrow ? 11 : 13 });
    }
    const M = J(e, i);
    let E, A;
    if (d.narrow) {
      let h = d.top + d.size + 34;
      f(i, 8, h, d.size, y(i)), h += 76, M.forEach(({ card: n }) => {
        p(n, 8, h, d.size, 40), h += 46;
      }), E = d.size + 16, A = h + 10, o.unshift({ name: "column-" + i, x: 2, y: d.top + d.size + 30, width: E - 4, height: A - d.top - d.size - 30, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1) });
    } else
      f(i, 8, 6, K - 16, y(i)), M.forEach(({ card: h }, n) => p(h, 8, U + n * (W + Y), K - 16)), E = d.left + d.size + 16, A = Math.max(U + Math.max(1, M.length + 1) * (W + Y), d.top + d.size + 34), o.unshift({ name: "column-" + i, x: 2, y: 0, width: K - 4, height: A, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1) });
    return f(r, d.left, d.narrow ? 0 : 6, d.narrow ? d.size : Math.min(d.size, 640), y(r)), o.splice(o.findIndex((h) => h.name === "caption-" + r), 1), o.unshift({ name: "column-" + r, x: d.left - 6, y: (d.narrow, 0), width: d.size + 12, height: d.top + d.size + 30, fill: D("#d5e9e3", 0.75), line: D("#d5e9e3", 0.1) }), { parts: o, width: E, height: A };
  }
  if (l === "outline") {
    const d = Math.max(300, t.width ?? 358);
    let x = 0;
    const S = !!t.lesson, _ = c(S ? 48 : 52);
    for (const M of [r, i]) {
      const E = x;
      f(M, 8, x + 6, d - 16, y(M)), x += c(S ? 76 : 82);
      const A = J(e, M);
      if (S && M === i) {
        const h = Math.floor((d - 24) / 2);
        A.forEach(({ card: n }, s) => p(n, 8 + s % 2 * (h + 8), x + Math.floor(s / 2) * _, h, c(44))), x += Math.ceil(A.length / 2) * _;
      } else
        for (const { card: h, depth: n } of A)
          p(h, 8 + 20 * n, x, d - 16 - 20 * n, c(44)), x += _;
      x += c(S ? 12 : 44), o.unshift({ name: "column-" + M, x: 2, y: E, width: d - 4, height: x - E, fill: D(M === i ? "#e9e5da" : "#d5e9e3", 0.6), line: D("#d5e9e3", 0.1) }), x += 10;
    }
    return { parts: o, width: d, height: x };
  }
  const g = !!t.lesson && l === "tree", w = c(K), I = c(U), B = c(g ? Be : W), q = J(e, i), z = !!t.lesson && !q.length;
  f(i, 8, 6, w - 16, y(i)), q.forEach(({ card: d }, x) => p(d, 8, I + x * (B + Y), w - 16, B));
  const N = z ? I + 8 : I + Math.max(1, q.length + (g ? 0 : 1)) * (B + Y), v = w + 16;
  let $, O;
  if (l === "clusters") {
    const S = oe(e, r);
    let _ = U, M = 0;
    S.forEach((E, A) => {
      A && A % 4 === 0 && (_ += M + 16, M = 0);
      const h = v + A % 4 * 220;
      let n = _;
      const s = (a, k) => {
        p(a, h + 12 * k, n, 208 - 12 * k, k ? W : 56), n += (k ? W : 56) + 6;
        for (const L of T(e, a.id)) s(L, k + 1);
      };
      s(E, 0), M = Math.max(M, n - _);
    }), $ = v + 4 * 220 + 8, O = Math.max(N, _ + M + W + 40), f(r, v, 6, Math.min($ - v - 8, 640), y(r));
  } else {
    const d = c(192), x = B + c(g ? Le : 44), S = de(e, t) ? e.nest.owners : [], _ = I + (S.length ? 64 : 0);
    S.forEach((h, n) => {
      const s = e.cards.filter((a) => a.owner === h.id).length;
      o.push({ name: "caption-owner-" + h.id, x: v + n * 152, y: U - 4, width: 140, height: 52, text: h.label + `
` + s, fill: "#f3eee0", fontSize: 14 });
    });
    let M = 0, E = 0;
    const A = (h, n) => {
      E = Math.max(E, n);
      const a = T(e, h.id).map((L) => A(L, n + 1)), k = a.length ? (a[0] + a[a.length - 1]) / 2 : M++;
      return p(h, v + k * d, _ + n * x, c(176), B), k;
    };
    for (const h of T(e, null, r)) A(h, 0);
    $ = v + Math.max(3, M, S.length * 152 / d) * d + 8, O = Math.max(N, _ + (E + 1) * x + c(g ? 24 : 56)), f(r, v, 6, Math.min($ - v - 8, 640), y(r));
  }
  return o.unshift(
    { name: "column-" + r, x: v - 6, y: 0, width: $ - v + 4, height: O, fill: D("#d5e9e3", 0.75), line: D("#d5e9e3", 0.1) },
    { name: "column-" + i, x: 2, y: 0, width: w - 4, height: z ? N : O, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1), ...z && { borderStyle: "dashed" } }
  ), { parts: o, width: $, height: O };
}
function Re(e, t) {
  if (C(e, t.layout) !== "tree") return [];
  const { parts: l } = H(e, t.layout), r = new Map(l.map((i) => [i.name, i]));
  return e.cards.flatMap((i) => {
    const o = i.parentId && r.get("card-" + i.parentId), u = r.get("card-" + i.id);
    if (!o || !u) return [];
    const c = o.x + o.width / 2, m = o.y + o.height, f = u.x + u.width / 2, y = u.y, p = (m + y) / 2;
    return [{ t: "path", d: `M ${c} ${m} V ${p} H ${f} V ${y}`, color: Q.week, width: 2 }];
  }).concat(Te(e, r));
}
function Te(e, t) {
  if (e.truth?.t !== "parents") return [];
  const l = [];
  for (const [r, i] of Object.entries(e.truth.parent)) {
    if (i === null) continue;
    const o = e.cards.find((B) => B.id === r), u = t.get("card-" + i), c = t.get("card-" + r);
    if (!o || !u || !c) continue;
    const m = u.x + u.width / 2, f = u.y + u.height, y = c.x + c.width / 2, p = c.y;
    if (o.parentId === i) {
      const B = (f + p) / 2;
      l.push({ t: "path", d: `M ${m} ${f} V ${B} H ${y} V ${p}`, color: Q.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const g = c.x + c.width / 2, w = c.y, I = Math.atan2(f - w, m - g) * 180 / Math.PI;
    l.push({ t: "path", d: `M ${g} ${w} L ${m} ${f}`, color: Q.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x: m, y: f, angle: I } });
  }
  return l;
}
function V(e, t, l) {
  for (let r = e.length - 1; r >= 0; r--) {
    const i = e[r];
    if (i.name.startsWith("card-") && !l.has(i.name.slice(5)) && P(i, t)) return i.name.slice(5);
  }
  return null;
}
function Z(e, t, l) {
  const r = e.cards.find((i) => i.id === l);
  return r.laneId === R(e).tray ? null : t === "tree" || !r.parentId || e.cards.some((i) => i.parentId === l) ? l : r.parentId;
}
function Ne(e, t, l, r, i, o) {
  const u = e.cards.find((p) => p.id === l);
  if (Z(e, t, l) === l) return { laneId: u.laneId, under: l, before: null };
  const m = u.parentId ?? null, f = (m ? T(e, m) : T(e, null, u.laneId)).filter((p) => p.id !== o), y = r.y > i.y + i.height / 2;
  return { laneId: u.laneId, under: m, before: y ? f[f.findIndex((p) => p.id === l) + 1]?.id ?? null : l };
}
const qe = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function te(e, t, l, r, i) {
  const { main: o, tray: u } = R(e);
  return e.cards.find((c) => c.id === r)?.laneId !== u || t === "outline" && T(e, null, o).length ? !1 : P(l.find((c) => c.name === "column-" + o), i) && !V(l, i, /* @__PURE__ */ new Set());
}
function se(e, t) {
  const { main: l, tray: r } = R(e), i = e.cards.find((f) => f.id === t);
  if (!i || i.laneId !== r) return null;
  const o = re(e, t);
  if (o) return { board: o };
  if ((e.behaviour?.rules ?? []).find((f) => f.on && f.kind === "emptyDrop")?.drop === "unsorted" && T(e, null, l).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const c = G(e, t, { laneId: l, under: null, before: null });
  if (!c) return null;
  const m = e.behaviour ? ie(e, c) : null;
  return m && "refused" in m ? { refused: m.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: l } }, to: "to " + e.lanes[0].label } } : { board: c };
}
function He(e, t) {
  const l = [], r = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, s] of t.nest?.aliases ?? [])
    !r.has(n) && e.cards.some((a) => a.id === n) && !t.cards.some((a) => a.id === n) && l.push({ kind: "merge_cards", card: { id: n }, into: { id: s } });
  let i = e;
  if (l.length) {
    const n = j(e, l);
    "refused" in n || (i = n.workshop);
  }
  const o = new Map(i.cards.map((n) => [n.id, n])), u = /* @__PURE__ */ new Set(), c = [], m = [], f = [], y = [], p = [], g = [], w = [];
  for (const n of t.cards) {
    if (o.has(n.id) || n.parentId || n.role !== "pile") continue;
    const s = t.cards.filter((a) => a.parentId === n.id);
    s.length !== 1 || !o.has(s[0].id) || (c.push({ kind: "start_pile", card: { id: s[0].id }, ...n.label !== "New pile" && { label: n.label } }), u.add(n.id).add(s[0].id));
  }
  for (const n of i.cards) t.cards.some((s) => s.id === n.id) || m.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (i.nest?.fields ?? []).some((s) => s.id === n.id) || f.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const s = (i.nest?.fields ?? []).find((a) => a.id === n.id);
    s && s.label !== n.label && f.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (i.nest?.owners ?? []).some((s) => s.id === n.id) || f.push({ kind: "add_owner", label: n.label });
  t.nest && i.nest?.layout !== t.nest.layout && f.push({ kind: "set_layout", layout: t.nest.layout });
  const I = le(t), B = new Set(I ? t.cards.filter((n) => {
    const s = o.get(n.id), a = F(t, n);
    if (!a || u.has(n.id)) return !1;
    const k = s && F(i, s);
    return !k || k.x !== a.x || k.y !== a.y;
  }).map((n) => n.id) : []), q = [...B].map((n) => {
    const s = F(t, t.cards.find((a) => a.id === n));
    return { kind: "score_card", card: { id: n }, x: s.x, y: s.y };
  }), z = t.cards.filter((n) => !o.has(n.id) && !u.has(n.id)), N = /* @__PURE__ */ new Set();
  for (; N.size < z.length; ) {
    const n = z.filter((s) => !N.has(s.id) && (!s.parentId || !z.some((a) => a.id === s.parentId) || N.has(s.parentId)));
    if (!n.length) break;
    for (const s of n)
      N.add(s.id), y.push({
        kind: "add_card",
        lane: { id: s.laneId },
        label: s.label,
        ...s.parentId && { under: { id: s.parentId } },
        ...s.role && { role: s.role },
        ...s.source && { source: s.source }
      });
  }
  const v = (n) => {
    let s = 0;
    for (let a = t.cards.find((k) => k.id === n); a?.parentId && s < 12; a = t.cards.find((k) => k.id === a.parentId)) s++;
    return s;
  }, $ = (n, s) => (s.parentId ? T(n, s.parentId) : T(n, null, s.laneId)).map((a) => a.id), O = t.cards.filter((n) => {
    const s = o.get(n.id);
    if (!s || u.has(n.id) || B.has(n.id)) return !1;
    if (s.parentId !== n.parentId || s.laneId !== n.laneId && !n.parentId) return !0;
    const a = $(t, n).filter((L) => o.has(L)), k = $(i, s).filter((L) => a.includes(L));
    return a[a.indexOf(n.id) - 1] !== k[k.indexOf(n.id) - 1];
  }), d = new Map(O.map((n) => [n.id, $(t, n).indexOf(n.id)]));
  O.sort((n, s) => v(n.id) - v(s.id) || (n.parentId ?? n.laneId).localeCompare(s.parentId ?? s.laneId) || d.get(s.id) - d.get(n.id));
  for (const n of O) {
    const s = $(t, n), a = s[s.indexOf(n.id) + 1];
    p.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...a && { before: { id: a } } });
  }
  for (const n of t.cards) {
    const s = o.get(n.id);
    !s || u.has(n.id) || (s.label !== n.label && w.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && s.role !== n.role && g.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && s.source !== n.source && w.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const s = o.get(n.id);
    for (const a of /* @__PURE__ */ new Set([...Object.keys(s?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      B.has(n.id) && (a === I.x.id || a === I.y.id) || s?.fields?.[a] !== n.fields?.[a] && w.push({ kind: "set_field", card: { id: n.id }, field: a, value: n.fields?.[a] ?? null });
  }
  const x = [], S = /* @__PURE__ */ new Map(), _ = (n) => {
    if (S.has(n.id)) return S.get(n.id);
    const s = t.cards.find((k) => k.id === n.parentId), a = o.has(n.id) ? o.get(n.id).owner : s ? o.has(s.id) ? o.get(s.id).owner : _(s) : void 0;
    return S.set(n.id, a), a;
  };
  t.cards.forEach(_);
  for (const n of [...t.cards].sort((s, a) => v(s.id) - v(a.id))) {
    const s = S.get(n.id);
    if (!n.owner || n.owner === s) continue;
    const k = X(t, n.id).slice(1).filter((L) => S.get(L) === s && t.cards.find((ue) => ue.id === L).owner === n.owner);
    x.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: k.map((L) => ({ id: L })) });
    for (const L of [n.id, ...k]) S.set(L, n.owner);
  }
  for (const n of t.lanes) {
    const s = i.lanes.find((a) => a.id === n.id);
    s && s.label !== n.label && w.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && w.push({ kind: "rename_workshop", title: t.title });
  const M = [...l, ...c, ...m, ...f, ...y], E = [...q, ...w, ...x, ...ke(e, t)], A = [...M, ...p, ...g, ...E];
  if (!p.length || !g.length) return A;
  const h = [...M, ...g, ...p, ...E];
  return "refused" in j(e, A) && !("refused" in j(e, h)) ? h : A;
}
function ae(e, t, l) {
  if (!de(e, l)) return null;
  const r = H(e, l).parts.find((i) => i.name.startsWith("caption-owner-") && P(i, t));
  return r ? r.name.slice(14) : null;
}
function We(e, t, l) {
  const r = /* @__PURE__ */ new Map();
  return (i) => {
    const o = ae(e, i, l);
    if (o) {
      if (!r.has(o)) {
        const u = j(e, [{ kind: "set_owner", card: { id: t }, owner: o }]);
        r.set(o, "refused" in u ? null : u.workshop);
      }
      return r.get(o);
    }
  };
}
function fe(e, t, l, r, i) {
  const o = ce(i), { parts: u } = H(e, i), c = e.cards.find((w) => w.id === t);
  if (c.laneId !== R(e).tray && P(u.find((w) => w.name === "column-" + R(e).tray), r)) {
    const w = G(e, t, { laneId: R(e).tray, under: null, before: null });
    return w ? { board: w } : null;
  }
  const m = { x: r.x - l.x, y: r.y - l.y };
  if (!P({ x: o.left - o.w / 2, y: o.top - o.h / 2, width: o.size + o.w, height: o.size + o.h }, { x: m.x + o.w / 2, y: m.y + o.h / 2 })) return null;
  const { x: f, y } = De(o, m), p = F(e, c);
  if (p && p.x === f && p.y === y) return { board: e };
  const g = j(e, [{ kind: "score_card", card: { id: t }, x: f, y }]);
  return "refused" in g ? { refused: g.refused.reason } : { board: g.workshop };
}
function Ce(e, t, l, r) {
  const i = /* @__PURE__ */ new Map();
  return (o) => {
    const u = Math.round(o.x) + ":" + Math.round(o.y);
    if (!i.has(u)) {
      const c = fe(e, t, l, o, r);
      i.size > 400 && i.clear(), i.set(u, c && "board" in c ? c.board : e);
    }
    return i.get(u);
  };
}
const Pe = {
  laneCues: !0,
  places: (e, t) => H(e, t),
  notes: (e, t, l, r) => he(H(e, t).parts, e, l, r),
  editsBetween: He,
  layer: (e) => ge(e, Re),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const l = e.cards.find((i) => "card-" + i.id === t);
    if (!l) return null;
    const r = e.cards.find((i) => i.id === l.parentId);
    return l.label + (l.role ? ", " + l.role : "") + (r ? ", under " + r.label : ", in " + e.lanes.find((i) => i.id === l.laneId).label);
  },
  chooser(e, t, l, r = {}) {
    if (C(e, r) === "matrix") return Ce(e, t, l, r);
    const i = We(e, t, r), o = Ie(e, t), u = o.map((z) => z.next), { main: c, tray: m } = R(e), f = e.cards.find((z) => z.id === t), y = C(e, r), p = y === "outline" && !!r.lesson && e.nest?.layout === "tree", g = u.length > 1 ? pe(e, "card-" + t, l, (z) => xe(H(z, r).parts), (z, N) => z.closest(u, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(N, { gapIn: 40, gapOut: 56 })) : null, { parts: w } = H(e, r), I = new Set(X(e, t));
    let B, q;
    return (z) => {
      const N = i(z);
      if (N !== void 0) return N ?? e;
      const v = y === "outline" && !p ? null : V(w, z, I);
      if (v) {
        const O = Ne(e, p ? "tree" : y, v, z, w.find((x) => x.name === "card-" + v), t), d = o.find((x) => x.spot.laneId === O.laneId && x.spot.under === O.under && x.spot.before === O.before);
        if (d) return d.next;
      }
      if (te(e, y, w, t, z)) {
        if (q === void 0 && (q = se(e, t)), q && "refused" in q) return e;
        const O = g ? g(z) : e;
        if (O.cards.find((d) => d.id === t)?.laneId === c) return O;
        if (q) return q.board;
      }
      const $ = g ? g(z) : e;
      return qe($, e) ? f.laneId !== m && P(w.find((O) => O.name === "column-" + m), z) ? G(e, t, { laneId: m, under: null, before: null }) ?? e : P(w.find((O) => O.name === "column-" + c), z) && !V(w, z, /* @__PURE__ */ new Set()) ? (B === void 0 && (B = re(e, t)), B ?? e) : $ : $;
    };
  },
  refusalAt(e, t, l, r, i) {
    const o = C(e, i);
    if (o === "matrix") {
      const I = fe(e, t, l, r, i);
      return I && "refused" in I ? { laneId: R(e).main, reason: I.refused } : null;
    }
    const u = ae(e, r, i);
    if (u) {
      const I = j(e, [{ kind: "set_owner", card: { id: t }, owner: u }]);
      return "refused" in I ? { laneId: R(e).main, reason: I.refused.reason } : null;
    }
    const { parts: c } = H(e, i);
    if (te(e, o, c, t, r)) {
      const I = se(e, t);
      return I && "refused" in I ? { laneId: R(e).main, reason: I.refused, ...I.override && { override: I.override } } : null;
    }
    if (o === "outline") return null;
    const m = V(c, r, new Set(X(e, t))), f = m && Z(e, o, m), y = e.cards.find((I) => I.id === t);
    if (!f || f === y.parentId) return null;
    const p = G(e, t, { laneId: R(e).main, under: f, before: null }), g = p && e.behaviour ? ie(e, p) : null, w = e.cards.find((I) => I.id === f);
    return g && "refused" in g ? {
      laneId: R(e).main,
      reason: g.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: f } }, to: "under " + (w?.label || "that card") }
    } : null;
  },
  noteUnder(e, t, l) {
    if (C(e, l) === "matrix") return null;
    const r = V(H(e, l).parts, t, /* @__PURE__ */ new Set());
    return r ? Z(e, C(e, l), r) : null;
  },
  keyEdit(e, t, l) {
    const r = e.cards.find((f) => "card-" + f.id === t);
    if (!r) return null;
    const i = F(e, r);
    if (e.nest?.layout === "matrix") {
      const f = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [y, p] = f[l.key] ?? [0, 0];
      if (!i || !y && !p) return null;
      const g = i.x + y, w = i.y + p;
      return g < 0 || g > 10 || w < 0 || w > 10 ? null : [{ kind: "score_card", card: { id: r.id }, x: g, y: w }];
    }
    const o = r.parentId ? T(e, r.parentId) : T(e, null, r.laneId), u = o.findIndex((f) => f.id === r.id), c = { id: r.id }, m = (f) => f ? { under: { id: f } } : { lane: { id: r.laneId } };
    switch (l.key) {
      case "ArrowRight":
        return u > 0 && r.laneId !== R(e).tray ? [{ kind: "nest_card", card: c, under: { id: o[u - 1].id } }] : null;
      case "ArrowLeft": {
        const f = e.cards.find((g) => g.id === r.parentId);
        if (!f) return null;
        const y = f.parentId ? T(e, f.parentId) : T(e, null, f.laneId), p = y[y.findIndex((g) => g.id === f.id) + 1];
        return [{ kind: "nest_card", card: c, ...m(f.parentId), ...p && { before: { id: p.id } } }];
      }
      case "ArrowUp":
        return u > 0 ? [{ kind: "nest_card", card: c, ...m(r.parentId), before: { id: o[u - 1].id } }] : null;
      case "ArrowDown":
        return u >= 0 && u < o.length - 1 ? [{ kind: "nest_card", card: c, ...m(r.parentId), ...o[u + 2] && { before: { id: o[u + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
ye("nest", Pe);
export {
  He as nestEditsBetween,
  Pe as nestKit,
  H as nestLayout
};
