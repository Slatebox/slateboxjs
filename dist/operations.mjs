import { Z as O, am as l, an as I, a4 as N, ao as A, ap as p, aq as _, ar as u, as as m } from "./describe-CtyjpOZt.mjs";
import { r as K, at as F, A as G, t as w, au as x, av as U, aw as $, ax as X, ay as V, az as v, S as W, aA as z, aB as B, x as H, E as j, U as J, J as Z, F as q, aC as Q, a6 as aa, a7 as sa, aa as ea, aD as ta, aE as na, ab as oa, M as ra, aF as ia, ac as da, k as Ea, ad as Sa, aG as Ta, a0 as _a, aH as la, aI as ca, aJ as Oa, G as Ia, H as Na, aK as Aa, aL as pa, aM as ua, ae as ma, aN as ha, aO as ga, aP as La, aQ as Ra, aR as fa, aS as ba, I as Pa, T as Ma, aT as Ca, X as Da, _ as ya, aU as ka, aV as Ya, aW as Ka, aX as Fa, aY as Ga, aZ as wa, Y as xa, a_ as Ua, a8 as $a, a9 as Xa, af as Va, i as va, g as Wa, j as za, h as Ba, m as Ha, a$ as ja, b0 as Ja, b1 as Za, b2 as qa, b3 as Qa, l as as, p as ss, b4 as es, ag as ts, b5 as ns, b6 as os, u as rs, ah as is, ai as ds, b7 as Es, b8 as Ss, aj as Ts, ak as _s, b9 as ls, al as cs, ba as Os, q as Is, bb as Ns, bc as As, bd as ps, a5 as us, V as ms, be as hs, bf as gs, bg as Ls } from "./describe-CtyjpOZt.mjs";
import { n as fs } from "./ShapeRegistry-a23FQktT.mjs";
const h = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], g = [
"lineColor",
"lineWidth",
"lineOpacity",
"lineType",
"lineCurveType",
"lineCurviness",
"showParentArrow",
"showChildArrow"
];
function D(r) {
const e = O(r), i = e.nodes.filter((n) => !l(n)), t = new Set(e.nodes.filter(l).map((n) => n.options.id)), T = i.slice(0, 150).map((n) => {
const a = I(n, h);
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
}), d = A(e).filter(({ association: n }) => !t.has(n.parentId) && !t.has(n.childId)).slice(0, 250).map(({ association: n }) => {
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
name: e.options.name || "",
description: e.options.description || "",
nodeCount: i.length,
nodes: T,
connections: d
};
}
const L = /^\s*-?\d+(?:\.\d+)?\s*$/, R = /^\s*\d+\s*$/, f = {
add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
arrange_nodes: { gap: "number" }
}, c = { textXAlign: m, textYAlign: u }, b = { center: "middle", centre: "middle" }, P = { add_nodes: "style", update_nodes: "changes" };
function M(r, e) {
if (typeof e != "string") return;
const i = e.trim().toLowerCase(), t = b[i] ?? i;
return c[r].includes(t) && t !== e ? t : void 0;
}
function y(r) {
if (!_(r) || !Array.isArray(r.operations)) return { plan: r, changes: [] };
const e = [], i = r.operations.map((t, T) => {
if (!_(t) || typeof t.kind != "string") return t;
const d = `Operation ${T + 1}`, n = f[t.kind], a = P[t.kind];
if (!n && !a) return t;
const s = { ...t };
if (a && _(s[a]))
for (const o of Object.keys(c)) {
const E = M(o, s[a][o]);
E !== void 0 && (e.push(`${d} ${a}.${o} ${JSON.stringify(s[a][o])} read as "${E}".`), s[a] = { ...s[a], [o]: E });
}
for (const [o, E] of Object.entries(n ?? {})) {
const S = s[o];
typeof S == "string" && (E === "integer" ? R : L).test(S) && (s[o] = Number(S), e.push(`${d} ${o} ${JSON.stringify(S)} read as ${s[o]}.`));
}
return t.kind === "add_nodes" && s.count === void 0 && Array.isArray(s.ids) && s.ids.length > 0 && s.ids.every((o) => typeof o == "string" && o.length > 0) && (s.count = s.ids.length, e.push(`${d} count read as ${s.count}, one note per id.`)), s;
});
return e.length ? { plan: { ...r, operations: i }, changes: e } : { plan: r, changes: e };
}
export {
K as ARTWORK_ALIGNS,
F as ARTWORK_ELEMENTS,
G as ARTWORK_FITS,
w as ARTWORK_LIMITS,
x as BACKGROUND_GLOWS_MAX,
U as BORDER_STYLES,
$ as CONNECTOR_KEYS,
X as CONNECTOR_STYLE_KEYS,
V as CONNECTOR_UNSET_KEYS,
v as DEFAULT_FONTS,
W as DESIGN_TOOLS_MAX_BYTES,
z as DOCUMENT_OPTION_KEYS,
B as EFFECTS,
H as ELEVATIONS,
j as ELEVATION_LAYERS,
J as EXPORT_MODES,
Z as FONT_STYLES,
q as FONT_WEIGHTS,
Q as GRADIENT_LIMITS,
aa as INK_DEFAULTS,
sa as INK_LIMITS,
ea as INK_TOOLS,
ta as LAYOUTS,
na as LIMITS,
oa as MEDIA_FRAME_ORIGINS,
ra as MEDIA_HOST_NAMES,
ia as MEDIA_LIMITS,
da as MEDIA_NOTE_SIZE,
Ea as MEDIA_PRECONNECT,
Sa as MEDIA_PROVIDERS,
Ta as NODE_INTENT_KEYS,
_a as NODE_KEYS,
la as NODE_STYLE_KEYS,
ca as NOTE_GRADIENT_TYPES,
Oa as NOTE_READ_KEYS,
Ia as NOTE_ROLES,
Na as NUMERIC_STYLES,
Aa as OPERATION_FIELDS,
pa as OperationPlanError,
ua as PAGE_NOTE_SIZE,
ma as PHOTO_LIMITS,
ha as PHOTO_NOTE_LONG_SIDE,
ga as PRESETS,
La as READ_LIMITS,
Ra as SLATE_KEYS,
fa as SLATE_OPERATION_KINDS,
ba as SLATE_OPERATION_TOOL,
Pa as TEXT_TRANSFORMS,
Ma as TYPE_LIMITS,
Ca as VIDEO_PROVIDERS,
Da as alignPositions,
ya as applyPlanToJSON,
ka as backgroundOf,
Ya as checkArtwork,
Ka as checkPart,
Fa as contractLimits,
Ga as contractLists,
wa as describeOperations,
xa as distributePositions,
Ua as groupPlanErrors,
$a as inkNote,
Xa as inkOutline,
N as isInkNote,
Va as isMediaUrl,
va as isVideoProvider,
Wa as mediaClip,
za as mediaEmbedUrl,
Ba as mediaLabel,
Ha as mediaNoteSize,
ja as naturalOperationFallback,
y as normalizePlan,
fs as notePos,
Ja as operationFieldsByKind,
Za as operationPlanRetryPrompt,
qa as operationRanges,
Qa as operationsDescription,
as as parseArtwork,
ss as parseMediaUrl,
es as parseStart,
ts as photoNoteSize,
ns as planErrorHints,
os as planErrorsOf,
p as readConnector,
rs as readFontWeight,
is as readInk,
ds as readInkValue,
Es as readMedia,
Ss as readMediaValue,
I as readNote,
Ts as readPhoto,
_s as readPhotoValue,
ls as readSlate,
cs as recognizeInk,
Os as rotatedBounds,
Is as sanitizeArtwork,
Ns as slateOperationPlanSchema,
As as storeInk,
ps as storePhoto,
D as summarizeSlate,
us as tidyInkOptions,
ms as tidyPositions,
hs as toSlateDocument,
O as toStoredSlate,
gs as treePositions,
Ls as validatePlan
};
//# sourceMappingURL=operations.mjs.map
