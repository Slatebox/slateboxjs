import { Z as O, am as _, an as I, a4 as N, ao as A, ap as p, aq as T, ar as u, as as m } from "./describe-CkMdNHCS.mjs";
import { r as K, at as F, A as G, t as w, au as x, av as $, aw as U, ax as X, ay as V, S as v, az as W, aA as z, x as B, E as H, U as j, J, F as Z, aB as q, a6 as Q, a7 as aa, aa as sa, aC as ea, aD as ta, ab as na, M as oa, aE as ra, ac as ia, k as da, ad as Ea, aF as Sa, a0 as la, aG as Ta, aH as _a, aI as ca, G as Oa, H as Ia, aJ as Na, aK as Aa, aL as pa, ae as ua, aM as ma, aN as ha, aO as La, aP as ga, aQ as Ra, aR as fa, I as ba, T as Pa, aS as Ma, X as Ca, _ as Da, aT as ya, aU as ka, aV as Ya, aW as Ka, aX as Fa, aY as Ga, Y as wa, aZ as xa, a8 as $a, a9 as Ua, af as Xa, i as Va, g as va, j as Wa, h as za, m as Ba, a_ as Ha, a$ as ja, b0 as Ja, b1 as Za, b2 as qa, l as Qa, p as as, b3 as ss, ag as es, b4 as ts, b5 as ns, u as os, ah as rs, ai as is, b6 as ds, b7 as Es, aj as Ss, ak as ls, b8 as Ts, al as _s, b9 as cs, q as Os, ba as Is, bb as Ns, bc as As, a5 as ps, V as us, bd as ms, be as hs, bf as Ls } from "./describe-CkMdNHCS.mjs";
import { n as Rs } from "./ShapeRegistry-a23FQktT.mjs";
const h = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], L = [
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
  const e = O(r), i = e.nodes.filter((n) => !_(n)), t = new Set(e.nodes.filter(_).map((n) => n.options.id)), l = i.slice(0, 150).map((n) => {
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
      ...Object.fromEntries(L.map((s) => [s, a[s] ?? void 0]))
    };
  });
  return {
    name: e.options.name || "",
    description: e.options.description || "",
    nodeCount: i.length,
    nodes: l,
    connections: d
  };
}
const g = /^\s*-?\d+(?:\.\d+)?\s*$/, R = /^\s*\d+\s*$/, f = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
}, c = { textXAlign: m, textYAlign: u }, b = { center: "middle", centre: "middle" }, P = { add_nodes: "style", update_nodes: "changes" };
function M(r, e) {
  if (typeof e != "string") return;
  const i = e.trim().toLowerCase(), t = b[i] ?? i;
  return c[r].includes(t) && t !== e ? t : void 0;
}
function y(r) {
  if (!T(r) || !Array.isArray(r.operations)) return { plan: r, changes: [] };
  const e = [], i = r.operations.map((t, l) => {
    if (!T(t) || typeof t.kind != "string") return t;
    const d = `Operation ${l + 1}`, n = f[t.kind], a = P[t.kind];
    if (!n && !a) return t;
    const s = { ...t };
    if (a && T(s[a]))
      for (const o of Object.keys(c)) {
        const E = M(o, s[a][o]);
        E !== void 0 && (e.push(`${d} ${a}.${o} ${JSON.stringify(s[a][o])} read as "${E}".`), s[a] = { ...s[a], [o]: E });
      }
    for (const [o, E] of Object.entries(n ?? {})) {
      const S = s[o];
      typeof S == "string" && (E === "integer" ? R : g).test(S) && (s[o] = Number(S), e.push(`${d} ${o} ${JSON.stringify(S)} read as ${s[o]}.`));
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
  $ as BORDER_STYLES,
  U as CONNECTOR_KEYS,
  X as CONNECTOR_STYLE_KEYS,
  V as DEFAULT_FONTS,
  v as DESIGN_TOOLS_MAX_BYTES,
  W as DOCUMENT_OPTION_KEYS,
  z as EFFECTS,
  B as ELEVATIONS,
  H as ELEVATION_LAYERS,
  j as EXPORT_MODES,
  J as FONT_STYLES,
  Z as FONT_WEIGHTS,
  q as GRADIENT_LIMITS,
  Q as INK_DEFAULTS,
  aa as INK_LIMITS,
  sa as INK_TOOLS,
  ea as LAYOUTS,
  ta as LIMITS,
  na as MEDIA_FRAME_ORIGINS,
  oa as MEDIA_HOST_NAMES,
  ra as MEDIA_LIMITS,
  ia as MEDIA_NOTE_SIZE,
  da as MEDIA_PRECONNECT,
  Ea as MEDIA_PROVIDERS,
  Sa as NODE_INTENT_KEYS,
  la as NODE_KEYS,
  Ta as NODE_STYLE_KEYS,
  _a as NOTE_GRADIENT_TYPES,
  ca as NOTE_READ_KEYS,
  Oa as NOTE_ROLES,
  Ia as NUMERIC_STYLES,
  Na as OPERATION_FIELDS,
  Aa as OperationPlanError,
  pa as PAGE_NOTE_SIZE,
  ua as PHOTO_LIMITS,
  ma as PHOTO_NOTE_LONG_SIDE,
  ha as PRESETS,
  La as READ_LIMITS,
  ga as SLATE_KEYS,
  Ra as SLATE_OPERATION_KINDS,
  fa as SLATE_OPERATION_TOOL,
  ba as TEXT_TRANSFORMS,
  Pa as TYPE_LIMITS,
  Ma as VIDEO_PROVIDERS,
  Ca as alignPositions,
  Da as applyPlanToJSON,
  ya as backgroundOf,
  ka as checkArtwork,
  Ya as checkPart,
  Ka as contractLimits,
  Fa as contractLists,
  Ga as describeOperations,
  wa as distributePositions,
  xa as groupPlanErrors,
  $a as inkNote,
  Ua as inkOutline,
  N as isInkNote,
  Xa as isMediaUrl,
  Va as isVideoProvider,
  va as mediaClip,
  Wa as mediaEmbedUrl,
  za as mediaLabel,
  Ba as mediaNoteSize,
  Ha as naturalOperationFallback,
  y as normalizePlan,
  Rs as notePos,
  ja as operationFieldsByKind,
  Ja as operationPlanRetryPrompt,
  Za as operationRanges,
  qa as operationsDescription,
  Qa as parseArtwork,
  as as parseMediaUrl,
  ss as parseStart,
  es as photoNoteSize,
  ts as planErrorHints,
  ns as planErrorsOf,
  p as readConnector,
  os as readFontWeight,
  rs as readInk,
  is as readInkValue,
  ds as readMedia,
  Es as readMediaValue,
  I as readNote,
  Ss as readPhoto,
  ls as readPhotoValue,
  Ts as readSlate,
  _s as recognizeInk,
  cs as rotatedBounds,
  Os as sanitizeArtwork,
  Is as slateOperationPlanSchema,
  Ns as storeInk,
  As as storePhoto,
  D as summarizeSlate,
  ps as tidyInkOptions,
  us as tidyPositions,
  ms as toSlateDocument,
  O as toStoredSlate,
  hs as treePositions,
  Ls as validatePlan
};
//# sourceMappingURL=operations.mjs.map
