import { l as Me, appearanceChips as Le, H as we, c as Y, d as ne, workshopLaneHeader as Ce, L as Ae, e as _e, registerRuleControls as $e } from "./workshop-model.mjs";
import { r as je } from "./workshop-model.mjs";
const oe = 98, z = 88, ce = 228, re = 24, ke = 5, de = 6, he = 40, Ee = 30;
function Ie(i) {
  return i.kind === "pipeline" ? "pipeline" : i.kind === "launch-plan" || i.kind === "hiring-plan" ? "time" : i.kind === "nest" ? "nest" : Me(i) ? "lanes" : null;
}
const xe = (i) => i.behaviour?.rules ?? [], Be = (i, c) => i.lanes.find((h) => h.id === c)?.label ?? c, le = (i, c) => i.cards.filter((h) => h.laneId === c).length, ue = (i, c, h) => Math.max(c, Math.min(h, i)), X = (i, c, h, f) => ({ x: Math.round(i - h / 2), y: Math.round(c - f / 2), width: Math.round(h), height: Math.round(f) }), me = (i, c, h = !0) => Math.ceil((i.length * 13 * 0.55 + (h ? 22 : 0) + 24) * c);
function be(i, c) {
  const h = xe(i).find((f) => f.kind === "capacity" && f.where === c.id);
  return h ? { max: h.max, rule: h } : c.capacity !== void 0 ? { max: c.capacity } : null;
}
function ae(i, c, h) {
  const f = be(i, c);
  return (f?.max ?? null) === h ? [] : f?.rule ? h === null ? [{ kind: "remove_rule", rule: f.rule.id }] : [{ kind: "set_rule", rule: f.rule.id, max: h }] : f || !i.behaviour ? [{ kind: "set_lane_capacity", lane: { id: c.id }, capacity: h }] : h === null ? [] : [{ kind: "add_rule", rule: { kind: "capacity", where: c.id, max: h } }];
}
const Se = (i, c, h = !1) => c === null ? i + " holds any number of cards" : i + " holds " + c + (h ? " (a warning only)" : "");
function ge(i, c, h) {
  const f = c === "lanes" && !h.label ? Ce(i, h) : null, s = h.label ?? f?.label ?? { x: h.x + 6, y: h.y + 6, width: Math.min(ce, h.width - 12) - we, height: Ae }, u = h.value ?? f?.value, p = Math.max(s.y + s.height, h.caption ? h.caption.y + h.caption.height : -1 / 0) + ne;
  return { label: s, value: u, strip: p, below: (c === "lanes" || c === "pipeline" ? p + Y : s.y + s.height) + 14 };
}
function Pe(i, c, h = {}) {
  const f = Ie(i);
  if (!f) return [];
  const s = ue(h.scale ?? 1, 1, 3), u = 44 * s, p = { width: c?.width ?? i.lanes.length * 244, height: c?.height ?? oe + z }, r = c?.places ?? [], L = [], A = xe(i);
  let P = 0;
  const x = p.height + 18 * s, y = (n) => {
    const o = n.look.label ?? "", e = n.look.shape ?? "chip", a = e === "step" ? u : Math.max(u, me(o, s, !!n.look.icon));
    L.push({ ...n, look: { ...n.look, shape: e }, hit: { x: Math.round(P), y: Math.round(x), width: a, height: Math.round(u) } }), P += a + 8 * s;
  }, { rail: $, swatches: E } = Le(i, r.map((n) => n.laneId)), T = (n) => {
    const o = E.find((k) => k.key === n), e = r.find((k) => k.laneId === n);
    if (!o || !e) return null;
    const a = ge(i, f, e), t = a.label.x + a.label.width + ne + Y / 2;
    if (t + Y / 2 > e.x + e.width + 0.5) return null;
    const l = i.lanes.find((k) => k.id === n)?.label ?? o.sentence.split(":")[0], d = o.now ?? "own", w = o.edit.color;
    let g = a.label.y + a.label.height / 2;
    for (const k of [e.caption, a.value]) k && _e(X(t, g, Y, Y), k) && (g = Math.max(e.y + Y / 2, k.y - Y / 2));
    const m = X(t, g, Y, Y);
    return {
      id: "color:" + o.key,
      primitive: "look",
      anchor: { kind: "lane", id: o.key },
      hit: m,
      group: l,
      state: { value: o.now, sentence: o.sentence },
      label: l + " color: " + d + ". Press for " + (w && w !== "none" ? w : "its own color") + ".",
      hint: "Change color (now: " + d + ")",
      hintAt: { x: m.x + m.width / 2, y: a.below },
      hintBounds: { left: e.x + 4, right: e.x + (f === "lanes" ? Math.min(ce, e.width) : e.width) - 4 },
      look: { shape: "badge", icon: "color", swatch: o.swatch },
      gestures: { tap: [o.edit] }
    };
  }, F = /* @__PURE__ */ new Set();
  if (f === "lanes" || f === "pipeline") {
    for (const n of i.lanes) {
      const o = r.find((M) => M.laneId === n.id);
      if (!o) continue;
      const e = be(i, n), a = e?.rule?.severity === "warn", t = A.some((M) => M.kind === "bin" && M.lane === n.id), l = n.label, d = Se(l, e?.max ?? null, a), w = f === "lanes" ? Math.min(ce, o.width) : o.width, g = ge(i, f, o), m = Y, k = g.strip + m / 2, C = Math.max(g.label.x + g.label.width + we, o.x + w - 6), R = (M) => ({ x: M.x + M.width / 2, y: g.below }), O = { left: o.x + 4, right: o.x + w - 4 }, I = (M) => L.push({ ...M, group: l, hintAt: R(M.hit), hintBounds: O }), b = T(n.id);
      if (b && (L.push(b), F.add(n.id)), f === "lanes") {
        const M = A.find((S) => S.kind === "bin" && S.lane === n.id);
        I({
          id: "bin:" + n.id,
          primitive: "bin",
          anchor: { kind: "lane", id: n.id },
          hit: X(g.label.x + m / 2, k, m, m),
          pressed: !!M,
          state: { value: !!M, sentence: M ? l + " is a bin: it archives the cards dropped in it" : l + " is not a bin", ...M && { ruleId: M.id } },
          label: M ? l + " is a bin. Press to make it an ordinary column." : "Make " + l + " a bin that archives cards" + (e ? " (its limit goes)" : "") + ".",
          look: { shape: "badge", icon: "bin", on: !!M },
          gestures: { tap: M ? [{ kind: "remove_rule", rule: M.id }] : [...ae(i, n, null), { kind: "add_rule", rule: { kind: "bin", lane: n.id } }] }
        });
      } else if (n.role === "won")
        I({
          id: "gate:" + n.id,
          primitive: "gate",
          anchor: { kind: "lane", id: n.id },
          hit: X(g.label.x + m / 2, k, m, m),
          pressed: !0,
          disabled: !0,
          state: { value: !0, sentence: l + " needs an amount" },
          label: l + " needs an amount. Every pipeline asks a won deal for one, so this stays on.",
          hint: "Always needs an amount",
          look: { shape: "badge", icon: "gate", on: !0 },
          gestures: {}
        });
      else if (!n.role) {
        const M = A.find((S) => S.kind === "gate" && S.into === n.id);
        I({
          id: "gate:" + n.id,
          primitive: "gate",
          anchor: { kind: "lane", id: n.id },
          hit: X(g.label.x + m / 2, k, m, m),
          pressed: !!M,
          state: { value: !!M, sentence: M ? l + " needs an amount" : l + " takes any deal", ...M && { ruleId: M.id } },
          label: M ? l + " needs an amount. Press to let any deal in." : "Make " + l + " need an amount.",
          look: { shape: "badge", icon: "gate", on: !!M },
          gestures: { tap: M ? [{ kind: "remove_rule", rule: M.id }] : [{ kind: "add_rule", rule: { kind: "gate", into: n.id, needs: ["amount"] } }] }
        });
      }
      const H = e?.rule ? [{ kind: "set_rule", rule: e.rule.id, severity: a ? "refuse" : "warn" }] : void 0, K = e && !e.rule ? Math.max(1, le(i, n.id)) : 1, q = e ? e.max <= 1 ? null : e.max - 1 : null, Q = e ? Math.min(re, e.max + 1) : Math.max(1, le(i, n.id)), J = f === "pipeline" ? "deal" : "card", D = !g.value && !t ? e ? "limit " + e.max : "no limit" : null, U = D ? Math.max(m, me(D, 1, !1)) : 0, ee = D ? X(C - m - ne - U / 2, k, U, m) : null, V = g.value ? g.value.x - ne - m / 2 : ee ? ee.x - ne - m / 2 : C - m * 1.5 - ne, ie = !!(e && q !== null && q < K);
      if (e && !t && I({
        id: "capacity-minus:" + n.id,
        primitive: "capacity",
        anchor: { kind: "lane", id: n.id },
        hit: X(V, k, m, m),
        state: { value: e.max, sentence: d, ...e.rule && { ruleId: e.rule.id } },
        ...ie ? {
          disabled: !0,
          label: l + " holds " + le(i, n.id) + " " + J + "s now, so its limit of " + e.max + " cannot go lower. Move a " + J + " out first.",
          hint: "Holds " + le(i, n.id) + ": cannot go lower",
          look: { shape: "step", icon: "minus", on: !1 },
          gestures: {}
        } : {
          label: e.max <= 1 ? "Remove the limit on " + l : l + ": hold one fewer " + J + " (now " + e.max + ")",
          hint: e.max <= 1 ? "Remove the limit" : "One fewer (now " + e.max + ")",
          look: { shape: "step", icon: "minus", on: !0 },
          gestures: { tap: ae(i, n, q) }
        }
      }), D && ee && I({
        id: "capacity-value:" + n.id,
        primitive: "capacity",
        anchor: { kind: "lane", id: n.id },
        hit: ee,
        state: { value: e?.max ?? null, sentence: d, ...e?.rule && { ruleId: e.rule.id } },
        label: d,
        look: { shape: "value", label: D, on: !!e },
        gestures: {}
      }), !t && (!e || e.max < re) && I({
        id: "capacity-plus:" + n.id,
        primitive: "capacity",
        anchor: { kind: "lane", id: n.id },
        hit: X(C - m / 2, k, m, m),
        state: { value: e?.max ?? null, sentence: d, ...e?.rule && { ruleId: e.rule.id } },
        label: e ? l + ": hold one more " + J + " (now " + e.max + ")" : "Give " + l + " a limit of " + Q,
        hint: e ? "One more (now " + e.max + ")" : "Give it a limit of " + Q,
        look: { shape: "step", icon: "plus", on: !!e },
        gestures: { tap: ae(i, n, Q), ...H && { hold: H } }
      }), f === "lanes" && !t) {
        const M = (N) => o.y + oe + N * z - 6, S = o.y + o.height, G = Math.min(e ? M(e.max) : S - 8 * s, S - 8 * s), te = (N) => {
          const j = G + N;
          return j > Math.max(S, G + z) + z * 0.75 ? null : ue(e ? e.max + Math.round(N / z) : Math.round((j + 6 - o.y - oe) / z), K, re);
        }, B = ({ dy: N }) => {
          const j = te(N);
          return !e && (j === null || j >= Math.max(1, le(i, n.id)) + 1) ? [] : ae(i, n, j);
        }, W = e ? "holds " + e.max : "no limit";
        L.push({
          id: "capacity:" + n.id,
          primitive: "capacity",
          anchor: { kind: "lane", id: n.id },
          group: l,
          pointerOnly: !0,
          // Its hit area stays inside the column (a wrapped row's next column starts just under its foot).
          hit: X(o.x + w / 2, Math.min(G, S - u / 2), Math.max(u * 2.4, 104 * s), u),
          state: { value: e?.max ?? null, sentence: d, ...e?.rule && { ruleId: e.rule.id } },
          label: d + ". Drag the line, or press the up and down arrows, to change it" + (e ? "; Delete removes it" : "") + (H ? "; Shift+Enter makes it " + (a ? "refuse" : "a warning only") : "") + ".",
          look: { shape: "line", label: W, on: !!e, warn: a, x1: o.x + 6, x2: o.x + w - 6, y: G },
          gestures: {
            drag: B,
            step: z,
            axis: "y",
            preview: (N) => {
              const j = te(N.dy);
              return j === null ? "No limit" : "holds " + j;
            },
            ...H && { hold: H },
            ...e && { remove: ae(i, n, null) }
          }
        });
      }
    }
    if (f === "lanes") {
      for (let o = 0; o + 1 < i.lanes.length; o++) {
        const e = i.lanes[o], a = i.lanes[o + 1], t = r.find((C) => C.laneId === e.id), l = r.find((C) => C.laneId === a.id);
        if (!t || !l || (t.row ?? 0) !== (l.row ?? 0)) continue;
        const d = A.find((C) => C.kind === "path" && C.from === e.id && Array.isArray(C.to)), w = !!d?.to.includes(a.id), g = d ? w ? d.to.length === 1 ? [{ kind: "remove_rule", rule: d.id }] : [{ kind: "set_rule", rule: d.id, to: d.to.filter((C) => C !== a.id) }] : d.to.length >= 4 ? [] : [{ kind: "set_rule", rule: d.id, to: [...d.to, a.id] }] : [{ kind: "add_rule", rule: { kind: "path", from: e.id, to: [a.id] } }], m = w ? e.label + " → " + d.to.map((C) => Be(i, C)).join(" or ") + " only" : "Cards move freely between " + e.label + " and " + a.label, k = (t.x + t.width + l.x) / 2;
        L.push({
          id: "path:" + e.id + ">" + a.id,
          primitive: "path",
          anchor: { kind: "edge", id: e.id, to: a.id },
          hit: X(k, t.y + oe + z / 2, u, u),
          pressed: w,
          state: { value: w, sentence: m, ...d && { ruleId: d.id } },
          label: w ? m + ". Press to let cards move freely." : "Make cards in " + e.label + " go only to " + a.label + ".",
          look: { shape: "badge", icon: w ? "oneway" : "twoway", on: w },
          gestures: { tap: g }
        });
      }
      if (i.lanes.length < ke && r.length) {
        const o = r.filter((l) => (l.row ?? 0) === 0), e = o[o.length - 1], a = e.x + Math.min(ce, e.width) + 16 * s;
        L.push({
          id: "add-lane",
          primitive: "addLane",
          anchor: { kind: "board" },
          hit: { x: Math.round(a), y: Math.round(e.y), width: Math.round(Math.max(u, 64 * s)), height: Math.round(Math.max(u, Math.min(e.height, oe + z))) },
          state: { sentence: i.lanes.length + " of " + ke + " columns" },
          label: "Add a column",
          look: { shape: "ghost", icon: "plus" },
          gestures: { tap: [{ kind: "add_lane", label: "New column" }] }
        });
      }
      const n = A.find((o) => o.kind === "path" && o.from === "any" && o.noSkip);
      y({
        id: "path:any",
        primitive: "path",
        anchor: { kind: "board" },
        pressed: !!n,
        state: { value: !!n, sentence: n ? "Cards move one column at a time" : "Cards may skip columns", ...n && { ruleId: n.id } },
        label: n ? "Cards move one column at a time. Press to let them skip columns." : "Make cards move one column at a time.",
        look: { label: "One column at a time", icon: "step", on: !!n },
        gestures: { tap: n ? [{ kind: "remove_rule", rule: n.id }] : [{ kind: "add_rule", rule: { kind: "path", from: "any", noSkip: !0 } }] }
      });
    }
  }
  if (f === "time") {
    const n = i.kind === "hiring-plan" ? "Hires" : "Tasks", o = A.find((a) => a.kind === "snap"), e = o?.unit;
    if (y({
      id: "snap",
      primitive: "snap",
      anchor: { kind: "axis" },
      state: { value: e ?? null, sentence: e ? n + " snap to whole " + e + "s" : n + " do not snap", ...o && { ruleId: o.id } },
      label: (e ? n + " snap to whole " + e + "s" : n + " do not snap") + ". Press for " + (e === "day" ? "whole weeks" : e === "week" ? "no snap" : "whole days") + ".",
      look: { label: "Snap: " + (e === "day" ? "Day" : e === "week" ? "Week" : "Off"), icon: "snap", on: !!e },
      gestures: { tap: o ? e === "day" ? [{ kind: "set_rule", rule: o.id, unit: "week" }] : [{ kind: "remove_rule", rule: o.id }] : [{ kind: "add_rule", rule: { kind: "snap", unit: "day" } }] }
    }), i.kind === "launch-plan") {
      const a = A.find((g) => g.kind === "deadline"), t = a?.severity === "warn", l = i.launch?.name === "go-live" ? "Go-live" : "Launch day";
      y({
        id: "deadline",
        primitive: "deadline",
        anchor: { kind: "axis" },
        state: { value: a ? t ? "soft" : "hard" : null, sentence: a ? l + " is a " + (t ? "soft" : "hard") + " line" : l + " has no rule yet", ...a && { ruleId: a.id } },
        label: a ? l + " is a " + (t ? "soft" : "hard") + " line. Press to make it " + (t ? "hard" : "soft") + "." : "Make " + l.toLowerCase() + " a hard line.",
        look: { label: a ? t ? "Soft line" : "Hard line" : "Line: none", icon: "flag", on: !!a, warn: t },
        gestures: {
          tap: a ? [{ kind: "set_rule", rule: a.id, severity: t ? "refuse" : "warn" }] : [{ kind: "add_rule", rule: { kind: "deadline", at: "launch" } }],
          ...a && { remove: [{ kind: "remove_rule", rule: a.id }] }
        }
      });
      const d = A.find((g) => g.kind === "cascade"), w = d?.onConflict;
      y({
        id: "cascade",
        primitive: "cascade",
        anchor: { kind: "board" },
        state: { value: w ?? null, sentence: w ? "A slip " + (w === "stop" ? "stops at" : "pushes") + " the tasks that wait on it" : "A slip does what the plan does by itself", ...d && { ruleId: d.id } },
        label: (w ? "A slip " + (w === "stop" ? "stops at" : "pushes") + " what waits on it" : "No rule for a slip") + ". Press for " + (w === "push" ? "stop" : w === "stop" ? "no rule" : "push") + ".",
        look: { label: "A slip: " + (w === "push" ? "pushes" : w === "stop" ? "stops" : "no rule"), icon: "push", on: !!w },
        gestures: { tap: d ? w === "push" ? [{ kind: "set_rule", rule: d.id, onConflict: "stop" }] : [{ kind: "remove_rule", rule: d.id }] : [{ kind: "add_rule", rule: { kind: "cascade", onConflict: "push" } }] }
      });
    }
  }
  if (f === "nest") {
    const n = i.nest?.layout;
    if (n !== "matrix") {
      const l = A.find((b) => b.kind === "depth"), d = l ? l.max : null, w = d ?? de, g = -44 * s, m = 8 * s, k = Ee * s, C = m + (w - 1) * k, R = (b) => {
        const H = Math.round((C + b - m) / k) + 1;
        return H > de ? null : ue(H, 1, de);
      }, O = (b) => b === null ? "Cards nest as deep as they like" : b === 1 ? "Cards nest one level deep" : "Cards nest up to " + b + " levels deep", I = (b) => b === d ? [] : b === null ? [{ kind: "remove_rule", rule: l.id }] : l ? [{ kind: "set_rule", rule: l.id, max: b }] : [{ kind: "add_rule", rule: { kind: "depth", max: b } }];
      L.push({
        id: "depth",
        primitive: "depth",
        anchor: { kind: "board" },
        hit: X(g, C, u, u),
        state: { value: d, sentence: O(d), ...l && { ruleId: l.id } },
        label: O(d) + ". Drag the ladder, or press the up and down arrows, to change it" + (l ? "; Delete removes it" : "") + ".",
        look: { shape: "ladder", rungs: de, lit: w, on: !!l, y: m, x1: g, rungGap: k, label: d === null ? "any depth" : d + (d === 1 ? " level" : " levels") },
        gestures: { drag: ({ dy: b }) => I(R(b)), preview: ({ dy: b }) => O(R(b)), step: k, axis: "y", ...l && { remove: I(null) } }
      });
    }
    const o = A.find((l) => l.kind === "children" && !l.role), e = o ? o.max : null, a = Math.max(1, ...i.cards.map((l) => i.cards.filter((d) => d.parentId === l.id).length)), t = e === null ? "A card holds any number under it" : "A card holds at most " + e + " under it";
    if (y({
      id: "children",
      primitive: "children",
      anchor: { kind: "board" },
      pressed: !!o,
      state: { value: e, sentence: t, ...o && { ruleId: o.id } },
      label: t + ". Press to " + (o ? "remove the limit." : "give cards a limit of " + Math.min(he, Math.max(a, 3)) + "."),
      look: { label: e === null ? "Holds: any" : "Holds " + e, icon: "holds", on: !!o },
      gestures: { tap: o ? [{ kind: "remove_rule", rule: o.id }] : [{ kind: "add_rule", rule: { kind: "children", max: Math.min(he, Math.max(a, 3)) } }] }
    }), o && y({
      id: "children-minus",
      primitive: "children",
      anchor: { kind: "board" },
      state: { value: e, sentence: t },
      label: e === null ? "No limit on how many a card holds" : e <= 1 ? "Remove the limit on how many a card holds" : "A card holds one fewer",
      look: { shape: "step", icon: "minus", on: !!o },
      gestures: { tap: e <= 1 ? [{ kind: "remove_rule", rule: o.id }] : [{ kind: "set_rule", rule: o.id, max: e - 1 }] }
    }), o && e < he && y({
      id: "children-plus",
      primitive: "children",
      anchor: { kind: "board" },
      state: { value: e, sentence: t },
      label: "A card holds one more",
      look: { shape: "step", icon: "plus", on: !0 },
      gestures: { tap: [{ kind: "set_rule", rule: o.id, max: e + 1 }] }
    }), n === "clusters") {
      const l = A.find((b) => b.kind === "emptyDrop"), d = l?.drop, w = i.lanes[1]?.label ?? "Unsorted";
      y({
        id: "empty-drop",
        primitive: "emptyDrop",
        anchor: { kind: "board" },
        state: { value: d ?? null, sentence: d === "unsorted" ? "A card let go in empty space goes to " + w : "A card let go in empty space starts a new pile", ...l && { ruleId: l.id } },
        label: "Where a card let go in empty space goes: " + (d === "unsorted" ? w : d === "new-pile" ? "a new pile" : "a new pile (no rule)") + ". Press to change it.",
        look: { label: "Far drop: " + (d === "unsorted" ? w : d === "new-pile" ? "new pile" : "no rule"), icon: "drop", on: !!l },
        gestures: { tap: l ? d === "unsorted" ? [{ kind: "set_rule", rule: l.id, drop: "new-pile" }] : [{ kind: "remove_rule", rule: l.id }] : [{ kind: "add_rule", rule: { kind: "emptyDrop", drop: "unsorted" } }] }
      });
      const g = A.find((b) => b.kind === "rank"), m = g?.by, k = (i.nest?.fields ?? []).filter((b) => !b.flag).map((b) => ({ id: b.id, label: b.label })), C = [{ id: "count", label: "count" }, { id: "sources", label: "customers" }, ...k], R = m ? C.findIndex((b) => b.id === m) : -1, O = C[R + 1], I = (b) => C.find((H) => H.id === b)?.label ?? b ?? "";
      y({
        id: "rank",
        primitive: "rank",
        anchor: { kind: "board" },
        state: { value: m ?? null, sentence: m ? "Piles rank by " + I(m) : "Piles keep their order", ...g && { ruleId: g.id } },
        label: (m ? "Piles rank by " + I(m) : "Piles keep their order") + ". Press for " + (O ? "rank by " + O.label : "no ranking") + ".",
        look: { label: "Rank: " + (m ? I(m) : "off"), icon: "rank", on: !!g },
        gestures: { tap: g ? O ? [{ kind: "set_rule", rule: g.id, by: O.id }] : [{ kind: "remove_rule", rule: g.id }] : [{ kind: "add_rule", rule: { kind: "rank", by: "count" } }] }
      });
    }
  }
  for (const n of $) y({ id: n.id, primitive: "look", anchor: { kind: "board" }, pressed: n.on, state: { value: n.on, sentence: n.label }, label: n.said, look: { label: n.label, on: n.on }, gestures: { tap: [n.edit] } });
  for (const n of E) {
    if (F.has(n.key)) continue;
    const o = T(n.key);
    o && L.push(o);
  }
  return L;
}
const Ge = ["add_rule", "set_rule", "remove_rule", "set_lane_capacity", "add_lane", "set_appearance"], fe = "http://www.w3.org/2000/svg", Te = 400, De = 10, v = {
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
}, He = "var(--slatebox-board-font, system-ui, sans-serif)", ye = (i) => /var\([^,]+,\s*([^)]+)\)/.exec(i)?.[1].trim() ?? i;
function _(i, c, h) {
  const f = document.createElementNS(fe, i);
  for (const [s, u] of Object.entries(c)) f.setAttribute(s, String(u));
  return h?.fill && (f.setAttribute("fill", ye(h.fill)), f.style.setProperty("fill", h.fill)), h?.stroke && (f.setAttribute("stroke", ye(h.stroke)), f.style.setProperty("stroke", h.stroke)), f;
}
function pe(i, c, h, f, s) {
  const u = {
    // An archive box (a bin keeps what is dropped in it; it never deletes): a lid, a box, a handle.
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
    // A drop of paint: the lane's color.
    color: "M6 1.5 C6 1.5 2.5 5.6 2.5 7.8 A3.5 3.5 0 0 0 9.5 7.8 C9.5 5.6 6 1.5 6 1.5 Z"
  };
  if (!i || !u[i]) return null;
  const p = f / 12;
  return _("path", {
    d: u[i],
    transform: `translate(${c} ${h}) scale(${p})`,
    fill: "none",
    "stroke-width": 1.7,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
  }, { stroke: s });
}
function Z(i, c, h, f, s, u = "start", p = !1, r = !1) {
  const L = _("text", {
    x: i,
    y: c,
    "font-size": f,
    "text-anchor": u,
    "font-family": "system-ui, sans-serif",
    "pointer-events": "none",
    ...p ? { "font-weight": 600 } : {},
    ...r ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
  }, { fill: s, ...r ? { stroke: v.halo } : {} });
  return L.style.setProperty("font-family", He), L.textContent = h, L;
}
const se = (i, c, h, f, s) => `M${i + s},${c} H${i + h - s} A${s},${s} 0 0 1 ${i + h},${c + s} V${c + f - s} A${s},${s} 0 0 1 ${i + h - s},${c + f} H${i + s} A${s},${s} 0 0 1 ${i},${c + f - s} V${c + s} A${s},${s} 0 0 1 ${i + s},${c} Z`;
function Oe(i) {
  if (i.hint) return i.hint.length > 42 ? i.hint.slice(0, 41).replace(/\s+\S*$/, "") + "…" : i.hint;
  const c = i.label.split(/\.\s/)[0].replace(/\.$/, "").replace(/\s*\([^)]*\)/g, "");
  return c.length > 42 ? c.slice(0, 41).replace(/\s+\S*$/, "") + "…" : c;
}
function Ne(i, c) {
  if (i.length <= c) return [i];
  const h = i.lastIndexOf(" ", c), f = h > 0 ? i.slice(0, h + 1) : i.slice(0, c);
  let s = i.slice(f.length);
  return s.length > c && (s = s.slice(0, c - 1).replace(/\s+\S*$/, "") + "…"), [f, s];
}
function ve(i, c, h, f) {
  const s = _("g", { "pointer-events": "none" }), { hit: u, look: p } = i, r = u.height / 44, L = u.x + u.width / 2, A = u.y + u.height / 2, P = p.warn ? v.warn : v.line;
  if (p.shape === "line") {
    const x = (p.y ?? A) + c.dy;
    s.appendChild(_("line", {
      x1: p.x1 ?? u.x,
      x2: p.x2 ?? u.x + u.width,
      y1: x,
      y2: x,
      "stroke-width": p.on ? 2.5 : 1.5,
      "stroke-dasharray": p.on ? "8 5" : "3 5",
      "stroke-linecap": "round",
      ...p.on ? {} : { opacity: 0.7 }
    }, { stroke: p.on ? P : v.offLine }));
    const y = h ?? (i.pointerOnly ? "" : p.label ?? ""), $ = y || f ? Math.max(84 * r, (Math.max(y.length, f ? 7 : 0) * 13 * 0.56 + 40) * r) : 40 * r, E = 26 * r;
    s.appendChild(_("path", { d: se(L - $ / 2, x - E / 2, $, E, E / 2), "stroke-width": 1.5 }, { fill: p.on ? v.off : v.chip, stroke: p.on ? P : v.offLine })), s.appendChild(_("path", {
      d: `M${L - $ / 2 + 10 * r} ${x - 2 * r} l${4 * r} ${-4 * r} l${4 * r} ${4 * r} M${L - $ / 2 + 10 * r} ${x + 2 * r} l${4 * r} ${4 * r} l${4 * r} ${-4 * r}`,
      fill: "none",
      "stroke-width": 1.6,
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }, { stroke: p.on ? P : v.ink })), (y || f) && s.appendChild(Z(L + 8 * r, x + 4.5 * r, f ? "Saving…" : y, 13 * r, (p.on, v.ink), "middle", !!p.on));
  } else if (p.shape === "value") {
    const x = Math.min(30, u.height - 8), y = A - x / 2;
    s.appendChild(_("path", { d: se(u.x, y, u.width, x, x / 2), "stroke-width": 1 }, { fill: p.on ? v.off : v.chip, stroke: v.offLine })), s.appendChild(Z(L, A + 4.5, p.label ?? "", 13, v.ink, "middle", !!p.on));
  } else if (p.shape === "chip") {
    const x = 30 * r, y = A - x / 2;
    s.appendChild(_(
      "path",
      { d: se(u.x, y, u.width, x, x / 2), "stroke-width": 1.2, ...p.warn ? { "stroke-dasharray": "3 3" } : {} },
      { fill: p.on ? v.on : v.chip, stroke: p.on ? v.on : v.offLine }
    ));
    const $ = p.on ? v.onInk : v.ink, E = pe(p.icon, u.x + 12 * r, A - 6.5 * r, 13 * r, $);
    E && s.appendChild(E), s.appendChild(Z(u.x + (E ? 32 : 14) * r, A + 4.5 * r, f ? "Saving…" : p.label ?? "", 13 * r, $, "start", !!p.on));
  } else if (p.shape === "badge" || p.shape === "step") {
    const x = (p.shape === "step" ? 13 : 15) * r, y = p.shape === "badge" ? !!p.on : !1;
    s.appendChild(_(
      "circle",
      { cx: L, cy: A, r: x, "stroke-width": 1.4 },
      { fill: p.swatch ?? (y ? v.on : v.off), stroke: p.swatch ? v.ink : y ? v.on : p.shape === "step" && p.on ? P : v.offLine }
    ));
    const $ = pe(p.icon, L - 7 * r, A - 7 * r, 14 * r, y ? v.onInk : v.ink);
    $ && s.appendChild($), f && s.appendChild(_("circle", { cx: L, cy: A, r: x + 3 * r, fill: "none", "stroke-width": 2, "stroke-dasharray": "4 4" }, { stroke: v.line }));
  } else if (p.shape === "ghost") {
    const x = Math.min(r, u.width / 64);
    s.appendChild(_("path", { d: se(u.x, u.y, u.width, u.height, 10 * x), "stroke-width": 1.6, "stroke-dasharray": "6 5" }, { fill: "none", stroke: v.ghost }));
    const y = pe("plus", L - 9 * x, A - 16 * x, 18 * x, v.ink);
    y && s.appendChild(y), s.appendChild(Z(L, A + 18 * x, f ? "Adding…" : "Column", 12 * x, v.ink, "middle"));
  } else if (p.shape === "ladder") {
    const x = p.x1 ?? L, y = p.y ?? u.y, $ = p.rungGap ?? 30 * r, E = p.rungs ?? 6, T = Math.max(1, Math.min(E, Math.round((p.lit ?? E) + c.dy / $))), F = y + (E - 1) * $;
    for (const e of [-10 * r, 10 * r]) s.appendChild(_("line", { x1: x + e, x2: x + e, y1: y - 6 * r, y2: F + 6 * r, "stroke-width": 1.5 }, { stroke: v.offLine }));
    for (let e = 0; e < E; e++) {
      const a = e < T && (p.on || c.dy !== 0);
      s.appendChild(_("line", { x1: x - 10 * r, x2: x + 10 * r, y1: y + e * $, y2: y + e * $, "stroke-width": a ? 3 : 1.5, "stroke-linecap": "round" }, { stroke: a ? P : v.offLine }));
    }
    const n = y + (T - 1) * $, o = h ?? p.label ?? "";
    s.appendChild(_("circle", { cx: x, cy: n, r: 12 * r, "stroke-width": 1.6 }, { fill: v.off, stroke: p.on ? P : v.ink })), s.appendChild(_("path", { d: `M${x - 4 * r} ${n - 1 * r} l${4 * r} ${-4 * r} l${4 * r} ${4 * r} M${x - 4 * r} ${n + 1 * r} l${4 * r} ${4 * r} l${4 * r} ${-4 * r}`, fill: "none", "stroke-width": 1.5 }, { stroke: v.ink })), s.appendChild(Z(x, y - 16 * r, f ? "Saving…" : "Depth", 12 * r, v.ink, "middle", !0, !0)), (h || c.dy) && s.appendChild(Z(x + 18 * r, n + 4 * r, o, 12 * r, v.ink, "start", !0, !0));
  }
  return s;
}
function Re(i, c, h, f = {}) {
  const s = i?.canvas?.node;
  if (!s || typeof document > "u") return { update() {
  }, remove() {
  } };
  const u = document.createElementNS(fe, "g");
  u.setAttribute("data-rule-controls", ""), u.setAttribute("data-board-scope", c), u.setAttribute("role", "group"), u.setAttribute("aria-label", "How this board behaves: controls"), u.setAttribute("data-export-never", "");
  let p = h, r = f.origin ?? { x: 0, y: 0 }, L = !1, A = null, P = null, x, y = null;
  const $ = (n) => {
    const o = u.getScreenCTM?.();
    if (!o || typeof s.createSVGPoint != "function") return { x: n.clientX, y: n.clientY };
    const e = s.createSVGPoint();
    e.x = n.clientX, e.y = n.clientY;
    const a = e.matrixTransform(o.inverse());
    return { x: a.x, y: a.y };
  };
  async function E(n, o, e) {
    if (!o?.length || A || L) return;
    A = n.id, T();
    let a = !1;
    try {
      a = !!await f.onRuleEdit?.(o, e);
    } catch {
      a = !1;
    }
    if (A = null, L) return;
    P = { id: n.id, ok: a, until: Date.now() + 2e3 }, clearTimeout(x), x = setTimeout(() => {
      P = null, T();
    }, 2e3), T();
    const t = p.find((l) => l.id === n.id);
    f.announce?.(a ? (t?.state.sentence ?? e) + "." : "Not changed.");
  }
  function T() {
    if (L) return;
    const n = document.activeElement, o = n && u.contains(n) ? n.getAttribute("data-rule-control") : null;
    for (; u.firstChild; ) u.removeChild(u.firstChild);
    u.setAttribute("transform", `translate(${r.x} ${r.y})`);
    const e = /* @__PURE__ */ new Map(), a = (t, l) => {
      if (!t.group) {
        u.appendChild(l);
        return;
      }
      let d = e.get(t.group);
      d || (d = _("g", { role: "group", "aria-label": t.group + " controls", "data-rule-group": t.group }), e.set(t.group, d), u.appendChild(d)), d.appendChild(l);
    };
    for (const t of p) {
      if (t.look.shape === "value") {
        const B = _("g", { "data-rule-readout": t.id, "aria-hidden": "true", "pointer-events": "none" });
        B.appendChild(ve(t, { dy: 0 }, null, !1)), a(t, B);
        continue;
      }
      const l = y?.control.id === t.id && y.moved, d = l ? y.delta : { dx: 0, dy: 0 }, w = l ? t.gestures.preview?.(d) ?? null : null, g = _("g", {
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
      g.style.setProperty("outline", "none");
      const m = ve(t, d, w, A === t.id);
      t.disabled && m.setAttribute("opacity", "0.5"), g.appendChild(m);
      const { hit: k } = t, C = _("rect", {
        x: k.x,
        y: k.y + (t.look.shape === "line" || t.look.shape === "ladder" ? d.dy : 0),
        width: k.width,
        height: k.height,
        rx: Math.min(k.width, k.height) / 2,
        "pointer-events": "all",
        "data-rule-hit": ""
      }, { fill: "transparent" });
      C.style.setProperty("touch-action", "none"), g.appendChild(C);
      const R = _("rect", {
        x: k.x - 3,
        y: k.y - 3 + (t.look.shape === "line" ? d.dy : 0),
        width: k.width + 6,
        height: k.height + 6,
        rx: Math.min(k.width, k.height) / 2 + 3,
        fill: "none",
        "stroke-width": 2.5,
        "pointer-events": "none",
        "data-rule-focus": "",
        opacity: 0
      }, { stroke: v.line });
      g.appendChild(R);
      const O = _("title", {});
      O.textContent = t.label, g.appendChild(O);
      const I = Math.min(k.width, k.height) / 44, b = t.look.shape === "line" || t.look.shape === "ladder" ? null : Oe(t), H = 12 * I, K = H * 0.58, q = 8 * I, Q = H * 1.3, J = t.hintBounds ? t.hintBounds.right - t.hintBounds.left : 1 / 0, D = b ? Ne(b, Math.max(8, Math.floor((J - q * 2) / K))) : [], U = D.length ? Math.max(...D.map((B) => B.trimEnd().length)) * K + q * 2 : 0, ee = 22 * I + (D.length - 1) * Q;
      let V = t.hintAt?.x ?? k.x + k.width / 2;
      const ie = t.hintAt?.y ?? k.y - 8 * I;
      if (t.hintBounds) {
        const { left: B, right: W } = t.hintBounds;
        V = U >= W - B ? (B + W) / 2 : Math.max(B + U / 2, Math.min(W - U / 2, V));
      }
      const M = D.length ? _(
        "path",
        { d: se(V - U / 2, ie - 16 * I, U, ee, 11 * I), "stroke-width": 1, "pointer-events": "none", "data-rule-hint-back": "" },
        { fill: v.off, stroke: v.offLine }
      ) : null, S = D.length ? Z(V, ie, D.length === 1 ? D[0] : "", H, v.ink, "middle", !0, !1) : null;
      S && D.length > 1 && D.forEach((B, W) => {
        const N = document.createElementNS(fe, "tspan");
        N.setAttribute("x", String(V)), N.setAttribute("dy", String(W ? Q : 0)), N.textContent = B, S.appendChild(N);
      });
      const G = (B) => {
        for (const W of [M, S])
          W?.setAttribute("opacity", B ? "1" : "0"), W?.setAttribute("visibility", B ? "visible" : "hidden");
      };
      M && S && (S.setAttribute("data-rule-hint", ""), g.appendChild(M), g.appendChild(S), G(!1));
      let te;
      if (g.addEventListener("focus", () => {
        R.setAttribute("opacity", "1"), G(!0);
      }), g.addEventListener("blur", () => {
        R.setAttribute("opacity", "0"), G(!1);
      }), g.addEventListener("pointerenter", () => {
        clearTimeout(te), te = setTimeout(() => {
          !L && g.isConnected && G(!0);
        }, Te);
      }), g.addEventListener("pointerleave", () => {
        clearTimeout(te), document.activeElement !== g && G(!1);
      }), F(g, t), P?.id === t.id && P.until > Date.now()) {
        const B = P.ok ? t.state.sentence : "Not changed";
        g.appendChild(Z(V, t.hintAt ? ie : k.y - 8 * (k.height / 44), B, 13 * I, P.ok ? v.line : v.refuse, "middle", !0, !0)), g.setAttribute("data-rule-flash", B);
      }
      a(t, g);
    }
    s.lastChild !== u && s.appendChild(u), o && u.querySelector(`[data-rule-control="${CSS.escape ? CSS.escape(o) : o}"]`)?.focus({ preventScroll: !0 });
  }
  function F(n, o) {
    const e = (a) => a.stopPropagation();
    n.addEventListener("mousedown", e), n.addEventListener("touchstart", e, { passive: !0 }), n.addEventListener("dblclick", (a) => {
      a.stopPropagation(), a.preventDefault();
    }), n.addEventListener("pointerdown", (a) => {
      if (a.stopPropagation(), a.preventDefault(), A || y) return;
      const t = {
        control: o,
        start: $(a),
        delta: { dx: 0, dy: 0 },
        moved: !1,
        holdDone: !1,
        pointerId: a.pointerId,
        client: { x: a.clientX, y: a.clientY },
        strayed: !1
      };
      y = t;
      const l = () => {
        t.strayed = !0, clearTimeout(t.holdTimer);
      }, d = (m) => {
        y === t && m.pointerId !== t.pointerId && l();
      }, w = (m) => {
        if (y !== t || m.pointerId !== t.pointerId) return;
        if (!t.control.gestures.drag) {
          Math.hypot(m.clientX - t.client.x, m.clientY - t.client.y) >= De && l();
          return;
        }
        const k = $(m), C = { dx: k.x - t.start.x, dy: k.y - t.start.y };
        !t.moved && Math.hypot(C.dx, C.dy) < 5 || (m.preventDefault(), t.moved = !0, clearTimeout(t.holdTimer), t.delta = t.control.gestures.axis === "x" ? { dx: C.dx, dy: 0 } : { dx: 0, dy: C.dy }, T());
      }, g = (m) => {
        if (m.pointerId !== t.pointerId || (window.removeEventListener("pointermove", w, !0), window.removeEventListener("pointerup", g, !0), window.removeEventListener("pointercancel", g, !0), window.removeEventListener("pointerdown", d, !0), y !== t)) return;
        y = null, clearTimeout(t.holdTimer);
        const k = t.control;
        if (m.type === "pointercancel" || t.holdDone || t.strayed && !t.moved) {
          T();
          return;
        }
        if (m.stopPropagation(), t.moved && k.gestures.drag) {
          const C = k.gestures.preview?.(t.delta) ?? k.label, R = k.gestures.drag(t.delta);
          T(), E(k, R, C);
        } else k.gestures.tap ? E(k, k.gestures.tap, k.label) : T();
      };
      window.addEventListener("pointermove", w, !0), window.addEventListener("pointerup", g, !0), window.addEventListener("pointercancel", g, !0), window.addEventListener("pointerdown", d, !0), o.gestures.hold && (t.holdTimer = setTimeout(() => {
        y !== t || t.moved || (t.holdDone = !0, E(t.control, t.control.gestures.hold, t.control.label));
      }, 550));
    }), n.addEventListener("click", e), n.addEventListener("contextmenu", (a) => {
      a.preventDefault(), a.stopPropagation(), o.gestures.hold && E(o, o.gestures.hold, o.label);
    }), n.addEventListener("keydown", (a) => {
      const t = a.key, { gestures: l } = o;
      let d;
      if ((t === "Enter" || t === " ") && a.shiftKey && l.hold) d = l.hold;
      else if (t === "Enter" || t === " ") d = l.tap;
      else if ((t === "Delete" || t === "Backspace") && l.remove) d = l.remove;
      else if (l.drag && l.step && /^Arrow(Up|Down|Left|Right)$/.test(t)) {
        const w = t === "ArrowUp" || t === "ArrowLeft" ? -1 : 1;
        d = l.drag(l.axis === "x" ? { dx: w * l.step, dy: 0 } : { dx: 0, dy: w * l.step });
      } else return;
      a.preventDefault(), a.stopPropagation(), E(o, d, o.label);
    });
  }
  return T(), {
    update(n, o) {
      L || (p = n, o && (r = o), y && !n.some((e) => e.id === y.control.id) ? y = null : y && (y = { ...y, control: n.find((e) => e.id === y.control.id) }), T());
    },
    remove() {
      L = !0, clearTimeout(x), y && clearTimeout(y.holdTimer), u.remove();
    }
  };
}
$e({ controls: Pe, draw: Re });
export {
  Te as HINT_DELAY,
  Ge as RULE_CONTROL_EDITS,
  De as STRAY_PX,
  v as controlInk,
  Re as drawRuleControls,
  Ne as hintLines,
  Oe as hintOf,
  Pe as ruleControls,
  Ie as ruleControlsFamily,
  je as ruleControlsLayoutOf
};
