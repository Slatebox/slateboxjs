import { Z as l, am as c, an as I, a4 as N, ao as A, ap as p, aq as m, ar as T, as as u, at as h } from "./describe-BzLeQ78Y.mjs";
import { r as F, au as G, A as x, t as U, av as $, aw as w, ax as X, ay as V, az as W, S as v, aA as z, aB as B, x as H, E as j, U as J, J as Z, F as q, aC as Q, a6 as aa, a7 as sa, aa as ta, aD as ea, aE as na, ab as oa, M as ra, aF as ia, ac as da, k as Ea, ad as Sa, aG as _a, a0 as Ta, aH as ca, aI as Oa, aJ as la, G as Ia, H as Na, aK as Aa, aL as pa, aM as ma, ae as ua, aN as ha, aO as ga, aP as La, aQ as Ra, aR as fa, aS as ba, I as Ma, T as Pa, aT as Da, X as Ca, _ as ka, aU as ya, aV as Ya, aW as Ka, aX as Fa, aY as Ga, aZ as xa, Y as Ua, a_ as $a, a8 as wa, a9 as Xa, af as Va, i as Wa, g as va, j as za, h as Ba, m as Ha, a$ as ja, b0 as Ja, b1 as Za, b2 as qa, b3 as Qa, l as as, p as ss, b4 as ts, ag as es, b5 as ns, b6 as os, u as rs, ah as is, ai as ds, b7 as Es, b8 as Ss, aj as _s, ak as Ts, b9 as cs, al as Os, ba as ls, q as Is, bb as Ns, bc as As, bd as ps, a5 as ms, V as us, be as hs, bf as gs, bg as Ls } from "./describe-BzLeQ78Y.mjs";
import { n as fs } from "./ShapeRegistry-a23FQktT.mjs";
const g = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], L = /* @__PURE__ */ m.filter((r) => !/^label|Dash/.test(r));
function k(r) {
const t = l(r), i = t.nodes.filter((n) => !c(n)), e = new Set(t.nodes.filter(c).map((n) => n.options.id)), _ = i.slice(0, 150).map((n) => {
const a = I(n, g);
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
...Object.fromEntries(L.map((s) => [s, a[s] ?? void 0]))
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
const R = /^\s*-?\d+(?:\.\d+)?\s*$/, f = /^\s*\d+\s*$/, b = {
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
const d = `Operation ${_ + 1}`, n = b[e.kind], a = P[e.kind];
if (!n && !a) return e;
const s = { ...e };
if (a && T(s[a]))
for (const o of Object.keys(O)) {
const E = D(o, s[a][o]);
E !== void 0 && (t.push(`${d} ${a}.${o} ${JSON.stringify(s[a][o])} read as "${E}".`), s[a] = { ...s[a], [o]: E });
}
for (const [o, E] of Object.entries(n ?? {})) {
const S = s[o];
typeof S == "string" && (E === "integer" ? f : R).test(S) && (s[o] = Number(S), t.push(`${d} ${o} ${JSON.stringify(S)} read as ${s[o]}.`));
}
return e.kind === "add_nodes" && s.count === void 0 && Array.isArray(s.ids) && s.ids.length > 0 && s.ids.every((o) => typeof o == "string" && o.length > 0) && (s.count = s.ids.length, t.push(`${d} count read as ${s.count}, one note per id.`)), s;
});
return t.length ? { plan: { ...r, operations: i }, changes: t } : { plan: r, changes: t };
}
export {
F as ARTWORK_ALIGNS,
G as ARTWORK_ELEMENTS,
x as ARTWORK_FITS,
U as ARTWORK_LIMITS,
$ as BACKGROUND_GLOWS_MAX,
w as BORDER_STYLES,
X as CONNECTOR_KEYS,
m as CONNECTOR_STYLE_KEYS,
V as CONNECTOR_UNSET_KEYS,
W as DEFAULT_FONTS,
v as DESIGN_TOOLS_MAX_BYTES,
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
ga as PRESETS,
La as READ_LIMITS,
Ra as SLATE_KEYS,
fa as SLATE_OPERATION_KINDS,
ba as SLATE_OPERATION_TOOL,
Ma as TEXT_TRANSFORMS,
Pa as TYPE_LIMITS,
Da as VIDEO_PROVIDERS,
Ca as alignPositions,
ka as applyPlanToJSON,
ya as backgroundOf,
Ya as checkArtwork,
Ka as checkPart,
Fa as contractLimits,
Ga as contractLists,
xa as describeOperations,
Ua as distributePositions,
$a as groupPlanErrors,
wa as inkNote,
Xa as inkOutline,
N as isInkNote,
Va as isMediaUrl,
Wa as isVideoProvider,
va as mediaClip,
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
gs as treePositions,
Ls as validatePlan
};
//# sourceMappingURL=operations.mjs.map
