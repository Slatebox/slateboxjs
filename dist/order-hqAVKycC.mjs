const i = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", d = (e) => typeof e == "string" && /^[0-9A-Za-z]{0,47}[1-9A-Za-z]$/.test(e);
function o(e, r) {
  if (r !== null) {
    let t = 0;
    for (; (e[t] ?? "0") === r[t]; ) t++;
    if (t > 0) return r.slice(0, t) + o(e.slice(t), r.slice(t));
  }
  const n = e ? i.indexOf(e[0]) : 0, l = r !== null ? i.indexOf(r[0]) : i.length;
  return l - n > 1 ? i[Math.round((n + l) / 2)] : r && r.length > 1 ? r.slice(0, 1) : i[n] + o(e.slice(1), null);
}
function s(e, r) {
  if (e && r && e >= r) throw new Error("Order keys out of order.");
  return o(e ?? "", r ?? null);
}
const u = (e, r) => (e.order ?? "") < (r.order ?? "") ? -1 : (e.order ?? "") > (r.order ?? "") ? 1 : e.id < r.id ? -1 : e.id > r.id ? 1 : 0;
function c(e) {
  const r = [];
  for (let n = 0; n < e; n++) r.push(s(r[n - 1] ?? null, null));
  return r;
}
export {
  s as a,
  u as b,
  d as i,
  c as o
};
