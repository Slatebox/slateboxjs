import { N as y, e as k, T as w, F as T } from "./canvas-infographic-CQP6Vgn2.mjs";
import { q as h, u as A, x as m, y as d, T as u, F as x } from "./canvas-canvas-CIjfunIq.mjs";
const O = ["section", "slot", "index", "manual"], E = /^[A-Za-z0-9_-]{1,64}$/, _ = /^[a-z0-9-]{1,40}$/, j = (t) => !!t && typeof t == "object" && !Array.isArray(t);
function N(t, n) {
  if (t === null) return null;
  if (!j(t)) return `${n} must be an object {section, slot, index?, manual?}, or null.`;
  const o = Object.keys(t).filter((s) => !O.includes(s));
  return o.length ? `${n} has an unknown field: ${o.join(", ")}.` : typeof t.section != "string" || !E.test(t.section) ? `${n}.section must be 1 to 64 letters, digits, _ or -.` : typeof t.slot != "string" || !_.test(t.slot) ? `${n}.slot must be 1 to 40 of a-z, 0-9 and -.` : t.index !== void 0 && !(Number.isInteger(t.index) && t.index >= 0 && t.index <= 999) ? `${n}.index must be a whole number from 0 to 999.` : t.manual !== void 0 && typeof t.manual != "boolean" ? `${n}.manual must be true or false.` : null;
}
const C = (t) => t !== null && N(t, "part") === null, p = ["sourced", "unsourced", "changed"], b = ["url", "doc"], R = ["id", "text", "display", "value", "status", "source"], I = ["kind", "ref", "title"], F = /^[A-Za-z0-9_-]{1,64}$/, g = 12, l = (t) => !!t && typeof t == "object" && !Array.isArray(t), a = (t, n) => typeof t == "string" && t.length <= n;
function P(t, n) {
  if (t === null) return null;
  if (!l(t)) return `${n} must be an object {facts: [...]}, or null.`;
  const o = Object.keys(t).filter((s) => s !== "facts");
  if (o.length) return `${n} has an unknown field: ${o.join(", ")}.`;
  if (!Array.isArray(t.facts) || t.facts.length < 1 || t.facts.length > g) return `${n}.facts must list 1 to ${g} facts.`;
  for (const [s, e] of t.facts.entries()) {
    const i = `${n}.facts[${s}]`;
    if (!l(e)) return `${i} must be an object {id, display, status, text?, value?, source?}.`;
    const c = Object.keys(e).filter((r) => !R.includes(r));
    if (c.length) return `${i} has an unknown field: ${c.join(", ")}.`;
    if (typeof e.id != "string" || !F.test(e.id)) return `${i}.id must be 1 to 64 letters, digits, _ or -.`;
    if (!a(e.display, 80) || !e.display) return `${i}.display must be the number as printed, 1 to 80 characters.`;
    if (!p.includes(e.status)) return `${i}.status must be one of ${p.join(", ")}.`;
    if (e.text !== void 0 && !a(e.text, 300)) return `${i}.text must be at most 300 characters.`;
    if (e.value !== void 0 && !(typeof e.value == "number" && Number.isFinite(e.value))) return `${i}.value must be a number.`;
    if (e.source !== void 0) {
      const r = e.source;
      if (!l(r) || !b.includes(r.kind)) return `${i}.source must be an object whose kind is one of ${b.join(", ")}.`;
      const f = Object.keys(r).filter(($) => !I.includes($));
      if (f.length) return `${i}.source has an unknown field: ${f.join(", ")}.`;
      if (r.ref !== void 0 && !a(r.ref, 2e3)) return `${i}.source.ref must be at most 2000 characters.`;
      if (r.title !== void 0 && !a(r.title, 200)) return `${i}.source.title must be at most 200 characters.`;
    }
  }
  return null;
}
const D = (t) => t !== null && P(t, "cite") === null, L = /^[a-z][a-z0-9-]{0,23}$/, M = /^[A-Za-z0-9_-]{1,64}$/, z = /^[a-z0-9-]{1,40}$/;
function S(t) {
  const n = m();
  if (n) {
    t(n);
    return;
  }
  A().then(t, (o) => console.warn("[slatebox] could not load the artwork drawing", o));
}
function Z(t) {
  S((n) => {
    t?.isRemoved || n.drawArtwork(t);
  });
}
function B(t) {
  const n = t?.options || {}, o = n.svgContent;
  if (typeof o != "string" || !o) return null;
  if (n.artwork) {
    const s = m();
    return s ? s.artworkMarkup(o, String(t.id ?? n.id ?? "note"), n.artwork) : null;
  }
  return h(o) ? o : null;
}
function v(t) {
  const n = t?.svgGroup?.node;
  if (!n || typeof n.setAttribute != "function") return;
  const o = t.options || {}, s = (c, r) => {
    r !== null ? n.setAttribute(c, r) : typeof n.hasAttribute == "function" && n.hasAttribute(c) && n.removeAttribute(c);
  };
  s("data-sb-role", y.includes(o.sbRole) ? o.sbRole : null);
  const e = o.sbPart, i = e && typeof e == "object" && M.test(String(e.section)) && z.test(String(e.slot));
  s("data-sb-section", i ? String(e.section) : null), s("data-sb-slot", i ? String(e.slot) : null), s("data-sb-index", i && Number.isInteger(e.index) ? String(e.index) : null), s("data-sb-accent", typeof o.sbAccent == "string" && L.test(o.sbAccent) ? o.sbAccent : null);
}
function G(t, n) {
  const o = n?.data || {}, s = t?.nodes?.one?.(o.id);
  if (s) {
    if (o.svgContent == null || o.artwork == null) {
      if (!s.options.artwork) return;
      s.nestedSvg?.remove?.(), s.nestedSvg = void 0, delete s.options.svgContent, delete s.options.artwork;
      return;
    }
    S((e) => {
      s.isRemoved || e.applyArtworkData(s, o);
    });
  }
}
const H = {
  fontWeight: (t) => typeof t == "number" && x.includes(t),
  fontStyle: (t) => T.includes(t),
  letterSpacing: (t) => d(t, u.letterSpacingMin, u.letterSpacingMax),
  lineHeight: (t) => d(t, u.lineHeightMin, u.lineHeightMax),
  textTransform: (t) => w.includes(t),
  numeric: (t) => k.includes(t)
};
function W(t, n) {
  const o = n?.data || {}, s = t?.nodes?.one?.(o.id);
  if (s) {
    for (const [e, i] of Object.entries(H)) {
      if (!(e in o)) continue;
      const c = o[e];
      c == null ? delete s.options[e] : i(c) && (s.options[e] = c);
    }
    s.applyTextStyle?.();
  }
}
const Y = {
  sbRole: (t) => typeof t == "string" && y.includes(t),
  sbPart: C,
  cite: D
};
function X(t, n) {
  if (!(!t || !n || !("sbRole" in n || "sbPart" in n || "cite" in n))) {
    for (const [o, s] of Object.entries(Y)) {
      if (!(o in n)) continue;
      const e = n[o];
      e == null ? delete t.options[o] : s(e) && (t.options[o] = e);
    }
    v(t);
  }
}
export {
  G as applyArtworkPackage,
  X as applyNoteRoleOptions,
  v as applyRoleAttributes,
  W as applyTypePackage,
  Z as drawArtwork,
  B as previewMarkup
};
