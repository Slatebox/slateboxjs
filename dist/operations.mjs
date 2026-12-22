import { $ as l, ao as c, ap as I, a6 as N, aq as A, ar as p, as as m, at as T, au as u, av as h } from "./describe-Cb-c7L7O.mjs";
import { r as F, aw as $, A as x, t as G, ax as U, ay as w, az as X, aA as V, aB as W, V as v, aC as z, aD as B, x as j, E as H, W as J, L as Z, F as q, aE as Q, a8 as aa, a9 as sa, ac as ta, aF as ea, aG as na, ad as oa, M as ra, aH as ia, ae as da, k as Ea, af as Sa, aI as _a, a2 as Ta, aJ as ca, aK as Oa, aL as la, I as Ia, J as Na, aM as Aa, aN as pa, aO as ma, ag as ua, aP as ha, aQ as La, aR as ga, aS as Ra, aT as ba, aU as fa, K as Ma, T as Pa, aV as Da, Z as Ca, a0 as ka, aW as ya, aX as Ya, aY as Ka, aZ as Fa, a_ as $a, a$ as xa, _ as Ga, b0 as Ua, aa as wa, ab as Xa, ah as Va, i as Wa, g as va, j as za, h as Ba, m as ja, b1 as Ha, b2 as Ja, b3 as Za, b4 as qa, b5 as Qa, l as as, p as ss, b6 as ts, ai as es, b7 as ns, b8 as os, u as rs, aj as is, ak as ds, b9 as Es, ba as Ss, al as _s, am as Ts, bb as cs, an as Os, bc as ls, q as Is, bd as Ns, be as As, bf as ps, a7 as ms, X as us, bg as hs, bh as Ls, bi as gs } from "./describe-Cb-c7L7O.mjs";
import { n as bs } from "./ShapeRegistry-a23FQktT.mjs";
const L = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], g = /* @__PURE__ */ m.filter((r) => !/^label|Dash/.test(r));
function k(r) {
const t = l(r), i = t.nodes.filter((n) => !c(n)), e = new Set(t.nodes.filter(c).map((n) => n.options.id)), _ = i.slice(0, 150).map((n) => {
const a = I(n, L);
return {
id: a.id,
text: `${a.text ?? ""}`.replace(/\s+/g, " ").trim().slice(0, 240),
shape: a.shape,
x: a.x,
y: a.y,
width: Number(a.width ?? 120),
height: Number(a.height ?? 80),
...a.rotationAngle ? { rotationAngle: a.rotationAngle } : {},
...a.locked === !0 ? { locked: !0 } : {},
...a.templateCategory ? { templateCategory: a.templateCategory } : {},
...a.hiddenControls?.length ? { hiddenControls: a.hiddenControls } : {},
...N(n.options) ? { ink: n.options.ink.tool } : {}
};
}), d = A(t).filter(({ association: n }) => !e.has(n.parentId) && !e.has(n.childId)).slice(0, 250).map(({ association: n }) => {
const a = p(n);
return {
id: a.id,
from: a.from,
to: a.to,
..."toPoint" in a ? { toPoint: a.toPoint } : {},
..."fromEnd" in a ? { fromEnd: a.fromEnd, toEnd: a.toEnd } : {},
label: a.label || "",
...Object.fromEntries(g.map((s) => [s, a[s] ?? void 0]))
};
});
return {
name: t.options.name || "",
description: t.options.description || "",
nodeCount: i.length,
nodes: _,
connections: d
};
}
const R = /^\s*-?\d+(?:\.\d+)?\s*$/, b = /^\s*\d+\s*$/, f = {
add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
arrange_nodes: { gap: "number" }
}, O = { textXAlign: h, textYAlign: u }, M = { center: "middle", centre: "middle" }, P = { add_nodes: "style", update_nodes: "changes" };
function D(r, t) {
if (typeof t != "string") return;
const i = t.trim().toLowerCase(), e = M[i] ?? i;
return O[r].includes(e) && e !== t ? e : void 0;
}
function y(r) {
if (!T(r) || !Array.isArray(r.operations)) return { plan: r, changes: [] };
const t = [], i = r.operations.map((e, _) => {
if (!T(e) || typeof e.kind != "string") return e;
const d = `Operation ${_ + 1}`, n = f[e.kind], a = P[e.kind];
if (!n && !a) return e;
const s = { ...e };
if (a && T(s[a]))
for (const o of Object.keys(O)) {
const E = D(o, s[a][o]);
E !== void 0 && (t.push(`${d} ${a}.${o} ${JSON.stringify(s[a][o])} read as "${E}".`), s[a] = { ...s[a], [o]: E });
}
for (const [o, E] of Object.entries(n ?? {})) {
const S = s[o];
typeof S == "string" && (E === "integer" ? b : R).test(S) && (s[o] = Number(S), t.push(`${d} ${o} ${JSON.stringify(S)} read as ${s[o]}.`));
}
return e.kind === "add_nodes" && s.count === void 0 && Array.isArray(s.ids) && s.ids.length > 0 && s.ids.every((o) => typeof o == "string" && o.length > 0) && (s.count = s.ids.length, t.push(`${d} count read as ${s.count}, one note per id.`)), s;
});
return t.length ? { plan: { ...r, operations: i }, changes: t } : { plan: r, changes: t };
}
export {
F as ARTWORK_ALIGNS,
$ as ARTWORK_ELEMENTS,
x as ARTWORK_FITS,
G as ARTWORK_LIMITS,
U as BACKGROUND_GLOWS_MAX,
w as BORDER_STYLES,
X as CONNECTOR_KEYS,
m as CONNECTOR_STYLE_KEYS,
V as CONNECTOR_UNSET_KEYS,
W as DEFAULT_FONTS,
v as DESIGN_TOOLS_MAX_BYTES,
z as DOCUMENT_OPTION_KEYS,
B as EFFECTS,
j as ELEVATIONS,
H as ELEVATION_LAYERS,
J as EXPORT_MODES,
Z as FONT_STYLES,
q as FONT_WEIGHTS,
Q as GRADIENT_LIMITS,
aa as INK_DEFAULTS,
sa as INK_LIMITS,
ta as INK_TOOLS,
ea as LAYOUTS,
na as LIMITS,
oa as MEDIA_FRAME_ORIGINS,
ra as MEDIA_HOST_NAMES,
ia as MEDIA_LIMITS,
da as MEDIA_NOTE_SIZE,
Ea as MEDIA_PRECONNECT,
Sa as MEDIA_PROVIDERS,
_a as NODE_INTENT_KEYS,
Ta as NODE_KEYS,
ca as NODE_STYLE_KEYS,
Oa as NOTE_GRADIENT_TYPES,
la as NOTE_READ_KEYS,
Ia as NOTE_ROLES,
Na as NUMERIC_STYLES,
Aa as OPERATION_FIELDS,
pa as OperationPlanError,
ma as PAGE_NOTE_SIZE,
ua as PHOTO_LIMITS,
ha as PHOTO_NOTE_LONG_SIDE,
La as PRESETS,
ga as READ_LIMITS,
Ra as SLATE_KEYS,
ba as SLATE_OPERATION_KINDS,
fa as SLATE_OPERATION_TOOL,
Ma as TEXT_TRANSFORMS,
Pa as TYPE_LIMITS,
Da as VIDEO_PROVIDERS,
Ca as alignPositions,
ka as applyPlanToJSON,
ya as backgroundOf,
Ya as checkArtwork,
Ka as checkPart,
Fa as contractLimits,
$a as contractLists,
xa as describeOperations,
Ga as distributePositions,
Ua as groupPlanErrors,
wa as inkNote,
Xa as inkOutline,
N as isInkNote,
Va as isMediaUrl,
Wa as isVideoProvider,
va as mediaClip,
za as mediaEmbedUrl,
Ba as mediaLabel,
ja as mediaNoteSize,
Ha as naturalOperationFallback,
y as normalizePlan,
bs as notePos,
Ja as operationFieldsByKind,
Za as operationPlanRetryPrompt,
qa as operationRanges,
Qa as operationsDescription,
as as parseArtwork,
ss as parseMediaUrl,
ts as parseStart,
es as photoNoteSize,
ns as planErrorHints,
os as planErrorsOf,
p as readConnector,
rs as readFontWeight,
is as readInk,
ds as readInkValue,
Es as readMedia,
Ss as readMediaValue,
I as readNote,
_s as readPhoto,
Ts as readPhotoValue,
cs as readSlate,
Os as recognizeInk,
ls as rotatedBounds,
Is as sanitizeArtwork,
Ns as slateOperationPlanSchema,
As as storeInk,
ps as storePhoto,
k as summarizeSlate,
ms as tidyInkOptions,
us as tidyPositions,
hs as toSlateDocument,
l as toStoredSlate,
Ls as treePositions,
gs as validatePlan
};
//# sourceMappingURL=operations.mjs.map
