import { N as u, e as d, T as b, F as g } from "./canvas-infographic-BgDgqfZ0.mjs";
import { m as f, o as S, q as w, u as l, F as y, T as c } from "./canvas-canvas-DZHbVjiF.mjs";
const T = ["section", "slot", "index", "manual"], k = /^[A-Za-z0-9_-]{1,64}$/, m = /^[a-z0-9-]{1,40}$/, A = (t) => !!t && typeof t == "object" && !Array.isArray(t);
function O(t, n) {
  if (t === null) return null;
  if (!A(t)) return `${n} must be an object {section, slot, index?, manual?}, or null.`;
  const o = Object.keys(t).filter((e) => !T.includes(e));
  return o.length ? `${n} has an unknown field: ${o.join(", ")}.` : typeof t.section != "string" || !k.test(t.section) ? `${n}.section must be 1 to 64 letters, digits, _ or -.` : typeof t.slot != "string" || !m.test(t.slot) ? `${n}.slot must be 1 to 40 of a-z, 0-9 and -.` : t.index !== void 0 && !(Number.isInteger(t.index) && t.index >= 0 && t.index <= 999) ? `${n}.index must be a whole number from 0 to 999.` : t.manual !== void 0 && typeof t.manual != "boolean" ? `${n}.manual must be true or false.` : null;
}
const E = (t) => t !== null && O(t, "part") === null, x = /^[a-z][a-z0-9-]{0,23}$/, N = /^[A-Za-z0-9_-]{1,64}$/, R = /^[a-z0-9-]{1,40}$/;
function p(t) {
  const n = f();
  if (n) {
    t(n);
    return;
  }
  w().then(t, (o) => console.warn("[slatebox] could not load the artwork drawing", o));
}
function I(t) {
  p((n) => {
    t?.isRemoved || n.drawArtwork(t);
  });
}
function M(t) {
  const n = t?.options || {}, o = n.svgContent;
  if (typeof o != "string" || !o) return null;
  if (n.artwork) {
    const e = f();
    return e ? e.artworkMarkup(o, String(t.id ?? n.id ?? "note"), n.artwork) : null;
  }
  return S(o) ? o : null;
}
function _(t) {
  const n = t?.svgGroup?.node;
  if (!n || typeof n.setAttribute != "function") return;
  const o = t.options || {}, e = (s, a) => {
    a !== null ? n.setAttribute(s, a) : typeof n.hasAttribute == "function" && n.hasAttribute(s) && n.removeAttribute(s);
  };
  e("data-sb-role", u.includes(o.sbRole) ? o.sbRole : null);
  const i = o.sbPart, r = i && typeof i == "object" && N.test(String(i.section)) && R.test(String(i.slot));
  e("data-sb-section", r ? String(i.section) : null), e("data-sb-slot", r ? String(i.slot) : null), e("data-sb-index", r && Number.isInteger(i.index) ? String(i.index) : null), e("data-sb-accent", typeof o.sbAccent == "string" && x.test(o.sbAccent) ? o.sbAccent : null);
}
function j(t, n) {
  const o = n?.data || {}, e = t?.nodes?.one?.(o.id);
  if (e) {
    if (o.svgContent == null || o.artwork == null) {
      if (!e.options.artwork) return;
      e.nestedSvg?.remove?.(), e.nestedSvg = void 0, delete e.options.svgContent, delete e.options.artwork;
      return;
    }
    p((i) => {
      e.isRemoved || i.applyArtworkData(e, o);
    });
  }
}
const $ = {
  fontWeight: (t) => typeof t == "number" && y.includes(t),
  fontStyle: (t) => g.includes(t),
  letterSpacing: (t) => l(t, c.letterSpacingMin, c.letterSpacingMax),
  lineHeight: (t) => l(t, c.lineHeightMin, c.lineHeightMax),
  textTransform: (t) => b.includes(t),
  numeric: (t) => d.includes(t)
};
function L(t, n) {
  const o = n?.data || {}, e = t?.nodes?.one?.(o.id);
  if (e) {
    for (const [i, r] of Object.entries($)) {
      if (!(i in o)) continue;
      const s = o[i];
      s == null ? delete e.options[i] : r(s) && (e.options[i] = s);
    }
    e.applyTextStyle?.();
  }
}
const h = {
  sbRole: (t) => typeof t == "string" && u.includes(t),
  sbPart: E
};
function z(t, n) {
  if (!(!t || !n || !("sbRole" in n || "sbPart" in n))) {
    for (const [o, e] of Object.entries(h)) {
      if (!(o in n)) continue;
      const i = n[o];
      i == null ? delete t.options[o] : e(i) && (t.options[o] = i);
    }
    _(t);
  }
}
export {
  j as applyArtworkPackage,
  z as applyNoteRoleOptions,
  _ as applyRoleAttributes,
  L as applyTypePackage,
  I as drawArtwork,
  M as previewMarkup
};
