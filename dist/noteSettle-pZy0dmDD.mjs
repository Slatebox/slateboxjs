function y(o, n) {
const t = o.slate;
t && (o.options.height !== n && u(t, o, { width: o.options.width || 100, height: n || 0 }), p(t, o));
}
function u(o, n, t) {
const e = o;
if (e._destroyed || typeof e.options.events?.onNotesSettled != "function") return;
const i = e._settled ?? (e._settled = /* @__PURE__ */ new Map());
i.has(n.id) || i.set(n.id, { width: t.width, height: t.height }), g(o, n), !e._settledTimer && (e._settledTimer = setTimeout(() => w(o), 0));
}
function p(o, n) {
const t = o;
if (t._destroyed || typeof document > "u") return;
const e = document.fonts;
if (!e?.check || !e?.load) return;
const i = String(n.options.fontFamily || "").split(",")[0].trim().replace(/['"]/g, "");
if (!i) return;
const s = `${Number(n.options.fontSize) || 16}px "${i}"`;
let c = !0;
try {
c = e.check(s);
} catch {
return;
}
if (c) return;
const r = t._fontWaits ?? (t._fontWaits = /* @__PURE__ */ new Map()), d = r.get(s);
if (d) {
d.add(n);
return;
}
r.set(s, /* @__PURE__ */ new Set([n])), Promise.resolve().then(() => e.load(s)).catch(() => []).then((f) => {
const h = r.get(s);
if (r.delete(s), !(t._destroyed || !h || !Array.isArray(f) || !f.length))
for (const l of h) a(o, l);
});
}
function g(o, n) {
const t = o;
if (typeof document > "u" || typeof requestAnimationFrame > "u") return;
const e = document.fonts;
if (!e?.ready?.then) return;
const i = t._recheck ?? (t._recheck = /* @__PURE__ */ new Set());
if (i.add(n), t._recheckQueued) return;
t._recheckQueued = !0;
const s = () => new Promise((r) => requestAnimationFrame(() => r(void 0)));
(async () => {
await s();
for (let r = 0; r < 5 && e.status === "loading"; r++) await Promise.resolve(e.ready).catch(() => {
});
await s();
})().then(() => {
t._recheckQueued = !1;
const r = [...i];
if (i.clear(), !t._destroyed)
for (const d of r) a(o, d);
});
}
function a(o, n) {
try {
m(o, n);
} catch (t) {
console.warn("SLATE_EVENTS_DEBUG: a note's words could not be fitted again", t);
}
}
function m(o, n) {
const t = n;
if (t._removed || !t.textElement || t.nestedSvg) return;
t.renderWrappedText(t.options.text || ""), t.centerText();
const e = t.options.height;
t.fitHeightToText(), t.options.height !== e && u(o, n, { width: t.options.width || 100, height: e || 0 }), t.options.height !== e && t.svgGroup?.fire?.("transform");
}
function w(o) {
const n = o;
if (n._settledTimer = null, n._destroyed) return;
const t = n._settled, e = [];
for (const [i, s] of t) {
const c = o.nodes.one(i);
if (!c || c._removed) continue;
const { width: r, height: d } = c.options;
r === s.width && d === s.height || e.push({ id: i, width: r, height: d, before: s });
}
if (t.clear(), !!e.length)
try {
n.options.events?.onNotesSettled?.(e);
} catch (i) {
console.warn("SLATE_EVENTS_DEBUG: onNotesSettled handler threw", i);
}
}
export {
y as noteDrawn
};
//# sourceMappingURL=noteSettle-pZy0dmDD.mjs.map
