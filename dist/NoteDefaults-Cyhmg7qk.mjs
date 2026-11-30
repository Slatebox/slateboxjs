const f = Object.freeze({
  fontSize: 14,
  fontFamily: "Arial, sans-serif",
  fontColor: "#000000",
  borderColor: "#cccccc",
  borderWidth: 1,
  backgroundColor: "#f0f0f0"
}), e = Object.freeze({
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
});
function c(r) {
  const o = /^#([0-9a-f]{6})$/i.exec(String(r ?? "").trim());
  if (o)
    return "#" + o[1].match(/../g).map((t) => Math.round(parseInt(t, 16) * 0.62).toString(16).padStart(2, "0")).join("");
}
const a = Object.freeze({
  backgroundColor: e.sticky.style.backgroundColor,
  textColor: e.sticky.style.foregroundColor,
  borderColor: c(e.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), d = "#fffdf6";
export {
  f as D,
  e as N,
  d as P,
  a,
  c
};
