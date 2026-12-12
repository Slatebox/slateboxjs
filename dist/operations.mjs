import { Z as O, am as _, an as I, a4 as N, ao as A, ap as p, aq as T, ar as u, as as m } from "./describe-9x8b0sRa.mjs";
import { r as F, at as G, A as w, t as $, au as x, av as U, aw as X, ax as V, ay as v, S as W, az as z, aA as B, x as H, E as j, U as J, J as Z, F as q, aB as Q, a6 as aa, a7 as sa, aa as ea, aC as ta, aD as na, ab as oa, M as ra, aE as ia, ac as da, k as Ea, ad as Sa, aF as la, a0 as Ta, aG as _a, aH as ca, aI as Oa, G as Ia, H as Na, aJ as Aa, aK as pa, aL as ua, ae as ma, aM as ha, aN as La, aO as ga, aP as Ra, aQ as fa, aR as ba, I as Ma, T as Pa, aS as Ca, X as Da, _ as ya, aT as ka, aU as Ya, aV as Ka, aW as Fa, aX as Ga, aY as wa, Y as $a, aZ as xa, a8 as Ua, a9 as Xa, af as Va, i as va, g as Wa, j as za, h as Ba, m as Ha, a_ as ja, a$ as Ja, b0 as Za, b1 as qa, b2 as Qa, l as as, p as ss, b3 as es, ag as ts, b4 as ns, b5 as os, u as rs, ah as is, ai as ds, b6 as Es, b7 as Ss, aj as ls, ak as Ts, b8 as _s, al as cs, b9 as Os, q as Is, ba as Ns, bb as As, bc as ps, a5 as us, V as ms, bd as hs, be as Ls, bf as gs } from "./describe-9x8b0sRa.mjs";
import "./ShapeRegistry-COccCkU9.mjs";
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
function y(r) {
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
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in a ? { fromEnd: a.fromEnd, toEnd: a.toEnd } : {},
      label: a.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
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
}, c = { textXAlign: m, textYAlign: u }, b = { center: "middle", centre: "middle" }, M = { add_nodes: "style", update_nodes: "changes" };
function P(r, e) {
  if (typeof e != "string") return;
  const i = e.trim().toLowerCase(), t = b[i] ?? i;
  return c[r].includes(t) && t !== e ? t : void 0;
}
function k(r) {
  if (!T(r) || !Array.isArray(r.operations)) return { plan: r, changes: [] };
  const e = [], i = r.operations.map((t, l) => {
    if (!T(t) || typeof t.kind != "string") return t;
    const d = `Operation ${l + 1}`, n = f[t.kind], a = M[t.kind];
    if (!n && !a) return t;
    const s = { ...t };
    if (a && T(s[a]))
      for (const o of Object.keys(c)) {
        const E = P(o, s[a][o]);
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
  F as ARTWORK_ALIGNS,
  G as ARTWORK_ELEMENTS,
  w as ARTWORK_FITS,
  $ as ARTWORK_LIMITS,
  x as BACKGROUND_GLOWS_MAX,
  U as BORDER_STYLES,
  X as CONNECTOR_KEYS,
  V as CONNECTOR_STYLE_KEYS,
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
  la as NODE_INTENT_KEYS,
  Ta as NODE_KEYS,
  _a as NODE_STYLE_KEYS,
  ca as NOTE_GRADIENT_TYPES,
  Oa as NOTE_READ_KEYS,
  Ia as NOTE_ROLES,
  Na as NUMERIC_STYLES,
  Aa as OPERATION_FIELDS,
  pa as OperationPlanError,
  ua as PAGE_NOTE_SIZE,
  ma as PHOTO_LIMITS,
  ha as PHOTO_NOTE_LONG_SIDE,
  La as PRESETS,
  ga as READ_LIMITS,
  Ra as SLATE_KEYS,
  fa as SLATE_OPERATION_KINDS,
  ba as SLATE_OPERATION_TOOL,
  Ma as TEXT_TRANSFORMS,
  Pa as TYPE_LIMITS,
  Ca as VIDEO_PROVIDERS,
  Da as alignPositions,
  ya as applyPlanToJSON,
  ka as backgroundOf,
  Ya as checkArtwork,
  Ka as checkPart,
  Fa as contractLimits,
  Ga as contractLists,
  wa as describeOperations,
  $a as distributePositions,
  xa as groupPlanErrors,
  Ua as inkNote,
  Xa as inkOutline,
  N as isInkNote,
  Va as isMediaUrl,
  va as isVideoProvider,
  Wa as mediaClip,
  za as mediaEmbedUrl,
  Ba as mediaLabel,
  Ha as mediaNoteSize,
  ja as naturalOperationFallback,
  k as normalizePlan,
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
  ls as readPhoto,
  Ts as readPhotoValue,
  _s as readSlate,
  cs as recognizeInk,
  Os as rotatedBounds,
  Is as sanitizeArtwork,
  Ns as slateOperationPlanSchema,
  As as storeInk,
  ps as storePhoto,
  y as summarizeSlate,
  us as tidyInkOptions,
  ms as tidyPositions,
  hs as toSlateDocument,
  O as toStoredSlate,
  Ls as treePositions,
  gs as validatePlan
};
//# sourceMappingURL=operations.mjs.map
