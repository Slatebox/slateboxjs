const l = Object.freeze({
  fontSize: 14,
  fontFamily: "Arial, sans-serif",
  fontColor: "#000000",
  borderColor: "#cccccc",
  borderWidth: 1,
  backgroundColor: "#f0f0f0"
}), n = Object.freeze({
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
}), d = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), a = (e) => {
  const [c, r, o] = e.map(d);
  return 0.2126 * c + 0.7152 * r + 0.0722 * o;
}, i = (e, c) => {
  const [r, o] = [a(e), a(c)];
  return (Math.max(r, o) + 0.05) / (Math.min(r, o) + 0.05);
};
function s(e) {
  const c = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!c) return;
  const r = c[1].match(/../g).map((t) => parseInt(t, 16));
  let o = r.map((t) => Math.round(t * 0.62));
  for (let t = 62; a(r) >= 0.18 && t >= 20 && (o = r.map((f) => Math.round(f * t / 100)), !(i(o, r) >= 3)); t--)
    ;
  return "#" + o.map((t) => t.toString(16).padStart(2, "0")).join("");
}
const b = Object.freeze({
  backgroundColor: n.sticky.style.backgroundColor,
  textColor: n.sticky.style.foregroundColor,
  borderColor: s(n.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), g = "#fffdf6";
export {
  l as D,
  n as N,
  g as P,
  b as a,
  s as c
};
