import { boardPalette as Z, mix as R, workshopNodeIds as b, chromeScaleAt as W, contrast as E, readableOn as F, workshopDestinations as G, workshopRefusal as K } from "./workshop-model.mjs";
const q = "http://www.w3.org/2000/svg";
function J(s) {
  if (!s) return { open: "#1f7a5c", refuse: "#c2410c", dim: "#6b6a64", halo: "#ffffff" };
  const n = Z(s), t = (r, ...y) => y.find((c) => /^#[0-9a-f]{6}$/i.test(c) && E(c, n.column) >= r) ?? F(n.column, "#111111", "#ffffff");
  return { open: t(3, s.accent, "#6fd0a4", "#1f7a5c"), refuse: t(4.5, "#ff9a62", "#b93c0b"), dim: R(n.column, t(3, s.ink, s.paper), 0.35), halo: n.column };
}
function v(s, n) {
  const t = document.createElementNS(q, s);
  for (const [r, y] of Object.entries(n)) t.setAttribute(r, String(y));
  return t;
}
const H = (s, n, t, r, y) => {
  const c = Math.max(0, Math.min(y, t / 2, r / 2));
  return `M ${s + c} ${n} H ${s + t - c} Q ${s + t} ${n} ${s + t} ${n + c} V ${n + r - c} Q ${s + t} ${n + r} ${s + t - c} ${n + r} H ${s + c} Q ${s} ${n + r} ${s} ${n + r - c} V ${n + c} Q ${s} ${n} ${s + c} ${n} Z`;
};
function B(s, n, t) {
  const r = [], y = s.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  let c = "", d = 0;
  for (const a of y) {
    if (/[A-Za-z]/.test(a)) {
      c = a, d = 0, r.push(a);
      continue;
    }
    const o = Number(a), $ = c === "H" ? n : c === "V" ? t : d % 2 === 0 ? n : t;
    r.push(String(Math.round((o + $) * 100) / 100)), d++;
  }
  return r.join(" ");
}
function L(s) {
  const n = s?.canvas?.node, t = v("g", { "data-drop-cues": "", "pointer-events": "none", "data-export-never": "" }), r = v("g", { "data-drop-cues-top": "", "pointer-events": "none", "data-export-never": "" });
  let y = !1;
  const c = () => {
    for (; t.firstChild; ) t.removeChild(t.firstChild);
    for (; r.firstChild; ) r.removeChild(r.firstChild);
    t.remove(), r.remove();
  };
  return {
    clear: c,
    draw(d) {
      if (y || !n || (c(), !d.targets.length && !d.ghost)) return;
      const a = J(d.palette), o = Math.max(1, d.scale ?? 1);
      for (const e of [t, r]) e.setAttribute("transform", `translate(${d.origin.x} ${d.origin.y})`);
      for (const e of d.targets) {
        const u = d.over === e.name, h = e.ring ? 5 * o : 0, i = { x: e.x - h, y: e.y - h, w: e.width + h * 2, h: e.height + h * 2 }, g = v("path", {
          d: H(i.x, i.y, i.w, i.h, e.ring ? 12 : 10),
          "data-cue-target": e.name,
          "data-cue": e.open ? u ? "over" : "open" : "refused",
          ...e.reason && { "data-cue-reason": e.reason },
          fill: e.ring ? "none" : e.open ? a.open : a.dim,
          "fill-opacity": e.open ? u ? 0.18 : 0.1 : 0.28,
          stroke: e.open ? a.open : a.refuse,
          "stroke-width": (e.open ? u ? 3 : 2 : 1.5) * o,
          "stroke-opacity": e.open ? u ? 0.95 : 0.75 : 0.6,
          ...!e.open && { "stroke-dasharray": `${6 * o} ${5 * o}` }
        });
        if (t.appendChild(g), e.line && e.open && t.appendChild(v("line", {
          x1: e.line.x1,
          y1: e.line.y,
          x2: e.line.x2,
          y2: e.line.y,
          stroke: a.open,
          "stroke-width": (u ? 14 : 10) * o,
          "stroke-opacity": u ? 0.35 : 0.22,
          "stroke-linecap": "round",
          "data-cue-line": e.name
        })), !e.open) {
          const p = i.x + i.w - 12 * o, f = i.y + 12 * o, x = v("g", { "data-cue-mark": e.name });
          x.appendChild(v("circle", { cx: p, cy: f, r: 7 * o, fill: a.halo, stroke: a.refuse, "stroke-width": 1.75 * o })), x.appendChild(v("line", { x1: p - 4.5 * o, y1: f + 4.5 * o, x2: p + 4.5 * o, y2: f - 4.5 * o, stroke: a.refuse, "stroke-width": 1.75 * o, "stroke-linecap": "round" })), r.appendChild(x);
        }
        !e.open && u && e.reason && N(e.reason, i.x + i.w / 2, i.y - 8 * o);
      }
      if (d.picked) {
        const e = d.picked, u = 5 * o;
        t.appendChild(v("path", e.path ? { d: B(e.path, e.x, e.y), fill: "none", stroke: a.open, "stroke-width": u * 2 + 3 * o, "stroke-linejoin": "round", "stroke-opacity": 0.95, "data-cue-picked": "" } : { d: H(e.x - u, e.y - u, e.width + u * 2, e.height + u * 2, 12 * o), fill: "none", stroke: a.open, "stroke-width": 3 * o, "stroke-opacity": 0.95, "data-cue-picked": "" }));
      }
      if (d.refusal && N(d.refusal.text, d.refusal.x, d.refusal.y), d.ghost) {
        const e = d.ghost;
        if (t.appendChild(v("path", {
          d: e.path ? B(e.path, e.x, e.y) : H(e.x, e.y, e.width, e.height, 10),
          fill: a.open,
          "fill-opacity": 0.12,
          stroke: a.open,
          "stroke-width": 2 * o,
          "stroke-dasharray": `${7 * o} ${5 * o}`,
          "data-cue-ghost": ""
        })), e.text) {
          const u = v("text", {
            x: e.x + e.width / 2,
            y: e.y - 8 * o,
            "text-anchor": "middle",
            "font-size": 18 * o,
            "font-weight": 600,
            fill: a.open,
            stroke: a.halo,
            "stroke-width": 4 * o,
            "paint-order": "stroke",
            "stroke-linejoin": "round",
            "font-family": "var(--slatebox-board-font, system-ui, sans-serif)",
            "data-cue-ghost-text": ""
          });
          u.textContent = e.text, r.appendChild(u);
        }
      }
      const $ = d.above && d.above.parentNode === n ? d.above : null;
      t.firstChild && n.insertBefore(t, $ ? $.nextSibling : n.firstChild), r.firstChild && n.appendChild(r);
      function N(e, u, h) {
        const i = v("text", {
          x: u,
          y: h,
          "text-anchor": "middle",
          "font-size": 16 * o,
          "font-weight": 600,
          fill: a.refuse,
          stroke: a.halo,
          "stroke-width": 4 * o,
          "paint-order": "stroke",
          "stroke-linejoin": "round",
          "font-family": "var(--slatebox-board-font, system-ui, sans-serif)",
          "data-cue-said": ""
        });
        i.textContent = e, r.appendChild(i);
      }
    },
    destroy() {
      y = !0, c();
    }
  };
}
function X(s) {
  const { kit: n, origin: t, owned: r, drawn: y, noteId: c } = s, d = L(s.slate);
  let a = null;
  const o = (h) => ({ x: h.x - t.x, y: h.y - t.y });
  function $(h, i, g) {
    if (a && a.cardId === h && a.board === i && a.layout === g) return a.targets;
    let p = null;
    try {
      p = n?.dropTargets?.(i, h, g) ?? null;
    } catch (f) {
      console.warn("WORKSHOP: the board kit could not say where the card may go", f);
    }
    return p || (p = !n || n.laneCues ? N(h, i, g) : []), a = { cardId: h, board: i, layout: g, targets: p }, p;
  }
  function N(h, i, g) {
    const p = i.cards.find((l) => l.id === h);
    if (!p) return [];
    const f = new Set(G(i, h).map((l) => l.id)), x = n ? n.places(i, g).parts.filter((l) => l.name.startsWith("column-")).map((l) => ({ laneId: l.name.slice(7), x: l.x, y: l.y, width: l.width, height: l.height })) : i.lanes.flatMap((l) => {
      const k = r.get(c(b.column(l.id)))?.options;
      return k ? [{ laneId: l.id, x: (k.x ?? 0) - t.x, y: (k.y ?? 0) - t.y, width: k.width ?? 0, height: k.height ?? 0 }] : [];
    }), P = [];
    for (const l of i.lanes) {
      const k = l.id === p.laneId;
      if (k && i.rank?.lane !== l.id) continue;
      const w = x.find((j) => j.laneId === l.id);
      if (!w) continue;
      const C = k || f.has(l.id);
      P.push({
        name: b.column(l.id),
        x: w.x,
        y: w.y,
        width: w.width,
        height: w.height,
        open: C,
        ...!C && { reason: K(i, h, l.id) ?? "That move is not available." }
      });
    }
    return P;
  }
  function e(h, i) {
    const g = o(i);
    let p = null;
    for (const f of h) {
      const x = f.ring ? 5 : 0;
      g.x >= f.x - x && g.x <= f.x + f.width + x && g.y >= f.y - x && g.y <= f.y + f.height + x && (p = f);
    }
    return p;
  }
  function u(h) {
    const { board: i, cardId: g, held: p, staged: f, armed: x, aim: P, point: l } = h, k = $(g, i, h.layout), w = p ? p.outcome : f ? f.laneId ? { kind: "candidate", laneId: f.laneId, next: f.next } : null : P?.outcome ?? null, C = l ? e(k, l) : f?.laneId ? k.find((m) => m.name === b.column(f.laneId)) ?? null : null;
    let j = C?.name ?? null;
    w?.kind === "candidate" && !C && (j = k.find((m) => m.name === b.column(w.laneId))?.name ?? null);
    const O = l && o(l), Q = W(h.zoom), D = w?.kind === "refused" && O && (!C || C.open) ? { text: w.reason, x: O.x, y: O.y - 28 * Q } : null;
    let z = null;
    if (w?.kind === "candidate") {
      const m = s.notesOf(w.next).find((S) => S.options.id === b.card(g))?.options;
      m && (z = { x: Number(m.xPos) - t.x, y: Number(m.yPos) - t.y, width: Number(m.width), height: Number(m.height) }, m.hitBox && Object.assign(z, { path: m.vectorPath, ...!p && { text: String(m.text ?? "").split(`
`).pop() } }));
    }
    const T = i.lanes.map((m) => r.get(c(b.column(m.id)))?.svgGroup?.node).reduce((m, S) => S && (!m || m.compareDocumentPosition(S) & 4) ? S : m, null), M = !p && !f && x ? c(b.card(x.cardId)) : null, I = M ? r.get(M)?.options : null, A = M ? y.get(M) : null, V = I ? {
      x: (I.x ?? 0) - t.x,
      y: (I.y ?? 0) - t.y,
      width: I.width ?? 0,
      height: I.height ?? 0,
      ...A?.hitBox && A.vectorPath && { path: String(A.vectorPath) }
    } : null;
    d.draw({ origin: t, targets: k, over: j, refusal: D, ghost: z, palette: i.appearance?.palette, above: T, picked: V, scale: Q });
  }
  return { targets: $, at: e, paint: u, clear: d.clear, destroy: d.destroy };
}
export {
  X as createCardCues,
  L as createDropCues,
  J as cueInk,
  B as shiftPath
};
