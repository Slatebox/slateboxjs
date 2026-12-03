import { g as Jn, p as Zn } from "./ShapeRegistry-BvIK7gSF.mjs";
import { prepareShape as be, SHAPE_LIMITS as Zt, storeCustomShape as Qn } from "./shapes.mjs";
import { N as to } from "./NoteDefaults-BjVBa8YH.mjs";
const pt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", eo = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${pt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${pt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${pt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${pt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${pt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  impactSlide: {
    id: "sb-impact-slide",
    types: ["text", "vect"],
    display: "Impact slide",
    description: "Fast slide with a firm landing",
    css: ".sb-animation-impactSlide{animation:sb-impact-slide .6s cubic-bezier(.18,.89,.32,1.28) both}@keyframes sb-impact-slide{0%{opacity:0;transform:translateX(-200%) scale(2) skew(-25deg)}45%{opacity:1;transform:translateX(8%) scale(1.15) skew(8deg)}100%{opacity:1;transform:translateX(0) scale(1) skew(0)}}"
  },
  powerSmash: {
    id: "sb-power-smash",
    types: ["text", "vect"],
    display: "Power smash",
    description: "Dramatic drop with a spring finish",
    css: ".sb-animation-powerSmash{animation:sb-power-smash .6s cubic-bezier(.68,-.6,.32,1.6) both}@keyframes sb-power-smash{0%{opacity:0;transform:translateY(-150%) scale(.2)}25%{opacity:1;transform:translateY(0) scale(1.5)}55%{transform:scale(.8) rotate(-3deg)}100%{opacity:1;transform:scale(1) rotate(0)}}"
  },
  torqueWarp: {
    id: "sb-torque-warp",
    types: ["text", "vect"],
    display: "Torque warp",
    description: "Elastic horizontal twist",
    css: ".sb-animation-torqueWarp{animation:sb-torque-warp .6s cubic-bezier(.7,-.3,.1,1.3) both}@keyframes sb-torque-warp{0%{opacity:0;transform:translateX(-100%) scaleX(.1) skew(45deg)}45%{opacity:1;transform:translateX(10%) scaleX(1.3) skew(-12deg)}100%{opacity:1;transform:translateX(0) scaleX(1) skew(0)}}"
  },
  unroll: {
    id: "sb-unroll",
    types: ["text", "vect"],
    display: "Unroll",
    description: "Unfurls from the top",
    css: ".sb-animation-unroll{transform-origin:top;animation:sb-unroll .6s cubic-bezier(.33,1,.68,1) both}@keyframes sb-unroll{0%{opacity:0;transform:rotateX(-180deg) scaleY(.1)}60%{opacity:.8;transform:rotateX(-35deg) scaleY(.8)}100%{opacity:1;transform:rotateX(0) scaleY(1)}}"
  },
  smoke: {
    id: "sb-smoke",
    types: ["text", "vect"],
    display: "Smoke",
    description: "Soft blurred emergence",
    css: `.sb-animation-smoke{animation:sb-smoke ${pt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${pt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
  },
  flux: {
    id: "sb-flux",
    types: ["text", "vect"],
    display: "Flux",
    description: "Spinning elastic entrance",
    css: ".sb-animation-flux{animation:sb-flux .6s cubic-bezier(.68,-.6,.32,1.6) both}@keyframes sb-flux{0%{opacity:0;transform:scale(.1) rotate(180deg)}55%{opacity:.7;transform:scale(1.3) rotate(-25deg)}100%{opacity:1;transform:scale(1) rotate(0)}}"
  },
  springy: {
    id: "sb-springy",
    types: ["text", "vect"],
    display: "Springy",
    description: "Bouncy diagonal entrance",
    css: ".sb-animation-springy{animation:sb-springy .7s cubic-bezier(.37,0,.63,1) both}@keyframes sb-springy{0%{opacity:0;transform:scale(1.8) translate(80px,-80px)}35%{opacity:.5;transform:scale(.8) translate(-20px,20px)}70%{opacity:.8;transform:scale(1.1) translate(6px,-6px)}100%{opacity:1;transform:scale(1) translate(0,0)}}"
  },
  breathe: {
    id: "sb-breathe-slow",
    types: ["vect"],
    display: "Breathe",
    description: "Subtle continuous breathing",
    isInfinite: !0,
    css: ".sb-animation-breathe{animation:sb-breathe 4s ease-in-out infinite}@keyframes sb-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}"
  },
  pulse: {
    id: "sb-pulse",
    types: ["vect"],
    display: "Pulse",
    description: "Strong continuous pulse",
    isInfinite: !0,
    css: ".sb-animation-pulse{animation:sb-pulse .7s ease-in-out infinite}@keyframes sb-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}"
  },
  rotate: {
    id: "sb-rotate",
    types: ["vect"],
    display: "Rotate",
    description: "Smooth continuous rotation",
    isInfinite: !0,
    css: ".sb-animation-rotate{animation:sb-rotate 8s linear infinite}@keyframes sb-rotate{to{transform:rotate(360deg)}}"
  }
};
function no() {
  return { ...eo };
}
function M(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
const Ee = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, oo = /^https?:\/\/[^\s]+$/i, en = 2e3, so = /^[A-Za-z0-9_-]{1,64}$/;
function Ft(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase();
  return t.find((o) => o.toLowerCase() === n);
}
function R(t, e, n) {
  switch (t.type) {
    case "string":
      return e === null && t.nullable ? null : typeof e != "string" ? `${n} must be a string.` : e.length > t.maxLength ? `${n} must be at most ${t.maxLength} characters.` : t.minLength && e.trim().length < t.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof e != "number" || !Number.isFinite(e) || e < t.min || e > t.max ? `${n} must be a number from ${t.min} to ${t.max}.` : null;
    case "boolean":
      return typeof e == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return e === null && t.nullable || (t.caseless ? Ft(t.values, e) : t.values.find((s) => s === e)) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")}.`;
    case "shape": {
      if (e && typeof e == "object" && !Array.isArray(e)) {
        const o = be(e);
        return o.ok ? null : `${n} is not a usable custom shape: ${o.message}`;
      }
      return Ft(t.values, e) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(e) && e.every((o) => typeof o == "string" && t.values.includes(o)) && new Set(e).size === e.length ? null : `${n} must be a list of different values from: ${t.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof e == "string" && Ee.test(e.trim()) ? null : `${n} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return M(e) && Object.keys(e).every((o) => o === "x" || o === "y") && [e.x, e.y].every((o) => typeof o == "number" && Number.isFinite(o) && Math.abs(o) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return M(e) ? null : `${n} must be an object.`;
    case "lineStyles": {
      const o = `${n} must be a list of at most ${t.max} paragraph styles, each null or {fontSize (1 to 500), color, weight ("normal" or "bold")}.`;
      if (!Array.isArray(e) || e.length > t.max) return o;
      for (const s of e)
        if (s !== null && (!M(s) || !Object.keys(s).every((r) => r === "fontSize" || r === "color" || r === "weight") || s.fontSize !== void 0 && (typeof s.fontSize != "number" || !Number.isFinite(s.fontSize) || s.fontSize < 1 || s.fontSize > 500) || s.color !== void 0 && (typeof s.color != "string" || !Ee.test(s.color.trim())) || s.weight !== void 0 && s.weight !== "normal" && s.weight !== "bold"))
          return o;
      return null;
    }
    case "url":
      return e === null && t.nullable || typeof e == "string" && e.length <= en && oo.test(e.trim()) ? null : `${n} must be an http or https address${t.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return e === null && t.nullable || typeof e == "string" && so.test(e) ? null : `${n} must be 1 to 64 letters, digits, _ or -${t.nullable ? ", or null" : ""}.`;
    case "custom":
      return t.check(e, n);
  }
}
function B(t) {
  switch (t.type) {
    case "string":
      return { type: t.nullable ? ["string", "null"] : "string", maxLength: t.maxLength, ...t.minLength ? { minLength: t.minLength } : {} };
    case "number":
      return { type: "number", minimum: t.min, maximum: t.max };
    case "boolean":
      return { type: "boolean" };
    case "enum":
      return t.nullable ? { type: ["string", "null"], enum: [...t.values, null] } : { type: "string", enum: [...t.values] };
    case "shape":
      return { oneOf: [{ type: "string", enum: [...t.values] }, ro()] };
    case "list":
      return { type: "array", items: { type: "string", enum: [...t.values] } };
    case "color":
      return { type: "string", maxLength: 64, description: "A CSS colour, such as #336699." };
    case "point":
      return {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y"],
        properties: { x: { type: "number" }, y: { type: "number" } }
      };
    case "object":
      return { type: "object" };
    case "lineStyles":
      return {
        type: "array",
        maxItems: t.max,
        items: {
          type: ["object", "null"],
          additionalProperties: !1,
          properties: {
            fontSize: { type: "number", minimum: 1, maximum: 500 },
            color: { type: "string", maxLength: 64 },
            weight: { type: "string", enum: ["normal", "bold"] }
          }
        }
      };
    case "url":
      return {
        type: t.nullable ? ["string", "null"] : "string",
        maxLength: en,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: t.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
    case "custom":
      return t.schema;
  }
}
function ro() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: Zt.maxName },
      d: { type: "string", minLength: 1, maxLength: Zt.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: Zt.maxName } }
      }
    }
  };
}
function io(t) {
  return Array.isArray(t.oneOf) && t.oneOf[0]?.type === "string" && t.oneOf[0]?.enum ? { ...t.oneOf[0], ...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "oneOf")) } : t;
}
const Gt = [100, 200, 300, 400, 500, 600, 700, 800, 900], lt = Object.freeze({
  /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
  lineHeightMin: 0.8,
  lineHeightMax: 3
}), ei = ["canvas", "portable", "designTools"], ni = 3 * 1024 * 1024, nn = ["linear", "radial"], ie = Object.freeze({ minStops: 2, maxStops: 8 }), ao = ["e0", "e1", "e2", "e3", "e4"], oi = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }]
}), ae = 4, co = ["normal", "italic"], Te = ["none", "uppercase", "lowercase", "capitalize"], lo = ["proportional", "tabular"], ce = ["meet", "slice", "none"], de = [
  "xMinYMin",
  "xMidYMin",
  "xMaxYMin",
  "xMinYMid",
  "xMidYMid",
  "xMaxYMid",
  "xMinYMax",
  "xMidYMax",
  "xMaxYMax"
], W = Object.freeze({
  /** Characters of markup one artwork note may hold, after sanitizing. */
  maxChars: 12e4,
  maxElements: 1500,
  /** Filter elements (filter and fe*) one artwork may hold. */
  maxFilterElements: 32,
  maxTokens: 16,
  /** A token name: data-sb-token-fill="sky" etc. */
  tokenName: /^[a-z][a-z0-9-]{0,23}$/
}), on = Object.freeze([
  "svg",
  "g",
  "defs",
  "title",
  "desc",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath",
  "mask",
  "pattern",
  "filter",
  "feGaussianBlur",
  "feDropShadow",
  "feOffset",
  "feFlood",
  "feComposite",
  "feMerge",
  "feMergeNode",
  "feBlend",
  "feColorMatrix",
  "feTurbulence"
]), Me = [
  "title",
  "subtitle",
  "kicker",
  "body",
  "stat",
  "label",
  "callout",
  "badge",
  "icon",
  "art",
  "hero",
  "chart-mark",
  "legend",
  "divider",
  "source",
  "footer",
  "card",
  "frame",
  "background"
], ho = "#0b1220", xt = Object.freeze({ minRadius: 1, maxRadius: 60 }), uo = ["type", "angle", "center", "radius", "stops"], po = ["offset", "color", "opacity"], fo = ["color", "radius", "opacity"], mo = (t) => typeof t == "number" && Number.isFinite(t), gt = (t, e, n) => mo(t) && t >= e && t <= n;
function go(t, e) {
  if (!M(t)) return `${e} must be an object {offset, color, opacity?}.`;
  const n = Object.keys(t).find((s) => !po.includes(s));
  if (n) return `${e} has an unknown field: ${n}.`;
  if (!gt(t.offset, 0, 1)) return `${e}.offset must be a number from 0 to 1.`;
  const o = R({ type: "color" }, t.color, `${e}.color`);
  return o || (t.opacity !== void 0 && !gt(t.opacity, 0, 1) ? `${e}.opacity must be a number from 0 to 1.` : null);
}
function sn(t, e) {
  const { minStops: n, maxStops: o } = ie;
  if (!Array.isArray(t) || t.length < n || t.length > o)
    return `${e} must list ${n} to ${o} stops {offset, color, opacity?}.`;
  for (let s = 0; s < t.length; s++) {
    const r = go(t[s], `${e}[${s}]`);
    if (r) return r;
    if (s > 0 && t[s].offset < t[s - 1].offset) return `${e} must be in ascending offset order (${e}[${s}] comes before the stop above it).`;
  }
  return null;
}
function yo(t, e) {
  if (t === null) return null;
  if (!M(t)) return `${e} must be a gradient {type, stops, angle?, center?, radius?}, or null to remove it.`;
  const n = Object.keys(t).find((r) => !uo.includes(r));
  if (n) return `${e} has an unknown field: ${n}.`;
  const o = R({ type: "enum", values: nn }, t.type, `${e}.type`);
  if (o) return o;
  const s = sn(t.stops, `${e}.stops`);
  if (s) return s;
  if (t.type === "linear") {
    if (t.center !== void 0 || t.radius !== void 0) return `${e}: center and radius are for a radial gradient only.`;
    if (t.angle !== void 0 && !(Number.isInteger(t.angle) && t.angle >= 0 && t.angle <= 359))
      return `${e}.angle must be a whole number of degrees from 0 to 359.`;
  } else {
    if (t.angle !== void 0) return `${e}: angle is for a linear gradient only.`;
    if (t.center !== void 0) {
      const r = t.center;
      if (!M(r) || Object.keys(r).some((i) => i !== "x" && i !== "y") || !gt(r.x, 0, 1) || !gt(r.y, 0, 1))
        return `${e}.center must be {x, y}, each a number from 0 to 1.`;
    }
    if (t.radius !== void 0 && !gt(t.radius, 0.05, 1.5)) return `${e}.radius must be a number from 0.05 to 1.5.`;
  }
  return null;
}
function bo(t, e) {
  if (t === null) return null;
  if (!M(t)) return `${e} must be a glow {color, radius, opacity}, or null to remove it.`;
  const n = Object.keys(t).find((s) => !fo.includes(s));
  if (n) return `${e} has an unknown field: ${n}.`;
  const o = R({ type: "color" }, t.color, `${e}.color`);
  return o || (gt(t.radius, xt.minRadius, xt.maxRadius) ? gt(t.opacity, 0, 1) ? null : `${e}.opacity must be a number from 0 to 1.` : `${e}.radius must be a number from ${xt.minRadius} to ${xt.maxRadius}.`);
}
function rn() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["offset", "color"],
    properties: {
      offset: { type: "number", minimum: 0, maximum: 1, description: "Where the stop sits, 0 to 1; stops in ascending order." },
      color: B({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
function wo() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["type", "stops"],
    description: "A gradient fill that wins over backgroundColor (which stays the plain fallback color), or null to remove it. Linear: angle in whole degrees clockwise from left to right (90 runs top to bottom). Radial: center {x, y} and radius as shares of the note's box.",
    properties: {
      type: { type: "string", enum: [...nn] },
      angle: { type: "integer", minimum: 0, maximum: 359 },
      center: {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y"],
        properties: { x: { type: "number", minimum: 0, maximum: 1 }, y: { type: "number", minimum: 0, maximum: 1 } }
      },
      radius: { type: "number", minimum: 0.05, maximum: 1.5 },
      stops: { type: "array", minItems: ie.minStops, maxItems: ie.maxStops, items: rn() }
    }
  };
}
function xo() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["color", "radius", "opacity"],
    description: "A soft colored glow around the note's shape, or null to remove it.",
    properties: {
      color: B({ type: "color" }),
      radius: { type: "number", minimum: xt.minRadius, maximum: xt.maxRadius },
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
const ko = (t) => ({
  type: t.type,
  ...t.type === "linear" && t.angle !== void 0 ? { angle: t.angle } : {},
  ...t.type === "radial" && t.center ? { center: { x: t.center.x, y: t.center.y } } : {},
  ...t.type === "radial" && t.radius !== void 0 ? { radius: t.radius } : {},
  stops: t.stops.map((e) => ({ offset: e.offset, color: e.color.trim(), ...e.opacity !== void 0 ? { opacity: e.opacity } : {} }))
}), Ct = (t, e = (n) => n) => ({
  store: (n, o) => {
    o === null ? delete n[t] : n[t] = e(o);
  },
  read: (n) => n[t] ?? null
}), $o = {
  fillGradient: {
    spec: () => ({ type: "custom", check: yo, schema: wo() }),
    description: "A linear or radial gradient fill with 2 to 8 stops, or null to remove it. It wins over backgroundColor, which stays the plain fallback color (text contrast and flat exports use it).",
    ...Ct("fillGradient", ko)
  },
  elevation: {
    spec: () => ({ type: "enum", values: ao, nullable: !0 }),
    description: "A soft two-layer shadow under the note's shape, e0 (flat) to e4 (highest), or null for none.",
    ...Ct("elevation")
  },
  shadowColor: {
    spec: () => ({ type: "custom", check: (t, e) => t === null ? null : R({ type: "color" }, t, e), schema: { ...B({ type: "color" }), type: ["string", "null"] } }),
    description: `The color of the elevation shadow (default ${ho}), or null for the default.`,
    ...Ct("shadowColor", (t) => t.trim())
  },
  glow: {
    spec: () => ({ type: "custom", check: bo, schema: xo() }),
    description: "A soft colored glow around the note's shape {color, radius 1 to 60, opacity 0 to 1}, or null to remove it.",
    ...Ct("glow", (t) => ({ color: t.color.trim(), radius: t.radius, opacity: t.opacity }))
  }
}, bt = (t) => ({
  store: (e, n) => {
    e[t] = n;
  }
});
function So(t) {
  if (typeof t == "number" && Gt.includes(t)) return t;
  if (typeof t == "string") {
    const e = t.trim().toLowerCase();
    if (e === "bold") return 700;
    const n = Number(e);
    if (Gt.includes(n)) return n;
  }
  return 400;
}
const Ne = (t, e, n) => typeof t == "number" && Number.isFinite(t) && t >= e && t <= n, vo = {
  fontWeight: {
    spec: () => ({
      type: "custom",
      check: (t, e) => typeof t == "number" && Gt.includes(t) ? null : `${e} must be a font weight from 100 to 900 in steps of 100 (400 is regular, 700 bold).`,
      schema: { type: "integer", enum: [...Gt] }
    }),
    description: "Font weight, 100 to 900 in steps of 100 (400 regular, 600 semibold, 700 bold, 800 extra bold).",
    ...bt("fontWeight"),
    read: (t) => So(t.fontWeight)
  },
  fontStyle: {
    spec: () => ({ type: "enum", values: co }),
    description: "normal or italic.",
    ...bt("fontStyle"),
    read: (t) => t.fontStyle === "italic" ? "italic" : "normal"
  },
  letterSpacing: {
    spec: () => ({ type: "number", min: lt.letterSpacingMin, max: lt.letterSpacingMax }),
    description: "Space added between letters, in em: 0 is the font's own spacing, 0.08 to 0.14 suits tracked small capitals, -0.02 tight display titles.",
    ...bt("letterSpacing"),
    read: (t) => Ne(t.letterSpacing, lt.letterSpacingMin, lt.letterSpacingMax) ? t.letterSpacing : 0
  },
  lineHeight: {
    spec: () => ({ type: "number", min: lt.lineHeightMin, max: lt.lineHeightMax }),
    description: "Distance between lines as a multiple of the font size (1.3 by default).",
    ...bt("lineHeight"),
    read: (t) => Ne(t.lineHeight, lt.lineHeightMin, lt.lineHeightMax) ? t.lineHeight : 1.3
  },
  textTransform: {
    spec: () => ({ type: "enum", values: Te }),
    description: "Draw the text in capitals (uppercase), small letters (lowercase) or with each word capitalized. The stored text is kept as written.",
    ...bt("textTransform"),
    read: (t) => Te.includes(t.textTransform) ? t.textTransform : "none"
  },
  numeric: {
    spec: () => ({ type: "enum", values: lo }),
    description: "tabular draws every figure the same width, so numbers in a column or a counting stat line up.",
    ...bt("numeric"),
    read: (t) => t.numeric === "tabular" ? "tabular" : "proportional"
  }
}, le = "http://www.w3.org/2000/svg", he = "http://www.w3.org/1999/xlink", Oo = new Set(on), _o = /* @__PURE__ */ new Set(["title", "desc"]), Ao = /* @__PURE__ */ new Set([
  "id",
  // geometry
  "x",
  "y",
  "width",
  "height",
  "rx",
  "ry",
  "cx",
  "cy",
  "r",
  "fx",
  "fy",
  "fr",
  "x1",
  "y1",
  "x2",
  "y2",
  "d",
  "points",
  "pathLength",
  "transform",
  "viewBox",
  "preserveAspectRatio",
  // presentation
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "opacity",
  "color",
  "visibility",
  "display",
  "clip-path",
  "clip-rule",
  "mask",
  "filter",
  "stop-color",
  "stop-opacity",
  "offset",
  "vector-effect",
  "shape-rendering",
  "color-interpolation",
  "color-interpolation-filters",
  "paint-order",
  // gradients, patterns, clips and masks
  "gradientUnits",
  "gradientTransform",
  "spreadMethod",
  "href",
  "xlink:href",
  "clipPathUnits",
  "maskUnits",
  "maskContentUnits",
  "patternUnits",
  "patternContentUnits",
  "patternTransform",
  // filters
  "filterUnits",
  "primitiveUnits",
  "in",
  "in2",
  "result",
  "stdDeviation",
  "dx",
  "dy",
  "flood-color",
  "flood-opacity",
  "operator",
  "k1",
  "k2",
  "k3",
  "k4",
  "mode",
  "type",
  "values",
  "baseFrequency",
  "numOctaves",
  "seed",
  "stitchTiles",
  "edgeMode",
  // the root
  "xmlns",
  "xmlns:xlink",
  "version"
]), Io = {
  stdDeviation: [0, 50],
  numOctaves: [0, 4],
  baseFrequency: [0, 1]
}, ue = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, Eo = /^#[A-Za-z_][\w.-]{0,127}$/, Pe = /url\(\s*([^)]*?)\s*\)/gi, To = /^#[A-Za-z_][\w.-]{0,127}$/, Mo = /^[A-Za-z_][\w.-]{0,127}$/, No = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, Po = /^[A-Za-z_][\w:.-]*$/, Le = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, je = 64, Ce = W.maxChars * 2;
class we extends Error {
}
const T = (t) => {
  throw new we(t);
}, Re = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function ze(t, e) {
  return t.replace(/&([^;\s&]{1,12});|&/g, (n, o) => {
    if (!o) return T(`Artwork has a bare "&" in ${e}; write it as &amp;.`);
    if (Re[o] !== void 0) return Re[o];
    const s = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(o);
    if (s) {
      const r = s[1][0].toLowerCase() === "x" ? parseInt(s[1].slice(1), 16) : parseInt(s[1], 10);
      if (r > 0 && r <= 1114111 && !(r >= 55296 && r <= 57343)) return String.fromCodePoint(r);
    }
    return T(`Artwork uses the entity ${n} in ${e}, which is not allowed.`);
  });
}
const Lo = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), jo = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function an(t) {
  let e = 0;
  const n = [], o = [];
  let s = 0, r = 0;
  const i = t.length;
  for (; e < i; ) {
    const l = t.indexOf("<", e), m = l === -1 ? i : l;
    if (m > e) {
      const f = t.slice(e, m), b = o[o.length - 1];
      f.trim() && (b || T("Artwork must be one <svg> element, with nothing before or after it."), _o.has(b.name) || T(`Artwork has words inside <${b.name}>; only <title> and <desc> may hold words.`), b.children.push({ text: ze(f, `<${b.name}>`) })), e = m;
    }
    if (l === -1) break;
    if (t.startsWith("<!--", l)) {
      const f = t.indexOf("-->", l + 4);
      f === -1 && T("Artwork has a comment that never ends."), e = f + 3;
      continue;
    }
    if (t.startsWith("<?xml", l) && !o.length && !n.length) {
      const f = t.indexOf("?>", l);
      f === -1 && T("Artwork has an XML declaration that never ends."), e = f + 2;
      continue;
    }
    if (t.startsWith("<!", l) || t.startsWith("<?", l)) {
      const f = t.startsWith("<![CDATA[", l) ? "a CDATA section" : t.startsWith("<!DOCTYPE", l) || t.startsWith("<!doctype", l) ? "a doctype" : "a processing instruction";
      T(`Artwork may not contain ${f}.`);
    }
    if (t[l + 1] === "/") {
      const f = t.indexOf(">", l);
      f === -1 && T("Artwork has a closing tag that never ends.");
      const b = t.slice(l + 2, f).trim(), $ = o.pop();
      (!$ || $.name !== b) && T(`Artwork closes </${b}> where ${$ ? `</${$.name}>` : "nothing"} was expected.`), e = f + 1;
      continue;
    }
    let p = l + 1;
    const g = /^[^\s/>]+/.exec(t.slice(p, p + 200));
    g || T("Artwork has a tag without a name.");
    const a = g[0];
    p += a.length, Po.test(a) || T(`Artwork has a tag with an unreadable name: <${a.slice(0, 40)}>.`), Oo.has(a) || T(`Artwork may not contain <${a}>. Allowed: ${on.join(", ")}.`), o.length === 0 && n.length > 0 && T("Artwork must be one <svg> element, with nothing before or after it."), o.length === 0 && a !== "svg" && T(`Artwork must start with <svg>, not <${a}>.`), o.length >= je && T(`Artwork nests deeper than ${je} levels.`), s += 1, s > W.maxElements && T(`Artwork has more than ${W.maxElements} elements.`), (a.startsWith("fe") || a === "filter") && (r += 1, r > W.maxFilterElements && T(`Artwork has more than ${W.maxFilterElements} filter elements.`));
    const c = { name: a, attrs: [], children: [] }, d = /* @__PURE__ */ new Set();
    let x = !1;
    for (; ; ) {
      for (; p < i && /\s/.test(t[p]); ) p++;
      if (p >= i && T(`Artwork has a <${a}> tag that never ends.`), t[p] === ">") {
        p++;
        break;
      }
      if (t[p] === "/" && t[p + 1] === ">") {
        p += 2, x = !0;
        break;
      }
      Le.lastIndex = p;
      const f = Le.exec(t);
      f || T(`Artwork has an attribute on <${a}> without a quoted value.`);
      const b = f[1], $ = f[3] ?? f[4] ?? "";
      p += f[0].length, d.has(b) && T(`Artwork gives <${a}> the attribute ${b} twice.`), d.add(b), c.attrs.push([b, Co(a, b, ze($, `${b} on <${a}>`))]);
    }
    const k = o[o.length - 1];
    k ? k.children.push(c) : n.push(c), x || o.push(c), e = p;
  }
  return o.length && T(`Artwork never closes <${o[o.length - 1].name}>.`), n.length !== 1 && T("Artwork must be one <svg> element."), n[0];
}
function Co(t, e, n) {
  const o = e.toLowerCase();
  if (o.startsWith("on") && T(`Artwork may not carry event attributes (${e} on <${t}>).`), (o === "style" || o === "class") && T(`Artwork may not use ${o} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in ue) {
    const r = ue[e];
    return r && t !== r && T(`${e} goes on <${r}> only (found on <${t}>).`), W.tokenName.test(n) || T(`Artwork token name "${n.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), n;
  }
  if (Ao.has(e) || T(`Artwork may not use the attribute ${e} (on <${t}>).`), e === "xmlns")
    return n !== le && T(`Artwork's xmlns must be ${le}.`), n;
  if (e === "xmlns:xlink")
    return n !== he && T(`Artwork's xmlns:xlink must be ${he}.`), n;
  if (e === "id")
    return Mo.test(n) || T(`Artwork id "${n.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), n;
  if (e === "href" || e === "xlink:href")
    return Eo.test(n) || T(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), n;
  const s = Io[e];
  if (s) {
    const r = n.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    (!r.length || r.some((i) => !Number.isFinite(i) || i < s[0] || i > s[1])) && T(`Artwork's ${e} on <${t}> must be from ${s[0]} to ${s[1]}.`);
  }
  if (No.test(n) && T(`Artwork's ${e} on <${t}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(n)) {
    for (const r of n.matchAll(Pe)) {
      const i = r[1].replace(/^['"]|['"]$/g, "");
      To.test(i) || T(`Artwork may use url() only for its own parts, as url(#id); ${e} on <${t}> points elsewhere.`);
    }
    (n.match(/url\s*\(/gi) || []).length !== (n.match(Pe) || []).length && T(`Artwork's ${e} on <${t}> has an unfinished url().`);
  }
  return n;
}
function cn(t) {
  const e = t.attrs.map(([o, s]) => ` ${o}="${Lo(s)}"`).join("");
  if (!t.children.length) return `<${t.name}${e}/>`;
  const n = t.children.map((o) => "text" in o ? jo(o.text) : cn(o)).join("");
  return `<${t.name}${e}>${n}</${t.name}>`;
}
const De = (t, e) => t.attrs.find(([n]) => n === e)?.[1];
function Ro(t) {
  const e = De(t, "viewBox");
  if (e !== void 0) {
    const r = e.trim().split(/[\s,]+/).map(Number);
    return r.length !== 4 || !r.every(Number.isFinite) || r[2] <= 0 || r[3] <= 0 ? T(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : r;
  }
  const n = (r) => {
    const i = De(t, r), l = i !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(i) : null;
    return l ? Number(l[1]) : NaN;
  }, o = n("width"), s = n("height");
  return Number.isFinite(o) && Number.isFinite(s) && o > 0 && s > 0 ? [0, 0, o, s] : T("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function dn(t, e = /* @__PURE__ */ new Set()) {
  for (const [n, o] of t.attrs) n in ue && e.add(o);
  for (const n of t.children) "text" in n || dn(n, e);
  return e;
}
function ln(t) {
  return t.attrs.some(([e]) => e === "xlink:href") || t.children.some((e) => !("text" in e) && ln(e));
}
function si(t) {
  try {
    return an(t);
  } catch (e) {
    if (e instanceof we) return null;
    throw e;
  }
}
function hn(t) {
  if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (t.length > Ce) return { ok: !1, message: `Artwork is longer than ${Ce} characters.` };
  try {
    const e = an(t.replace(/^﻿/, "")), n = Ro(e), o = dn(e);
    o.size > W.maxTokens && T(`Artwork uses ${o.size} token names; at most ${W.maxTokens} are allowed.`);
    const s = e.attrs.filter(([i]) => i !== "xmlns" && i !== "xmlns:xlink");
    e.attrs = [["xmlns", le], ...ln(e) ? [["xmlns:xlink", he]] : [], ...s];
    const r = cn(e);
    return r.length > W.maxChars && T(`Artwork is ${r.length} characters once cleaned; at most ${W.maxChars} are allowed.`), { ok: !0, svg: r, viewBox: n };
  } catch (e) {
    if (e instanceof we) return { ok: !1, message: e.message };
    throw e;
  }
}
const zo = ["section", "slot", "index", "manual"], Do = /^[A-Za-z0-9_-]{1,64}$/, Yo = /^[a-z0-9-]{1,40}$/, Fo = (t) => !!t && typeof t == "object" && !Array.isArray(t);
function un(t, e) {
  if (t === null) return null;
  if (!Fo(t)) return `${e} must be an object {section, slot, index?, manual?}, or null.`;
  const n = Object.keys(t).filter((o) => !zo.includes(o));
  return n.length ? `${e} has an unknown field: ${n.join(", ")}.` : typeof t.section != "string" || !Do.test(t.section) ? `${e}.section must be 1 to 64 letters, digits, _ or -.` : typeof t.slot != "string" || !Yo.test(t.slot) ? `${e}.slot must be 1 to 40 of a-z, 0-9 and -.` : t.index !== void 0 && !(Number.isInteger(t.index) && t.index >= 0 && t.index <= 999) ? `${e}.index must be a whole number from 0 to 999.` : t.manual !== void 0 && typeof t.manual != "boolean" ? `${e}.manual must be true or false.` : null;
}
const Go = (t) => t !== null && un(t, "part") === null, Bo = ["svg", "fit", "align", "tokens"];
function qo(t, e) {
  if (t === null) return null;
  if (!M(t)) return `${e} must be an object {svg, fit?, align?, tokens?}, or null.`;
  const n = Object.keys(t).filter((s) => !Bo.includes(s));
  if (n.length) return `${e} has an unknown field: ${n.join(", ")}.`;
  if (t.fit !== void 0 && !ce.includes(t.fit)) return `${e}.fit must be one of: ${ce.join(", ")}.`;
  if (t.align !== void 0 && !de.includes(t.align)) return `${e}.align must be one of: ${de.join(", ")}.`;
  if (t.tokens !== void 0) {
    if (!M(t.tokens)) return `${e}.tokens must be an object of token names and colors.`;
    const s = Object.entries(t.tokens);
    if (s.length > W.maxTokens) return `${e}.tokens may name at most ${W.maxTokens} tokens.`;
    for (const [r, i] of s) {
      if (!W.tokenName.test(r)) return `${e}.tokens has the name "${r.slice(0, 40)}"; a token name is 1 to 24 of a-z, 0-9 and -, starting with a letter.`;
      const l = R({ type: "color" }, i, `${e}.tokens.${r}`);
      if (l) return l;
    }
  }
  if (typeof t.svg != "string") return `${e}.svg must be SVG markup: one <svg> element.`;
  const o = hn(t.svg);
  return o.ok ? null : `${e}.svg is not usable: ${o.message}`;
}
function Uo() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["svg"],
    properties: {
      svg: {
        type: "string",
        maxLength: W.maxChars,
        description: "One <svg> element with a viewBox: paths, shapes, gradients, clip paths, masks and filters only. No script, style, class, text, image or links outside it."
      },
      fit: { type: "string", enum: [...ce], description: "meet shows it whole (the default), slice fills the note and crops, none stretches." },
      align: { type: "string", enum: [...de], description: "Where it sits when it does not fill the note (default xMidYMid)." },
      tokens: {
        type: "object",
        description: "Colors for the markup's token slots (data-sb-token-fill, -stroke, -stop), by token name.",
        additionalProperties: { type: "string", maxLength: 64 }
      }
    }
  };
}
function Wo() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["section", "slot"],
    properties: {
      section: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" },
      slot: { type: "string", pattern: "^[a-z0-9-]{1,40}$" },
      index: { type: "integer", minimum: 0, maximum: 999 },
      manual: { type: "boolean" }
    }
  };
}
const Xo = {
  artwork: {
    spec: () => ({ type: "custom", check: qo, schema: Uo() }),
    description: "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
    store: (t, e) => {
      if (e === null) {
        delete t.svgContent, delete t.artwork;
        return;
      }
      const n = hn(e.svg);
      if (!n.ok) return;
      const o = {
        fit: e.fit ?? "meet",
        align: e.align ?? "xMidYMid",
        tokens: Object.fromEntries(Object.entries(e.tokens ?? {}).map(([s, r]) => [s, r.trim()])),
        viewBox: n.viewBox,
        v: 1
      };
      t.svgContent = n.svg, t.artwork = o;
    },
    read: (t) => {
      const e = t.artwork;
      return !M(e) || typeof t.svgContent != "string" ? null : { fit: e.fit, align: e.align, tokens: { ...e.tokens || {} }, viewBox: Array.isArray(e.viewBox) ? [...e.viewBox] : null, chars: t.svgContent.length };
    }
  },
  role: {
    spec: () => ({ type: "enum", values: Me, nullable: !0 }),
    description: "What the note is in an infographic (title, stat, chart-mark, icon, art, source and so on). Kept in exports so design tools and screen readers can find it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbRole : t.sbRole = e;
    },
    read: (t) => Me.includes(t.sbRole) ? t.sbRole : null
  },
  part: {
    spec: () => ({ type: "custom", check: un, schema: Wo() }),
    description: "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbPart : t.sbPart = { section: e.section, slot: e.slot, ...e.index !== void 0 ? { index: e.index } : {}, ...e.manual !== void 0 ? { manual: e.manual } : {} };
    },
    read: (t) => Go(t.sbPart) ? { ...t.sbPart } : null
  }
}, pe = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), Ye = Object.keys(pe), K = (t) => ({
  store: (e, n) => {
    e[t] = n;
  },
  read: (e) => e[t]
}), Ho = ["solid", "dashed", "dotted", "combo"], Ko = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), Vo = ["front", "back"], pn = ["left", "middle", "right"], fn = ["top", "middle", "bottom"], Jo = 50, C = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...K("text") },
  shape: {
    spec: (t) => ({ type: "shape", values: t.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (t, e, n) => {
      if (delete t.ink, e && typeof e == "object") {
        const s = be(e);
        s.ok && Qn(t, s.shape);
        return;
      }
      const o = Ft(n.shapes, e);
      t.shape = o, t.vectorPath = o, t.shapeHint = o, delete t.fillRule, delete t.textBox, delete t.shapeRef;
    },
    // A custom outline reads as its name, never its (long) path.
    // A named shape (or a shapeHint like "rect") reads as itself, even when
    // the note also stores its drawn path.
    read: (t) => {
      const e = String(t.shape || t.shapeHint || t.vectorPath || "rectangle");
      if (e === "custom" || /^[Mm]/.test(e.trim())) {
        const n = t.shapeRef?.name;
        return typeof n == "string" && n ? `custom:${n}` : "custom";
      }
      return e;
    }
  },
  x: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Left edge on the canvas.",
    store: (t, e) => {
      t.xPos = e, delete t.x;
    },
    read: (t) => Number(t.xPos ?? t.x ?? 0)
  },
  y: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Top edge on the canvas.",
    store: (t, e) => {
      t.yPos = e, delete t.y;
    },
    read: (t) => Number(t.yPos ?? t.y ?? 0)
  },
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...K("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...K("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (t, e) => {
      t.rotate = { ...t.rotate || {}, rotationAngle: e }, delete t.rotationAngle;
    },
    read: (t) => Number(t.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...K("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (t, e) => {
      t.foregroundColor = e, t.fontColor = e;
    },
    read: (t) => t.fontColor ?? t.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...K("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...K("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...K("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: Ho }),
    description: "Border line style.",
    ...K("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...K("opacity") },
  fontFamily: {
    spec: (t) => ({ type: "enum", values: t.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (t, e, n) => {
      t.fontFamily = Ft(n.fonts, e);
    },
    read: (t) => t.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...K("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: pn }), description: "Horizontal text alignment.", ...K("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: fn }), description: "Vertical text alignment.", ...K("textYAlign") },
  textOffset: {
    spec: () => ({ type: "point" }),
    description: "Moves the words from where their alignment puts them, in canvas units: {x: 0, y: 24} lowers them 24 (room for an icon above centred words). {x: 0, y: 0} for none.",
    store: (t, e) => {
      !e.x && !e.y ? delete t.textOffset : t.textOffset = { x: e.x, y: e.y };
    },
    read: (t) => ({ x: Number(t.textOffset?.x) || 0, y: Number(t.textOffset?.y) || 0 })
  },
  textLines: {
    spec: () => ({ type: "lineStyles", max: Jo }),
    description: "A style per paragraph of the words (the text split at line breaks), in order: null keeps the note's own, or {fontSize, color, weight} (a title above smaller lines in one note). An empty list styles every paragraph alike.",
    store: (t, e) => {
      e.length ? t.textLines = e.map((n) => n ? { ...n } : null) : delete t.textLines;
    },
    read: (t) => Array.isArray(t.textLines) ? t.textLines : []
  },
  animation: {
    spec: (t) => ({ type: "enum", values: t.animations, nullable: !0 }),
    description: "An entrance or looping animation, or null for none.",
    store: (t, e) => {
      t.animations = { ...t.animations || {}, vect: e ?? null };
    },
    read: (t) => t.animations?.vect ?? null
  },
  textOpacity: {
    spec: () => ({ type: "number", min: 0, max: 1 }),
    description: "Text opacity from 0 to 1.",
    store: (t, e) => {
      t.textOpacity = e;
    },
    // A note with none stored draws its text fully opaque (Node's default).
    read: (t) => t.textOpacity ?? 1
  },
  link: {
    spec: () => ({ type: "url", nullable: !0 }),
    description: "A web address the note opens (http or https), or null to remove it.",
    store: (t, e) => {
      e === null ? delete t.link : t.link = { show: !0, type: "url", data: `${e}`.trim() };
    },
    read: (t) => t.link?.show && t.link.type === "url" ? t.link.data : null
  },
  effect: {
    spec: (t) => ({ type: "enum", values: t.effects, nullable: !0 }),
    description: "A note effect such as dropShadow or postItNote, or null for none.",
    store: (t, e) => {
      t.filters = { ...t.filters || {}, vect: e ?? null };
    },
    read: (t) => t.filters?.vect ?? null
  },
  groupId: {
    spec: () => ({ type: "id", nullable: !0 }),
    description: "Notes sharing a groupId select and move as one group; null takes the note out of its group.",
    store: (t, e) => {
      e === null ? delete t.groupId : t.groupId = e;
    },
    read: (t) => t.groupId ?? null
  },
  templateCategory: {
    spec: () => ({ type: "string", minLength: 1, maxLength: 200, nullable: !0 }),
    description: "Only when asked to make a note a template's category heading: names the bucket the template's AI conversation files notes under, and presentations skip the note. Not for grouping or labelling notes by theme (use groupId or text). null makes it an ordinary note.",
    store: (t, e) => {
      e === null ? (t.isCategory = !1, delete t.categoryName) : (t.isCategory = !0, t.categoryName = `${e}`.trim());
    },
    // Read the way the template conversation reads it: a category has a name.
    read: (t) => t.isCategory === !0 && t.categoryName ? t.categoryName : null
  },
  hiddenControls: {
    spec: () => ({ type: "list", values: Ye }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (t, e) => {
      for (const [n, o] of Object.entries(pe)) t[o] = !e.includes(n);
    },
    read: (t) => Ye.filter((e) => t[pe[e]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (t, e) => {
      t.isLocked = e;
    },
    read: (t) => t.isLocked === !0
  },
  // Infographic keys (docs/infographics-engine-contract.md): paint is builder X's, type and
  // artwork builder Y's. Each lives in its own file so the two never edit this table.
  ...$o,
  ...vo,
  ...Xo
}, Lt = {
  order: {
    spec: { type: "enum", values: Vo },
    description: "Bring the note to the front or send it to the back."
  }
}, Zo = [...Object.keys(C), ...Object.keys(Lt)], Qo = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), xe = Object.keys(C).filter((t) => !Qo.has(t)), Ot = [
  "add_nodes",
  "update_nodes",
  "delete_nodes",
  "duplicate_nodes",
  "connect_nodes",
  "disconnect_nodes",
  "update_connections",
  "arrange_nodes",
  "update_slate",
  "tidy_ink"
], Wt = {
  add_nodes: ["kind", "count", "shape", "preset", "text", "ids", "x", "y", "width", "height", "placement", "style", "media", "photo", "ink"],
  update_nodes: ["kind", "target", "changes"],
  delete_nodes: ["kind", "target"],
  duplicate_nodes: ["kind", "target", "offset", "ids"],
  connect_nodes: ["kind", "from", "to", "ids", "style"],
  disconnect_nodes: ["kind", "from", "to", "connectionIds"],
  update_connections: ["kind", "from", "to", "connectionIds", "changes"],
  arrange_nodes: ["kind", "target", "layout", "gap"],
  update_slate: ["kind", "changes"],
  tidy_ink: ["kind", "target", "ids"]
}, mn = ["left", "right", "above", "below", "center"], gn = ["row", "column", "grid"], ts = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], es = ["distribute-horizontal", "distribute-vertical"], ke = ["row", "column", "grid", "circle", ...ts, ...es, "tidy", "tree"], $e = ["text", "sticky"], ns = 75, os = Object.freeze({ x: 20, y: 20 }), ss = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), Qt = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, Fe = 200, rs = Object.freeze([
  "Manrope",
  "Arial",
  "Times New Roman",
  "Georgia",
  "Courier Prime",
  "Indie Flower",
  "Abril Fatface",
  "Bangers",
  "Caveat",
  "EB Garamond",
  "Fredoka One",
  "Graduate",
  "Gravitas One",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "IBM Plex Serif",
  "Lemon",
  "Lora",
  "Nixie One",
  "Noto Sans",
  "Open Sans",
  "Poppins",
  "PT Sans",
  "PT Sans Narrow",
  "PT Serif",
  "Permanent Marker",
  "Rammetto One",
  "Roboto",
  "Roboto Condensed",
  "Roboto Mono",
  "Roboto Slab",
  "Rubik",
  "Titan One",
  "Urbanist",
  // The presentation styles' faces (a slate that wears a style draws its notes in them).
  "Anton",
  "Space Grotesk",
  "Fraunces",
  "Inter"
]);
function Xt(t = {}) {
  return {
    shapes: [...t.shapes ?? Jn()],
    fonts: [...t.fonts ?? rs],
    animations: Object.keys(no()),
    effects: [...Ko]
  };
}
function Ht(t = {}) {
  return { ...ss, ...t.limits || {} };
}
class F extends Error {
  constructor(e, n, o, s) {
    super(o), this.name = "OperationPlanError", this.code = e, this.status = n, s && (this.details = s);
  }
}
const is = ["bezier", "orthogonal", "straight", "linear", "curved"], as = ["cubic", "quadratic"], cs = ["solid", "dashed", "dotted"], ds = ["follow", "pinned"], Ge = ["follow", "pinned", "top", "right", "bottom", "left"], ut = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: is }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: as }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: cs }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: ds },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: Ge },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: Ge },
    description: "The far end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side. Not for a free end."
  },
  toNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
    description: "Reconnect the far end to this note (its id). A free end is attached to it. The connector keeps its id."
  },
  fromNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
    description: "Reconnect the starting end to this note (its id); the connector then belongs to that note and keeps its id."
  },
  toPoint: {
    spec: { type: "point" },
    description: "Leave the far end free at this point on the canvas (a saved point that stays put). Detaches it from its note if it is on one; moves it if it is already free.",
    field: "targetPoint"
  },
  fromPoint: {
    spec: { type: "point" },
    description: "Leave the starting end free at this point. The connector then belongs to the note at its far end, its arrows kept as drawn. A connector keeps at least one end on a note."
  }
}, Se = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], ve = Object.keys(ut).filter((t) => !Se.includes(t)), te = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, Nt = "__free_", yn = ["linear", "radial"], bn = ["horizontal", "vertical", "diagonal"], Oe = ["cover", "contain", "repeat"], Bt = 0.8, wn = Object.freeze({ maxOpacity: 0.3, minFrequency: 0.2, maxFrequency: 2, maxSeed: 9999 }), xn = Object.freeze({ minRadius: 20, maxRadius: 5e3, maxCoordinate: 1e6 }), kn = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, $n = 2e3;
function ls(t) {
  return typeof t == "string" && t.length <= $n && kn.test(t) && !/(^|\/)\.\.(\/|$)/.test(t);
}
const Rt = (t) => ({
  store: (e, n) => {
    e.options[t] = n;
  }
}), Be = (t) => ({
  store: (e, n) => {
    e.options.viewPort = { ...e.options.viewPort || {}, [t]: n };
  }
}), $t = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ...Rt("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ...Rt("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors or stops, direction?, angle?}} or {color, picture: {url, fit?, dim?}}, either with grain? {opacity, frequency?, seed?} and glows? (up to 4 {x, y, radius, color, opacity} in canvas units). A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (t, e) => {
      const n = { ...t.options.containerStyle || {}, ...ws(e) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      t.options.containerStyle = n;
      const o = t.options.style;
      if (M(o) && typeof o.id == "string") {
        const s = { ...M(o.overrides) ? o.overrides : {}, bg: e.color }, r = xs(e);
        r ? s.background = r : delete s.background, t.options.style = { ...o, overrides: s };
      }
    }
  },
  style: {
    spec: { type: "object" },
    description: "The style the slate wears, as a record: {id, overrides?: {bg?, palette?, fonts?: {display?, body?}}, v?}, or null to take it off. The look itself lives in the slate's background, its notes and its style art (real notes the app writes with the style); sent alone, the app wears the whole style.",
    store: (t, e) => {
      e === null ? delete t.options.style : t.options.style = e;
    }
  },
  mindMapMode: {
    spec: { type: "boolean" },
    description: "Mind map mode: the slate's style colors notes by their depth in the connected tree.",
    ...Rt("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ...Rt("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...Be("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...Be("snapToObjects") },
  defaultLineColor: {
    spec: { type: "color" },
    description: "The slate's line colour: every connector and every note's line colour takes it, as the Colours panel does.",
    store: (t, e) => {
      t.options.defaultLineColor = e;
      for (const n of t.nodes) {
        n.options.lineColor = e;
        for (const o of n.relationships.associations) o.lineColor = e;
      }
    }
  },
  // The infographic record (docs/infographics-engine-contract.md 4.5, builder Y): the app owns
  // its schema; the engine checks only that it is plain JSON of a bounded size, and never reads it.
  infographic: {
    spec: { type: "custom", check: hs, schema: { type: ["object", "null"], description: "The infographic record the app keeps for this slate (its own schema), or null." } },
    description: "The infographic this slate is: the app's record of its sections, facts and theme, or null when it is an ordinary slate.",
    store: (t, e) => {
      e === null ? delete t.options.infographic : t.options.infographic = JSON.parse(JSON.stringify(e));
    }
  }
}, qe = 2e5;
function fe(t, e = 0) {
  if (e > 64) return !1;
  if (t === null || typeof t == "boolean" || typeof t == "string") return !0;
  if (typeof t == "number") return Number.isFinite(t);
  if (Array.isArray(t)) return t.every((n) => fe(n, e + 1));
  if (typeof t == "object") {
    const n = Object.getPrototypeOf(t);
    return n !== Object.prototype && n !== null ? !1 : Object.values(t).every((o) => fe(o, e + 1));
  }
  return !1;
}
function hs(t, e) {
  return t === null ? null : !M(t) || !fe(t) ? `${e} must be an object of plain JSON values, or null.` : JSON.stringify(t).length > qe ? `${e} must be at most ${qe} characters as JSON.` : null;
}
function Sn(t, e) {
  if (!M(t)) return [`${e} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(t))
    ["color", "gradient", "picture", "grain", "glows"].includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  t.grain !== void 0 && n.push(...us(t.grain, `${e}.grain`)), t.glows !== void 0 && n.push(...ps(t.glows, `${e}.glows`));
  const o = R({ type: "color" }, t.color, `${e}.color`);
  if (o && n.push(o), t.gradient !== void 0 && t.picture !== void 0 && n.push(`${e} is a gradient or a picture, not both.`), t.picture !== void 0 && n.push(...fs(t.picture, `${e}.picture`)), t.gradient !== void 0) {
    const s = t.gradient;
    if (!M(s)) return [...n, `${e}.gradient must be an object {type, colors or stops, direction?, angle?}.`];
    for (const i of Object.keys(s))
      ["type", "colors", "stops", "direction", "angle"].includes(i) || n.push(`${e}.gradient has an unknown field: ${i}.`);
    if (s.stops !== void 0) {
      const i = sn(s.stops, `${e}.gradient.stops`);
      i && n.push(i);
    }
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${e}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const r = R({ type: "enum", values: yn }, s.type, `${e}.gradient.type`);
    if (r && n.push(r), s.direction !== void 0) {
      const i = R({ type: "enum", values: bn }, s.direction, `${e}.gradient.direction`);
      i && n.push(i);
    }
    s.colors === void 0 && s.stops !== void 0 || (!Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${e}.gradient.colors must list 2 to 8 colours.`) : s.colors.forEach((i, l) => {
      const m = R({ type: "color" }, i, `${e}.gradient.colors[${l}]`);
      m && n.push(m);
    }));
  }
  return n;
}
function us(t, e) {
  if (!M(t)) return [`${e} must be an object {opacity, frequency?, seed?}.`];
  const n = [];
  for (const l of Object.keys(t)) ["opacity", "frequency", "seed"].includes(l) || n.push(`${e} has an unknown field: ${l}.`);
  const { maxOpacity: o, minFrequency: s, maxFrequency: r, maxSeed: i } = wn;
  return (typeof t.opacity != "number" || !Number.isFinite(t.opacity) || t.opacity < 0 || t.opacity > o) && n.push(`${e}.opacity must be a number from 0 to ${o}.`), t.frequency !== void 0 && (typeof t.frequency != "number" || !Number.isFinite(t.frequency) || t.frequency < s || t.frequency > r) && n.push(`${e}.frequency must be a number from ${s} to ${r}.`), t.seed !== void 0 && !(Number.isInteger(t.seed) && t.seed >= 0 && t.seed <= i) && n.push(`${e}.seed must be a whole number from 0 to ${i}.`), n;
}
function ps(t, e) {
  if (!Array.isArray(t) || t.length > ae) return [`${e} must list at most ${ae} glows {x, y, radius, color, opacity}.`];
  const n = [], { minRadius: o, maxRadius: s, maxCoordinate: r } = xn, i = (l) => typeof l == "number" && Number.isFinite(l);
  return t.forEach((l, m) => {
    const p = `${e}[${m}]`;
    if (!M(l)) {
      n.push(`${p} must be an object {x, y, radius, color, opacity}.`);
      return;
    }
    for (const a of Object.keys(l)) ["x", "y", "radius", "color", "opacity"].includes(a) || n.push(`${p} has an unknown field: ${a}.`);
    (!i(l.x) || !i(l.y) || Math.abs(l.x) > r || Math.abs(l.y) > r) && n.push(`${p}.x and ${p}.y must be numbers from -${r} to ${r}.`), (!i(l.radius) || l.radius < o || l.radius > s) && n.push(`${p}.radius must be a number from ${o} to ${s}.`);
    const g = R({ type: "color" }, l.color, `${p}.color`);
    g && n.push(g), (!i(l.opacity) || l.opacity < 0 || l.opacity > 1) && n.push(`${p}.opacity must be a number from 0 to 1.`);
  }), n;
}
function fs(t, e) {
  if (!M(t)) return [`${e} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const o of Object.keys(t))
    ["url", "fit", "dim"].includes(o) || n.push(`${e} has an unknown field: ${o}.`);
  if (ls(t.url) || n.push(`${e}.url must be an https address or a file this app stored (a path such as /files/...).`), t.fit !== void 0) {
    const o = R({ type: "enum", values: Oe }, t.fit, `${e}.fit`);
    o && n.push(o);
  }
  return t.dim !== void 0 && (typeof t.dim != "number" || !Number.isFinite(t.dim) || t.dim < 0 || t.dim > Bt) && n.push(`${e}.dim must be a number from 0 to ${Bt}.`), n;
}
const ms = /^[a-z][a-z-]{0,39}$/, gs = ["bg", "palette", "fonts", "background"];
function ys(t, e, n) {
  if (t === null) return [];
  if (!M(t)) return [`${e} must be an object {id, overrides?, v?} or null.`];
  const o = [];
  for (const r of Object.keys(t))
    ["id", "overrides", "v"].includes(r) || o.push(`${e} has an unknown field: ${r}.`);
  (typeof t.id != "string" || !ms.test(t.id)) && o.push(`${e}.id must be a style name (lowercase letters and hyphens, at most 40).`), t.v !== void 0 && (typeof t.v != "number" || !Number.isInteger(t.v) || t.v < 1 || t.v > 1e3) && o.push(`${e}.v must be a whole number from 1 to 1000.`);
  const s = t.overrides;
  if (s === void 0) return o;
  if (!M(s)) return [...o, `${e}.overrides must be an object.`];
  for (const r of Object.keys(s))
    gs.includes(r) || o.push(`${e}.overrides has an unknown field: ${r}.`);
  if (s.bg !== void 0) {
    const r = R({ type: "color" }, s.bg, `${e}.overrides.bg`);
    r && o.push(r);
  }
  if (s.background !== void 0) {
    const r = s.background, i = `${e}.overrides.background`;
    if (!M(r) || Object.keys(r).length !== 1 || !["gradient", "picture"].includes(Object.keys(r)[0]))
      o.push(`${i} must be {gradient} or {picture}.`);
    else {
      const l = typeof s.bg == "string" ? s.bg : "#ffffff";
      o.push(...Sn({ color: l, ...r }, i).filter((m) => !m.startsWith(`${i}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? o.push(`${e}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((r, i) => {
    const l = typeof r == "string" ? r.split("-") : [r];
    l.length > 2 && o.push(`${e}.overrides.palette[${i}] must be a color or a "from-to" pair.`);
    for (const m of l) {
      const p = R({ type: "color" }, m, `${e}.overrides.palette[${i}]`);
      if (p) {
        o.push(p);
        break;
      }
    }
  })), s.fonts !== void 0)
    if (!M(s.fonts)) o.push(`${e}.overrides.fonts must be an object {display?, body?}.`);
    else
      for (const [r, i] of Object.entries(s.fonts))
        r !== "display" && r !== "body" ? o.push(`${e}.overrides.fonts has an unknown field: ${r}.`) : (typeof i != "string" || !n.some((l) => l.toLowerCase() === i.toLowerCase())) && o.push(`${e}.overrides.fonts.${r} must be a font this instance offers.`);
  return o;
}
const bs = (t) => {
  const e = (t % 180 + 180) % 180;
  return e < 22.5 || e >= 157.5 ? "vertical" : e >= 67.5 && e < 112.5 ? "horizontal" : "diagonal";
};
function ws(t) {
  const e = t.gradient, n = t.picture, o = typeof e?.angle == "number" ? e.angle : void 0, s = Array.isArray(e?.stops) ? e.stops.map((r) => ({ offset: r.offset, color: r.color, ...r.opacity !== void 0 ? { opacity: r.opacity } : {} })) : void 0;
  return {
    backgroundColor: t.color,
    backgroundColorAsGradient: !!e,
    backgroundGradientType: e?.type ?? "linear",
    // An older reader draws the colors evenly spaced: with stops they are the stops' colors.
    backgroundGradientColors: e?.colors ?? s?.map((r) => r.color) ?? [],
    backgroundGradientStops: s,
    backgroundGrain: t.grain ? { ...t.grain } : void 0,
    backgroundGlows: t.glows?.length ? t.glows.map((r) => ({ ...r })) : void 0,
    backgroundGradientStrategy: e?.direction ?? (o !== void 0 ? bs(o) : "horizontal"),
    backgroundGradientAngle: e?.type === "linear" ? o : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function xs(t) {
  if (t.picture) {
    const { url: e, fit: n = "cover", dim: o = 0 } = t.picture;
    return { picture: { url: e, fit: n, dim: o } };
  }
  if (t.gradient) {
    const { type: e, colors: n, stops: o, angle: s } = t.gradient;
    return {
      gradient: {
        type: e,
        ...n ? { colors: [...n] } : {},
        ...o ? { stops: o.map((r) => ({ ...r })) } : {},
        ...e === "linear" && typeof s == "number" ? { angle: s } : {}
      }
    };
  }
  return null;
}
function vn() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["id"],
    properties: {
      id: { type: "string", pattern: "^[a-z][a-z-]{0,39}$" },
      v: { type: "integer", minimum: 1, maximum: 1e3 },
      overrides: {
        type: "object",
        additionalProperties: !1,
        properties: {
          bg: B({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: On(), picture: _n() }
          }
        }
      }
    }
  };
}
function On() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type"],
    description: "colors (spaced evenly) or stops (each at its own offset); stops win when both are given.",
    properties: {
      type: { type: "string", enum: [...yn] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: B({ type: "color" }) },
      stops: { type: "array", minItems: 2, maxItems: 8, items: rn() },
      direction: { type: "string", enum: [...bn] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function _n() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: $n, pattern: kn.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...Oe], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: Bt, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function An() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: B({ type: "color" }),
      gradient: On(),
      picture: _n(),
      grain: ks(),
      glows: { type: "array", maxItems: ae, items: $s() }
    }
  };
}
function ks() {
  const { maxOpacity: t, minFrequency: e, maxFrequency: n, maxSeed: o } = wn;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["opacity"],
    description: "Paper grain over the background. 0.05 to 0.1 reads as print.",
    properties: {
      opacity: { type: "number", minimum: 0, maximum: t },
      frequency: { type: "number", minimum: e, maximum: n, description: "Grain size: higher is finer (default 0.9)." },
      seed: { type: "integer", minimum: 0, maximum: o }
    }
  };
}
function $s() {
  const { minRadius: t, maxRadius: e } = xn;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["x", "y", "radius", "color", "opacity"],
    description: "A soft radial glow on the background, its center and radius in canvas units.",
    properties: {
      x: { type: "number" },
      y: { type: "number" },
      radius: { type: "number", minimum: t, maximum: e },
      color: B({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
function Ss(t) {
  const e = vs(t);
  if (!e) return null;
  const n = M(t?.backgroundGrain) ? { ...t.backgroundGrain } : void 0, o = Array.isArray(t?.backgroundGlows) && t.backgroundGlows.length ? t.backgroundGlows.map((s) => ({ ...s })) : void 0;
  return { ...e, ...n ? { grain: n } : {}, ...o ? { glows: o } : {} };
}
function vs(t) {
  if (!t?.backgroundColor) return null;
  const e = t.backgroundGradientColors;
  if (!t.backgroundColorAsGradient || !Array.isArray(e) || e.length < 2) {
    if (typeof t.backgroundImage == "string" && t.backgroundImage) {
      const r = Oe.includes(t.backgroundSize) ? t.backgroundSize : "cover", i = typeof t.backgroundDim == "number" && t.backgroundDim > 0 ? Math.min(t.backgroundDim, Bt) : 0;
      return { color: t.backgroundColor, picture: { url: t.backgroundImage, fit: r, dim: i } };
    }
    return { color: t.backgroundColor };
  }
  const n = t.backgroundGradientType ?? "linear", o = n === "linear" && typeof t.backgroundGradientAngle == "number" ? t.backgroundGradientAngle : void 0, s = Array.isArray(t.backgroundGradientStops) && t.backgroundGradientStops.length > 1 ? t.backgroundGradientStops.map((r) => ({ ...r })) : void 0;
  return {
    color: t.backgroundColor,
    gradient: {
      type: n,
      colors: [...e],
      ...s ? { stops: s } : {},
      direction: t.backgroundGradientStrategy ?? "horizontal",
      ...o !== void 0 ? { angle: o } : {}
    }
  };
}
const Os = ["ids", "text", "match", "all", "within", "groupId"], _s = ["ids", "text", "within", "groupId"];
function ft(t, e) {
  if (!M(t)) return [`${e} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(t))
    Os.includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  const o = _s.filter((s) => t[s] !== void 0);
  if (o.length > 1 && n.push(`${e} must name notes one way, not by ${o.join(" and ")}.`), !o.length && t.all !== !0 && n.push(`${e} must name notes by ids, text, within, groupId or all: true.`), t.ids !== void 0 && (!Array.isArray(t.ids) || !t.ids.length || t.ids.some((s) => typeof s != "string" || !s)) && n.push(`${e}.ids must be a list of note ids.`), t.text !== void 0 && (typeof t.text != "string" || !t.text.trim()) && n.push(`${e}.text must be the text of a note.`), t.match !== void 0) {
    t.text === void 0 && n.push(`${e}.match goes with text.`);
    const s = R({ type: "enum", values: ["exact", "contains"] }, t.match, `${e}.match`);
    s && n.push(s);
  }
  if (t.all !== void 0 && t.all !== !0 && n.push(`${e}.all must be true when given.`), t.groupId !== void 0 && (typeof t.groupId != "string" || !t.groupId) && n.push(`${e}.groupId must be a group id.`), t.within !== void 0) {
    const s = t.within;
    M(s) && Object.keys(s).every((i) => ["x", "y", "width", "height"].includes(i)) && ["x", "y", "width", "height"].every((i) => typeof s[i] == "number" && Number.isFinite(s[i])) && s.width > 0 && s.height > 0 || n.push(`${e}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function In() {
  return {
    type: "object",
    additionalProperties: !1,
    description: 'Name notes one way: ids, text (the whole text, ignoring case and extra spaces; match: "contains" to search), within a rectangle, groupId, or all: true. A text selector matching several notes also needs all: true.',
    properties: {
      ids: { type: "array", minItems: 1, items: { type: "string" } },
      text: { type: "string" },
      match: { type: "string", enum: ["exact", "contains"] },
      all: { type: "boolean", enum: [!0] },
      within: {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y", "width", "height"],
        properties: { x: { type: "number" }, y: { type: "number" }, width: { type: "number" }, height: { type: "number" } }
      },
      groupId: { type: "string" }
    }
  };
}
const En = ["youtube", "vimeo", "loom", "gamma"], As = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
  gamma: "Gamma"
}), Is = Object.freeze(["youtube", "vimeo", "loom"]), Es = (t) => Is.includes(t), ri = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com",
  "https://gamma.app"
]), Ts = Object.freeze({ width: 320, height: 180 }), Ms = Object.freeze({ width: 640, height: 360 }), Ns = (t) => t === "gamma" ? Ms : Ts, Z = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), Tn = /^[A-Za-z0-9_-]{11}$/, me = /^\d{1,12}$/, ge = /^[0-9a-f]{6,20}$/i, Mn = /^[0-9a-f]{32}$/i, Nn = /^[a-z0-9]{8,40}$/, Ps = /^[A-Za-z0-9-]{1,200}$/, Ls = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), js = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), Cs = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]), Rs = /* @__PURE__ */ new Set(["gamma.app", "www.gamma.app"]);
function _e(t) {
  if (!t) return;
  const e = String(t).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(e)) n = Number(e);
  else {
    const o = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(e);
    if (!o || !o[0]) return;
    n = Number(o[1] || 0) * 3600 + Number(o[2] || 0) * 60 + Number(o[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= Z.startSeconds ? n : void 0;
}
function Ae(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function zs(t) {
  const e = Ae(t), n = t.pathname.split("/").filter(Boolean);
  let o;
  if (e === "youtu.be" ? o = n[0] : n[0] === "watch" ? o = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (o = n[1]), !o || !Tn.test(o)) return null;
  const s = _e(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: o, url: `https://www.youtube.com/watch?v=${o}`, ...s ? { start: s } : {} };
}
function Ds(t) {
  const e = Ae(t), n = t.pathname.split("/").filter(Boolean);
  let o, s;
  if (e === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    o = n[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const i = n.findIndex((m) => me.test(m));
    if (i < 0) return null;
    o = n[i];
    const l = n[i + 1];
    l && ge.test(l) && (s = l);
  }
  if (!o || !me.test(o)) return null;
  s !== void 0 && !ge.test(s) && (s = void 0);
  const r = _e((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: o,
    url: s ? `https://vimeo.com/${o}/${s}` : `https://vimeo.com/${o}`,
    ...s ? { hash: s } : {},
    ...r ? { start: r } : {}
  };
}
function Ys(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(e[0])) return null;
  const n = e[1] ? e[1].split("-").pop() : void 0;
  if (!n || !Mn.test(n)) return null;
  const o = n.toLowerCase(), s = _e(t.searchParams.get("t"));
  return { provider: "loom", id: o, url: `https://www.loom.com/share/${o}`, ...s ? { start: s } : {} };
}
function Fs(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (e.length !== 2 || !["docs", "public", "embed"].includes(e[0])) return null;
  const n = e[1];
  if (!Ps.test(n)) return null;
  const o = e[0] === "embed" ? n : n.split("-").pop();
  if (!o || !Nn.test(o)) return null;
  const s = e[0] === "embed" ? "" : n.slice(0, n.length - o.length).replace(/-+$/, "");
  return { provider: "gamma", id: o, url: `https://gamma.app/docs/${s ? `${s}-` : ""}${o}` };
}
function Pn(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > Z.urlLength || /\s/.test(e)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(e) ? e : `https://${e}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const o = Ae(n);
  return Ls.has(o) ? zs(n) : js.has(o) ? Ds(n) : Cs.has(o) ? Ys(n) : Rs.has(o) ? Fs(n) : null;
}
const ii = (t) => Pn(t) !== null;
function ai(t, { play: e = !1 } = {}) {
  const n = e ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!Tn.test(t.id)) return null;
      const o = new URLSearchParams({ autoplay: n, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && o.set("start", String(t.start)), `https://www.youtube-nocookie.com/embed/${t.id}?${o}`;
    }
    case "vimeo": {
      if (!me.test(t.id)) return null;
      const o = new URLSearchParams({ autoplay: n, dnt: "1" });
      return t.hash && ge.test(t.hash) && o.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${o}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!Mn.test(t.id)) return null;
      const o = new URLSearchParams({ autoplay: n, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && o.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${o}`;
    }
    case "gamma":
      return Nn.test(t.id) ? `https://gamma.app/embed/${t.id}` : null;
    default:
      return null;
  }
}
const Gs = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, Ue = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0, We = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 && t <= 1e4 ? Math.round(t) : void 0;
function Ln(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the video's url." };
  const e = t, n = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], o = Object.keys(e).filter((g) => !n.includes(g));
  if (o.length) return { ok: !1, message: `has fields it does not take: ${o.join(", ")}.` };
  const s = Pn(e.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address, or a gamma's address (gamma.app/docs/...)." };
  if (e.provider !== void 0 && e.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (e.id !== void 0 && e.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (e.poster !== void 0 && (typeof e.poster != "string" || e.poster.length > Z.urlLength || !Gs.test(e.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const r = e.start === void 0 ? s.start : Number.isSafeInteger(e.start) && e.start > 0 && e.start <= Z.startSeconds ? e.start : NaN;
  if (Number.isNaN(r)) return { ok: !1, message: `start must be whole seconds from 1 to ${Z.startSeconds}.` };
  const i = Ue(e.title, Z.titleLength), l = Ue(e.author, Z.authorLength), m = We(e.posterWidth), p = We(e.posterHeight);
  return {
    ok: !0,
    media: {
      ...s,
      ...r ? { start: r } : {},
      ...i ? { title: i } : {},
      ...l ? { author: l } : {},
      ...typeof e.poster == "string" ? { poster: e.poster } : {},
      ...m && p ? { posterWidth: m, posterHeight: p } : {}
    }
  };
}
function Bs(t, e) {
  t.media = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover";
  const n = e.provider === "gamma" ? "#22163f" : "#111418";
  t.backgroundColor = n, t.borderColor = n, t.showTextTab = !1, e.poster ? (t.image = e.poster, t.imageOrigWidth = e.posterWidth || 480, t.imageOrigHeight = e.posterHeight || 360) : delete t.image;
}
function qs(t) {
  const e = t?.media;
  return !e || typeof e != "object" || !En.includes(e.provider) ? null : {
    provider: e.provider,
    url: e.url,
    ...e.title ? { title: e.title } : {},
    ...e.author ? { author: e.author } : {},
    ...e.start ? { start: e.start } : {},
    ...e.poster ? { poster: e.poster } : {}
  };
}
function ci(t) {
  if (!t || !En.includes(t.provider)) return "Video";
  const e = As[t.provider];
  return Es(t.provider) ? t.title ? `Video: ${t.title} (${e})` : `${e} video` : t.title ? `${e}: ${t.title}` : e;
}
const rt = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), Us = 320, Ws = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, St = (t) => typeof t == "number" && Number.isFinite(t) && t >= 1 && t <= rt.dimension ? Math.round(t) : void 0, Xs = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0;
function jn(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const e = t, n = Object.keys(e).filter((i) => !["url", "width", "height", "alt"].includes(i));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof e.url != "string" || e.url.length > rt.urlLength || !Ws.test(e.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const o = St(e.width), s = St(e.height);
  if (!o || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${rt.dimension}.` };
  if (e.alt !== void 0 && (typeof e.alt != "string" || e.alt.length > rt.altLength))
    return { ok: !1, message: `alt must be text of at most ${rt.altLength} characters.` };
  const r = Xs(e.alt, rt.altLength);
  return { ok: !0, photo: { url: e.url, width: o, height: s, ...r ? { alt: r } : {} } };
}
function Hs(t, e) {
  const n = St(t) ?? 1, o = St(e) ?? 1, s = Us / Math.max(n, o);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(o * s)) };
}
function Ks(t, e) {
  t.photo = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.image = e.url, t.imageOrigWidth = e.width, t.imageOrigHeight = e.height, t.imageFit = "cover", t.showTextTab = !1;
}
function Vs(t) {
  const e = t?.photo;
  if (!e || typeof e != "object" || typeof t.image != "string" || !t.image) return null;
  const n = St(e.width), o = St(e.height);
  return !n || !o ? null : { url: t.image, width: n, height: o, ...typeof e.alt == "string" && e.alt ? { alt: e.alt } : {} };
}
const Cn = ["pen", "highlighter"];
function Ie(t) {
  const e = t?.ink;
  return !!e && typeof e == "object" && Array.isArray(e.points) && Cn.includes(e.tool);
}
const V = Object.freeze({ points: 2e3, minSize: 1, maxSize: 64, coordinate: 1e6 }), Mt = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 }), Js = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, X = (t, e = 1) => {
  const n = 10 ** e;
  return Math.round(t * n) / n;
}, mt = (t) => typeof t == "number" && Number.isFinite(t);
function Rn(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the stroke's points." };
  const e = t, n = Object.keys(e).filter((p) => !["points", "tool", "color", "size"].includes(p));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  const o = e.tool === void 0 ? "pen" : e.tool;
  if (!Cn.includes(o)) return { ok: !1, message: "tool must be pen or highlighter." };
  const s = e.color === void 0 ? Mt.color : e.color;
  if (typeof s != "string" || !Js.test(s)) return { ok: !1, message: "color must be a hex color such as #1f2937." };
  const r = o === "highlighter" ? Mt.highlighterSize : Mt.penSize, i = e.size === void 0 ? r : e.size;
  if (!mt(i) || i < V.minSize || i > V.maxSize)
    return { ok: !1, message: `size must be a number from ${V.minSize} to ${V.maxSize}.` };
  const l = e.points;
  if (!Array.isArray(l) || l.length < 1 || l.length > V.points)
    return { ok: !1, message: `points must be a list of 1 to ${V.points} points, each [x, y] or [x, y, pressure].` };
  const m = [];
  for (const p of l) {
    if (!Array.isArray(p) || p.length < 2 || p.length > 3 || !p.every(mt))
      return { ok: !1, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [g, a, c = 0.5] = p;
    if (Math.abs(g) > V.coordinate || Math.abs(a) > V.coordinate)
      return { ok: !1, message: `each point must lie within ${V.coordinate} of the origin.` };
    if (c < 0 || c > 1) return { ok: !1, message: "pressure must be from 0 to 1." };
    m.push([g, a, c]);
  }
  return { ok: !0, ink: { tool: o, color: s.toLowerCase(), size: i, points: m } };
}
function Kt(t, e = 1) {
  if (t.length <= 2) return t.slice();
  const n = [t[0]];
  for (let o = 1; o < t.length - 1; o += 1) {
    const s = n[n.length - 1];
    Math.hypot(t[o][0] - s[0], t[o][1] - s[1]) >= e && n.push(t[o]);
  }
  return n.push(t[t.length - 1]), n;
}
const zt = (t, e, n) => t === "highlighter" ? e / 2 : Math.max(0.5, e / 2 * (0.5 + n));
function Zs(t) {
  return t.length < 3 ? t : t.map((e, n) => {
    if (n === 0 || n === t.length - 1) return e;
    const o = t[n - 1], s = t[n + 1];
    return [(o[0] + 2 * e[0] + s[0]) / 4, (o[1] + 2 * e[1] + s[1]) / 4, e[2]];
  });
}
function Qs(t, e, n = "pen") {
  const o = Zs(Kt(t, Math.max(0.5, e / 8))), s = (x, k, f, b, $ = 8) => Array.from({ length: $ + 1 }, (_, I) => {
    const h = b + Math.PI * I / $;
    return [x + Math.cos(h) * f, k + Math.sin(h) * f];
  }), r = o[0], i = o[o.length - 1];
  if (o.length < 2 || o.every((x) => Math.hypot(x[0] - r[0], x[1] - r[1]) < 0.5)) {
    const x = zt(n, e, r[2]);
    return [...s(r[0], r[1], x, 0, 12), ...s(r[0], r[1], x, Math.PI, 12).slice(1, -1)];
  }
  const l = [], m = [];
  o.forEach((x, k) => {
    const f = o[Math.max(0, k - 1)], b = o[Math.min(o.length - 1, k + 1)];
    let $ = b[0] - f[0], _ = b[1] - f[1];
    const I = Math.hypot($, _) || 1;
    $ /= I, _ /= I;
    const h = zt(n, e, x[2]);
    l.push([x[0] - _ * h, x[1] + $ * h]), m.push([x[0] + _ * h, x[1] - $ * h]);
  });
  const p = (x, k) => Math.atan2(k[1] - x[1], k[0] - x[0]), g = p(o[o.length - 2], i) + Math.PI / 2, a = p(o[1], r) + Math.PI / 2, c = s(i[0], i[1], zt(n, e, i[2]), g).slice(1, -1), d = s(r[0], r[1], zt(n, e, r[2]), a).slice(1, -1);
  return [...l, ...c, ...m.reverse(), ...d];
}
function Xe(t, e = 0, n = 0) {
  const o = t.length;
  if (o < 3) return "";
  const s = (p) => t[(p + o) % o], r = (p, g) => [(p[0] + g[0]) / 2 - e, (p[1] + g[1]) / 2 - n], i = (p) => `${X(p, 2)}`, l = r(s(0), s(1)), m = [`M${i(l[0])} ${i(l[1])}`];
  for (let p = 1; p <= o; p += 1) {
    const g = s(p), a = r(s(p), s(p + 1));
    m.push(`Q${i(g[0] - e)} ${i(g[1] - n)} ${i(a[0])} ${i(a[1])}`);
  }
  return m.join("") + "Z";
}
function tr(t) {
  let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
  for (const [r, i] of t)
    r < e && (e = r), i < n && (n = i), r > o && (o = r), i > s && (s = i);
  return { x: e, y: n, width: Math.max(o - e, 1), height: Math.max(s - n, 1) };
}
function zn(t) {
  const e = Kt(t.points, 0.5), n = Qs(e, t.size, t.tool), o = Zn(Xe(n)), s = X(o.x, 2), r = X(o.y, 2), i = X(Math.max(o.width, 1), 2), l = X(Math.max(o.height, 1), 2), m = { x: s, y: r, width: i, height: l };
  return er(m, t, { x: s, y: r, width: i, height: l }, Xe(n, s, r)), { x: s, y: r, width: i, height: l, options: m };
}
function er(t, e, n, o) {
  const s = [];
  for (const [r, i, l] of Kt(e.points, 0.5)) s.push(X(r - n.x), X(i - n.y), X(l, 2));
  t.ink = { tool: e.tool, size: e.size, points: s, w: n.width, h: n.height }, t.text = "", t.shape = "custom", t.shapeHint = "custom", t.vectorPath = o, t.fillRule = "nonzero", t.textBox = null, t.backgroundColor = e.color, t.borderWidth = 0, t.borderColor = e.color, t.borderOpacity = 0, t.opacity = e.tool === "highlighter" ? Mt.highlighterOpacity : 1, t.filters = { vect: null, text: null }, t.showTextTab = !1, t.showShapeTab = !1, t.showAITab = !1, t.showImageTab = !1;
}
function Dn(t) {
  if (!Ie(t)) return null;
  const e = t.ink, n = mt(e.w) && e.w > 0 && mt(t.width) ? t.width / e.w : 1, o = mt(e.h) && e.h > 0 && mt(t.height) ? t.height / e.h : 1, s = Number(t.xPos ?? t.x ?? 0) || 0, r = Number(t.yPos ?? t.y ?? 0) || 0, i = [];
  for (let l = 0; l + 2 < e.points.length; l += 3) {
    const m = mt(e.points[l + 2]) ? e.points[l + 2] : 0.5;
    i.push([X(s + e.points[l] * n), X(r + e.points[l + 1] * o), m]);
  }
  return { tool: e.tool, color: typeof t.backgroundColor == "string" ? t.backgroundColor : Mt.color, size: e.size, points: i };
}
function nr(t) {
  const e = Kt(t, 1);
  if (e.length < 2) return null;
  const n = e.map((h) => [h[0], h[1]]), o = tr(n), s = Math.hypot(o.width, o.height);
  if (s < 12) return null;
  let r = 0;
  for (let h = 1; h < n.length; h += 1) r += Math.hypot(n[h][0] - n[h - 1][0], n[h][1] - n[h - 1][1]);
  const i = n[0], l = n[n.length - 1], m = Math.hypot(l[0] - i[0], l[1] - i[1]);
  if (m >= 0.92 * r) return { shape: "line", ...o, from: i, to: l };
  if (m > Math.max(0.25 * s, 24) || n.length < 8) return null;
  const p = 2 * (o.width + o.height);
  if (r > 1.6 * p) return null;
  const g = r / 48, a = [[n[0][0], n[0][1]]];
  let c = 0;
  for (let h = 1; h < n.length; h += 1) {
    let [u, y] = n[h - 1];
    const [w, v] = n[h];
    let A = Math.hypot(w - u, v - y);
    for (; A > 0 && c + A >= g; ) {
      const E = (g - c) / A;
      u += (w - u) * E, y += (v - y) * E, a.push([u, y]), A = Math.hypot(w - u, v - y), c = 0;
    }
    c += A;
  }
  const d = a.length;
  if (d < 8) return null;
  const x = [], k = Math.max(2, Math.round(d / 16));
  for (let h = 0; h < d; h += 1) {
    const u = a[(h - k + d) % d], y = a[h], w = a[(h + k) % d], v = [y[0] - u[0], y[1] - u[1]], A = [w[0] - y[0], w[1] - y[1]], E = v[0] * A[0] + v[1] * A[1];
    Math.acos(Math.max(-1, Math.min(1, E / ((Math.hypot(v[0], v[1]) || 1) * (Math.hypot(A[0], A[1]) || 1))))) > 0.95 && x.push(h);
  }
  const f = [];
  x.forEach((h, u) => {
    (u === 0 || h - x[u - 1] > k) && f.push(h);
  }), f.length > 1 && f[0] + d - f[f.length - 1] <= k && f.pop();
  const b = f.length;
  let $ = 0;
  for (let h = 0; h < d; h += 1) {
    const [u, y] = a[h], [w, v] = a[(h + 1) % d];
    $ += u * v - w * y;
  }
  const _ = Math.abs($) / 2 / (o.width * o.height), I = (h) => ({ shape: h, ...o });
  return b <= 1 && _ > 0.62 && _ < 0.92 ? I("ellipse") : b === 3 && _ < 0.7 ? I("triangle") : b === 4 && _ < 0.7 && f.filter((u) => {
    const [y, w] = a[u], v = o.x + o.width / 2, A = o.y + o.height / 2;
    return Math.abs(y - v) < o.width * 0.2 || Math.abs(w - A) < o.height * 0.2;
  }).length >= 3 ? I("diamond") : b >= 3 && b <= 5 && _ >= 0.78 ? I("rectangle") : b <= 2 && _ > 0.62 && _ < 0.92 ? I("ellipse") : null;
}
function or(t) {
  const e = Dn(t);
  if (!e || e.tool !== "pen") return null;
  const n = nr(e.points);
  if (!n) return null;
  const o = typeof t.groupId == "string" && t.groupId ? { groupId: t.groupId } : {};
  if (n.shape === "line") {
    const i = e.points.reduce((m, p) => m + p[2], 0) / e.points.length;
    return { ...zn({ tool: "pen", color: e.color, size: e.size, points: [[...n.from, i], [...n.to, i]] }).options, ...o };
  }
  const s = Math.max(20, X(n.width)), r = Math.max(20, X(n.height));
  return {
    ...o,
    x: X(n.x + (n.width - s) / 2),
    y: X(n.y + (n.height - r) / 2),
    width: s,
    height: r,
    text: "",
    shape: n.shape,
    vectorPath: n.shape,
    shapeHint: n.shape,
    backgroundColor: "#ffffff",
    borderColor: e.color,
    borderWidth: Math.min(8, Math.max(1, Math.round(e.size / 2))),
    borderOpacity: 1,
    borderStyle: "solid",
    opacity: 1,
    fontFamily: "Manrope",
    fontSize: 20,
    fontColor: "#000000",
    foregroundColor: "#000000",
    textXAlign: "middle",
    textYAlign: "middle",
    lineColor: e.color,
    lineWidth: 3,
    filters: { vect: null, text: null },
    animations: { vect: null, text: null }
  };
}
const sr = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, Yn = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function It(t, e, n, o, s, { required: r = !0, plural: i = `${o}s` } = {}) {
  const l = [];
  if (t === void 0 && !r) return l;
  if (!M(t) || r && !Object.keys(t).length)
    return [r ? `${n} requires at least one ${o}.` : `${n} ${i} must be an object.`];
  const m = Object.keys(t).filter((p) => !e.includes(p));
  m.length && l.push(`${n} contains unsupported ${i}: ${m.join(", ")}.`);
  for (const [p, g] of Object.entries(t))
    e.includes(p) && s(p, g, l);
  return l;
}
function He(t, e) {
  return (n, o, s) => {
    const r = Lt[n]?.spec ?? C[n].spec(t), i = R(r, o, `${e} ${n}`);
    i && s.push(i);
  };
}
function Ke(t) {
  return (e, n, o) => {
    const s = R(ut[e].spec, n, `${t} ${e}`);
    s && o.push(s);
  };
}
function nt(t) {
  return Array.isArray(t) && t.length > 0 && t.every((e) => typeof e == "string" && e.length > 0);
}
function rr(t, e = {}) {
  const n = Xt(e), o = Ht(e), s = e.userMessage || "";
  if (!M(t)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const r = [];
  for (const a of Object.keys(t))
    a !== "message" && a !== "operations" && r.push(`The plan has an unknown field: ${a}.`);
  (typeof t.message != "string" || !t.message.trim()) && r.push("A natural completion message is required."), !Array.isArray(t.operations) || t.operations.length === 0 ? r.push("At least one slate operation is required.") : t.operations.length > o.operationsPerPlan && r.push(`A plan cannot contain more than ${o.operationsPerPlan} operations.`);
  const i = !!e.existingNodeIds?.length, l = new Set((e.existingNodeIds || []).filter(Boolean)), m = !!e.existingConnectionIds?.length, p = new Set((e.existingConnectionIds || []).filter(Boolean)), g = (a, c) => {
    i && M(a) && Array.isArray(a.ids) && a.ids.some((d) => !l.has(d)) && r.push(`${c} references notes that are not in the slate.`);
  };
  return (Array.isArray(t.operations) ? t.operations : []).forEach((a, c) => {
    const d = `Operation ${c + 1}`;
    if (!M(a) || !Ot.includes(a.kind)) {
      r.push(`${d} has an unsupported kind.`);
      return;
    }
    const x = Wt[a.kind], k = Object.keys(a).filter((f) => !x.includes(f));
    for (const f of k) r.push(`${d} has an unknown field: ${f}.`);
    switch (a.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(a.count) || a.count < 1 || a.count > o.notesPerAdd) && r.push(`${d} count must be an integer from 1 to ${o.notesPerAdd}.`), a.preset !== void 0) {
          const h = R({ type: "enum", values: $e }, a.preset, `${d} preset`);
          h && r.push(h);
        }
        const f = M(a.placement) && a.placement.connect === !0, b = a.media !== void 0;
        if (b) {
          const h = Ln(a.media);
          h.ok || r.push(`${d} media ${h.message}`), a.count !== 1 && r.push(`${d} adds one media note at a time (count 1).`);
          for (const u of ["shape", "preset", "text"])
            a[u] !== void 0 && r.push(`${d} is a media note, so it takes no ${u}.`);
          f && r.push(`${d} is a media note, so it cannot copy and connect from another note.`);
        }
        const $ = a.photo !== void 0;
        if ($) {
          const h = jn(a.photo);
          h.ok || r.push(`${d} photo ${h.message}`), a.count !== 1 && r.push(`${d} adds one photo note at a time (count 1).`);
          for (const u of ["shape", "preset", "text", "media"])
            a[u] !== void 0 && r.push(`${d} is a photo note, so it takes no ${u}.`);
          f && r.push(`${d} is a photo note, so it cannot copy and connect from another note.`);
        }
        const _ = a.ink !== void 0;
        if (_) {
          const h = Rn(a.ink);
          h.ok || r.push(`${d} ink ${h.message}`), a.count !== 1 && r.push(`${d} adds one ink stroke at a time (count 1).`);
          for (const u of ["shape", "preset", "text", "media", "photo", "x", "y", "width", "height", "placement", "style"])
            a[u] !== void 0 && r.push(`${d} is an ink stroke, so it takes no ${u}.`);
        }
        if (!b && !$ && !_ && (a.shape !== void 0 || a.preset === void 0 && !f)) {
          const h = R(C.shape.spec(n), a.shape, `${d} shape`);
          h && r.push(h);
        }
        for (const h of ["text", "width", "height"]) {
          if (a[h] === void 0) continue;
          const u = R(C[h].spec(n), a[h], `${d} ${h}`);
          u && r.push(u);
        }
        a.x === void 0 != (a.y === void 0) && r.push(`${d} needs both x and y, or neither.`);
        for (const h of ["x", "y"]) {
          if (a[h] === void 0) continue;
          const u = R(C[h].spec(n), a[h], `${d} ${h}`);
          u && r.push(u);
        }
        a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different note ids.`) : a.ids.some((h) => !Qt.test(h)) ? r.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(a.count) && a.ids.length > a.count && r.push(`${d} has more ids than notes to add.`));
        const I = a.placement;
        if (I !== void 0)
          if (!M(I))
            r.push(`${d} placement must be an object.`);
          else {
            const h = a.x !== void 0 ? ["arrangement", "gap", ...I.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const u of Object.keys(I))
              h.includes(u) || r.push(
                a.x !== void 0 && ["relativeTo", "direction", "connect"].includes(u) ? `${d} gives x and y, so placement cannot also give ${u}.` : `${d} placement has an unknown field: ${u}.`
              );
            I.connect !== void 0 && (typeof I.connect != "boolean" ? r.push(`${d} placement.connect must be true or false.`) : I.connect && (I.relativeTo === void 0 && r.push(`${d} placement.connect needs relativeTo, the note to copy and connect from.`), I.direction === "center" && r.push(`${d} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), I.relativeTo !== void 0 && typeof I.relativeTo != "string" ? r.push(`${d} placement.relativeTo must be a note id.`) : I.relativeTo && i && !l.has(I.relativeTo) && r.push(`${d} references a note that is not in the slate.`);
            for (const [u, y] of [["direction", mn], ["arrangement", gn]]) {
              if (I[u] === void 0) continue;
              const w = R({ type: "enum", values: y }, I[u], `${d} placement.${u}`);
              w && r.push(w);
            }
            if (I.gap !== void 0) {
              const u = R({ type: "number", min: 0, max: 2e3 }, I.gap, `${d} placement.gap`);
              u && r.push(u);
            }
          }
        r.push(...It(a.style, xe, d, "node style", He(n, d), { required: !1 })), nt(a.ids) && a.ids.forEach((h) => l.add(h));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const f = ft(a.target, `${d} target`);
        if (r.push(...f), f.length || g(a.target, d), a.kind === "update_nodes" && r.push(...It(a.changes, Zo, d, "node change", He(n, d), { plural: "changes" })), a.kind === "delete_nodes" && M(a.target) && a.target.all === !0 && Object.keys(a.target).length === 1 && !Yn.test(s) && r.push(`${d} cannot delete every note without an explicit request.`), a.kind === "arrange_nodes") {
          const b = R({ type: "enum", values: ke }, a.layout, `${d} layout`);
          if (b && r.push(b), a.gap !== void 0) {
            const $ = R({ type: "number", min: 0, max: 2e3 }, a.gap, `${d} gap`);
            $ && r.push($);
          }
        }
        return;
      }
      case "tidy_ink": {
        const f = ft(a.target, `${d} target`);
        r.push(...f), f.length || g(a.target, d), a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different note ids.`) : a.ids.some((b) => !Qt.test(b)) ? r.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : a.ids.forEach((b) => l.add(b)));
        return;
      }
      case "duplicate_nodes": {
        const f = ft(a.target, `${d} target`);
        if (r.push(...f), f.length || g(a.target, d), a.offset !== void 0) {
          const b = R({ type: "point" }, a.offset, `${d} offset`);
          b && r.push(b);
        }
        a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different note ids.`) : a.ids.some((b) => !Qt.test(b)) ? r.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : M(a.target) && nt(a.target.ids) && a.ids.length > a.target.ids.length && r.push(`${d} has more ids than notes to copy.`)), nt(a.ids) && a.ids.forEach((b) => l.add(b));
        return;
      }
      case "connect_nodes": {
        const f = ft(a.from, `${d} from`);
        if (r.push(...f), f.length || g(a.from, d), M(a.to) && a.to.point !== void 0) {
          Object.keys(a.to).length !== 1 && r.push(`${d} to must be a note selector or {point}, not both.`);
          const _ = R({ type: "point" }, a.to.point, `${d} to.point`);
          _ && r.push(_);
        } else {
          const _ = ft(a.to, `${d} to`);
          r.push(..._), _.length || g(a.to, d);
        }
        a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different connector ids.`) : a.ids.some((_) => _.length > Fe) && r.push(`${d} connector ids can be at most ${Fe} characters.`)), r.push(...It(a.style, ve, d, "connection style", Ke(d), { required: !1 })), nt(a.ids) && a.ids.forEach((_) => p.add(_));
        const b = a.from?.ids, $ = a.to?.ids;
        nt(b) && nt($) && b.forEach((_) => $.forEach((I) => p.add(`${_}->${I}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const f = a.connectionIds !== void 0, b = a.from !== void 0 || a.to !== void 0;
        if (f && b && r.push(`${d} names connectors by connectionIds or by from and to, not both.`), !f && !b && r.push(`${d} requires connectionIds or both from and to note selectors.`), f && (nt(a.connectionIds) ? m && a.connectionIds.some(($) => !p.has($)) && r.push(`${d} references connectors that are not in the slate.`) : r.push(`${d} connectionIds must be a list of connector ids.`)), b)
          for (const $ of ["from", "to"]) {
            const _ = ft(a[$], `${d} ${$}`);
            r.push(..._), _.length || g(a[$], d);
          }
        if (a.kind === "update_connections") {
          r.push(...It(a.changes, Object.keys(ut), d, "connection change", Ke(d)));
          const $ = M(a.changes) ? a.changes : {};
          $.toNote !== void 0 && $.toPoint !== void 0 && r.push(`${d} moves the far end with toNote or toPoint, not both.`), $.fromNote !== void 0 && $.fromPoint !== void 0 && r.push(`${d} moves the starting end with fromNote or fromPoint, not both.`), $.ends !== void 0 && ($.fromEnd !== void 0 || $.toEnd !== void 0) && r.push(`${d} sets ends, or fromEnd and toEnd, not both.`), $.toPoint !== void 0 && $.toEnd !== void 0 && r.push(`${d} cannot pin a far end it leaves free (toPoint with toEnd).`), $.fromPoint !== void 0 && ($.toPoint !== void 0 || $.fromEnd !== void 0) && r.push(`${d} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        r.push(
          ...It(a.changes, Object.keys($t), d, "slate change", (f, b, $) => {
            if (f === "background") {
              $.push(...Sn(b, `${d} background`));
              return;
            }
            if (f === "style") {
              $.push(...ys(b, `${d} style`, n.fonts));
              return;
            }
            const _ = R($t[f].spec, b, `${d} ${f}`);
            _ && $.push(_);
          })
        ), M(a.changes) && a.changes.background !== void 0 && !sr.test(s) && r.push(`${d} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: r.length === 0, errors: r };
}
const S = (t) => t.options.id, J = (t, e) => C[e].read(t.options), Q = (t) => ({
  x: J(t, "x"),
  y: J(t, "y"),
  width: Number(t.options.width ?? 120),
  height: Number(t.options.height ?? 80)
}), ht = (t) => !!t.targetPoint || `${t.childId || ""}`.startsWith(Nt), Tt = (t, e) => `${t}->${e}`;
function qt(t) {
  return JSON.parse(JSON.stringify(t ?? null));
}
function Vt(t) {
  const e = t?.nodes && !Array.isArray(t.nodes), n = e ? t.v2 ?? t : null, o = e ? {
    options: qt(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => ir(s?.v2 ?? s))
  } : qt(t || {});
  return o.options || (o.options = {}), o.nodes = (Array.isArray(o.nodes) ? o.nodes : []).map((s) => {
    const r = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return r.options.relationships && delete r.options.relationships, r.relationships = { ...r.relationships || {}, associations: [...r.relationships?.associations || []] }, r.relationships.associations.forEach((i) => {
      i.parentId || (i.parentId = r.options.id), i.id || (i.id = Tt(i.parentId, i.childId));
    }), r;
  }), o;
}
function ir(t) {
  const e = qt(t.options || {});
  e.x !== void 0 && (e.xPos = e.x, delete e.x), e.y !== void 0 && (e.yPos = e.y, delete e.y), e.fontColor !== void 0 && e.foregroundColor === void 0 && (e.foregroundColor = e.fontColor);
  const n = typeof t.getRotation == "function" ? t.getRotation() : void 0;
  typeof n == "number" && (e.rotate = { ...e.rotate || {}, rotationAngle: n });
  const o = t.relationships, s = typeof o?.getAssociations == "function" ? o.getAssociations() : Array.from(o?.associations || []);
  return {
    options: e,
    relationships: {
      associations: s.map(({ parent: r, child: i, ...l }) => qt(l))
    }
  };
}
function ct(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const o of t.nodes)
    for (const s of o.relationships.associations)
      e.has(s.id) || (e.add(s.id), n.push({ node: o, association: s }));
  return n;
}
const ee = (t) => `${t ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function st(t, e, n) {
  const o = t.nodes;
  if (e.ids)
    return e.ids.map((s) => o.find((r) => S(r) === s)).filter(Boolean);
  if (e.text !== void 0) {
    const s = ee(e.text), r = o.filter(
      (i) => e.match === "contains" ? ee(i.options.text).includes(s) : ee(i.options.text) === s
    );
    if (r.length > 1 && e.all !== !0)
      throw new F(
        "ambiguous_selector",
        400,
        `${n} "${e.text}" matches ${r.length} notes (${r.map(S).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: r.map((i) => ({ id: S(i), text: i.options.text ?? "" })) }
      );
    return r;
  }
  if (e.within) {
    const s = e.within;
    return o.filter((r) => {
      const i = Q(r);
      return i.x >= s.x && i.y >= s.y && i.x + i.width <= s.x + s.width && i.y + i.height <= s.y + s.height;
    });
  }
  return e.groupId !== void 0 ? o.filter((s) => s.options.groupId === e.groupId) : e.all === !0 ? [...o] : [];
}
const kt = (t) => Math.round(t * 1e4) / 1e4, Ve = (t) => Math.max(0, Math.min(1, t));
function ar(t) {
  const e = Ve(t.x), n = Ve(t.y), o = [e, 1 - e, n, 1 - n], s = Math.min(...o);
  return s === o[0] ? { x: 0, y: kt(n) } : s === o[1] ? { x: 1, y: kt(n) } : s === o[2] ? { x: kt(e), y: 0 } : { x: kt(e), y: 1 };
}
function cr(t) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[t];
}
function Fn(t, e, n) {
  if (!n) return { ...t };
  const o = n * Math.PI / 180, s = t.x - e.x, r = t.y - e.y;
  return { x: e.x + s * Math.cos(o) - r * Math.sin(o), y: e.y + s * Math.sin(o) + r * Math.cos(o) };
}
function dr(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, o = Fn(e, n, -(t.rotation || 0));
  return { x: (o.x - t.x) / (t.width || 1), y: (o.y - t.y) / (t.height || 1) };
}
function lr(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, o = Fn({ x: t.x + e.x * t.width, y: t.y + e.y * t.height }, n, t.rotation || 0);
  return { x: kt(o.x), y: kt(o.y) };
}
function hr(t, e) {
  const n = dr(t, e), o = (n.x - 0.5) * (t.width || 1), s = (n.y - 0.5) * (t.height || 1);
  if (Math.abs(o) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const r = o !== 0 ? t.width / 2 / Math.abs(o) : 1 / 0, i = s !== 0 ? t.height / 2 / Math.abs(s) : 1 / 0, l = Math.min(r, i);
  return ar({ x: 0.5 + o * l / (t.width || 1), y: 0.5 + s * l / (t.height || 1) });
}
function ur(t) {
  const e = { ...t };
  return e.showParentArrow = t.showChildArrow !== !1, e.showChildArrow = !!t.showParentArrow, e.sourceAnchor = t.targetAnchor ?? null, e.targetAnchor = null, e;
}
const ne = (t) => ({ ...Q(t), rotation: Number(J(t, "rotationAngle")) || 0 }), pr = (t) => ({ x: t.x + t.width / 2, y: t.y + t.height / 2 });
function fr(t, e, n, o, s, r) {
  const i = (d) => t.nodes.find((x) => S(x) === d), l = (d) => {
    throw new F("invalid_operation_plan", 400, `${s} ${d}`);
  }, m = (d) => {
    throw new F("no_match", 409, `${s} names no note ${JSON.stringify(d)} on the slate.`);
  }, p = (d, x) => {
    d !== x && (d.relationships.associations = d.relationships.associations.filter((k) => k !== n), x.relationships.associations.push(n));
  };
  let g = e;
  if (o.toNote !== void 0) {
    const d = i(o.toNote) ?? m(o.toNote);
    n.childId = S(d), delete n.targetPoint, n.targetAnchor = null;
  } else o.toPoint !== void 0 && (ht(n) || (n.childId = `${Nt}${r()}`), n.targetPoint = { x: o.toPoint.x, y: o.toPoint.y }, n.targetAnchor = null);
  if (o.fromNote !== void 0) {
    const d = i(o.fromNote) ?? m(o.fromNote);
    n.parentId = S(d), n.sourceAnchor = null, p(g, d), g = d;
  } else if (o.fromPoint !== void 0) {
    ht(n) && l(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const d = i(n.childId) ?? m(n.childId), x = ur(n);
    for (const k of Object.keys(n)) delete n[k];
    Object.assign(n, x, {
      parentId: S(d),
      childId: `${Nt}${r()}`,
      targetPoint: { x: o.fromPoint.x, y: o.fromPoint.y }
    }), p(g, d), g = d;
  }
  n.parentId === n.childId && l(`cannot connect ${n.id} from a note to itself.`);
  const a = (d) => {
    if (d === "target" && ht(n)) return n.targetPoint;
    const x = i(d === "source" ? n.parentId : n.childId);
    if (!x) return null;
    const k = d === "source" ? n.sourceAnchor : n.targetAnchor;
    return k ? lr(ne(x), k) : pr(ne(x));
  }, c = (d, x, k) => {
    if (d === "target" && ht(n)) {
      k && l(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const f = d === "source" ? "sourceAnchor" : "targetAnchor";
    if (x === "follow") n[f] = null;
    else if (x !== "pinned") n[f] = cr(x);
    else if (!n[f]) {
      const b = i(d === "source" ? n.parentId : n.childId), $ = a(d === "source" ? "target" : "source");
      b && $ && (n[f] = hr(ne(b), $));
    }
  };
  return o.ends !== void 0 && (c("source", o.ends, !1), c("target", o.ends, !1)), o.fromEnd !== void 0 && c("source", o.fromEnd, !0), o.toEnd !== void 0 && c("target", o.toEnd, !0), g;
}
function mr(t) {
  return {
    fromEnd: t.sourceAnchor ? "pinned" : "follow",
    toEnd: ht(t) ? "free" : t.targetAnchor ? "pinned" : "follow"
  };
}
function Gn(t) {
  const { x: e, y: n, width: o, height: s } = t, r = t.rotationAngle || 0;
  if (!r) return { minX: e, minY: n, maxX: e + o, maxY: n + s };
  const i = e + o / 2, l = n + s / 2, m = r * Math.PI / 180, p = Math.cos(m), g = Math.sin(m);
  let a = 1 / 0, c = 1 / 0, d = -1 / 0, x = -1 / 0;
  for (const [f, b] of [[e, n], [e + o, n], [e + o, n + s], [e, n + s]]) {
    const $ = f - i, _ = b - l, I = i + $ * p - _ * g, h = l + $ * g + _ * p;
    a = Math.min(a, I), c = Math.min(c, h), d = Math.max(d, I), x = Math.max(x, h);
  }
  const k = (f) => Math.round(f * 1e6) / 1e6;
  return { minX: k(a), minY: k(c), maxX: k(d), maxY: k(x) };
}
function gr(t, e) {
  if (e.length < 2) return [];
  const n = e.map(Gn), o = Math.min(...n.map((p) => p.minX)), s = Math.max(...n.map((p) => p.maxX)), r = Math.min(...n.map((p) => p.minY)), i = Math.max(...n.map((p) => p.maxY)), l = (o + s) / 2, m = (r + i) / 2;
  return e.map((p, g) => {
    const a = n[g];
    let { x: c, y: d } = p;
    return t === "left" ? c += o - a.minX : t === "right" ? c += s - a.maxX : t === "centerH" ? c += l - (a.minX + a.maxX) / 2 : t === "top" ? d += r - a.minY : t === "bottom" ? d += i - a.maxY : t === "middle" && (d += m - (a.minY + a.maxY) / 2), { id: p.id, x: c, y: d };
  });
}
function yr(t, e) {
  if (e.length < 3) return [];
  const n = e.map((c, d) => ({ box: c, index: d, b: Gn(c) })), o = t === "horizontal", s = (c) => o ? c.b.minX : c.b.minY, r = (c) => o ? c.b.maxX - c.b.minX : c.b.maxY - c.b.minY, i = [...n].sort((c, d) => s(c) - s(d) || c.index - d.index), l = s(i[0]), p = (i.reduce((c, d) => Math.max(c, s(d) + r(d)), -1 / 0) - l - i.reduce((c, d) => c + r(d), 0)) / (i.length - 1), g = /* @__PURE__ */ new Map();
  let a = l;
  for (const c of i) {
    const d = a - s(c);
    g.set(c.index, {
      id: c.box.id,
      x: o ? c.box.x + d : c.box.x,
      y: o ? c.box.y : c.box.y + d
    }), a += r(c) + p;
  }
  return n.map((c) => g.get(c.index));
}
function Ut(t, e, n) {
  const o = Math.min(t.x + t.width + n - e.x, e.x + e.width + n - t.x), s = Math.min(t.y + t.height + n - e.y, e.y + e.height + n - t.y);
  return o > 0 && s > 0 ? { x: o, y: s } : null;
}
const br = 4e6;
function wr(t, e, { gap: n = 20 } = {}) {
  const o = t.map((g) => ({ ...g })), s = e.map((g) => ({ ...g })), r = (g, a, c, d, x) => {
    const k = g.x + g.width / 2 - (a.x + a.width / 2), f = g.y + g.height / 2 - (a.y + a.height / 2);
    c.y <= c.x ? g.y += (f > 0 || f === 0 && x > 0 ? 1 : -1) * c.y * d : g.x += (k > 0 || k === 0 && x > 0 ? 1 : -1) * c.x * d;
  }, i = Math.max(1, o.length * (s.length + o.length / 2)), l = Math.max(1, Math.min(1e3, Math.floor(br / i)));
  let m = !1;
  for (let g = 0; g < l; g += 1) {
    let a = !1;
    for (let c = 0; c < o.length; c += 1) {
      for (const d of s) {
        const x = Ut(o[c], d, n);
        x && (r(o[c], d, x, 1, 1), a = !0);
      }
      for (let d = c + 1; d < o.length; d += 1) {
        const x = Ut(o[c], o[d], n);
        x && (r(o[c], o[d], x, 0.5, -1), r(o[d], o[c], x, 0.5, 1), a = !0);
      }
    }
    if (!a) {
      m = !0;
      break;
    }
  }
  const p = (g) => Math.round(g * 100) / 100;
  for (const g of o)
    g.x = p(g.x), g.y = p(g.y);
  return m || xr(o, s, n), o.map(({ id: g, x: a, y: c }) => ({ id: g, x: a, y: c }));
}
function xr(t, e, n) {
  const o = [...e], s = [];
  for (const d of t)
    o.some((x) => Ut(d, x, n)) ? s.push(d) : o.push(d);
  if (!s.length) return;
  const r = Math.min(...t.map((d) => d.x)), i = o.length ? Math.max(...o.map((d) => d.y + d.height)) + n : Math.min(...t.map((d) => d.y)), l = o.length ? Math.max(...o.map((d) => d.x + d.width)) : r, m = s.reduce((d, x) => d + (x.width + n) * (x.height + n), 0), p = Math.max(l - r, Math.sqrt(m) * 1.5, ...s.map((d) => d.width));
  let g = r, a = i, c = 0;
  for (const d of s)
    g > r && g + d.width > r + p && (g = r, a += c + n, c = 0), d.x = g, d.y = a, g += d.width + n, c = Math.max(c, d.height);
}
function kr(t, e, { gap: n = 48, obstacles: o = [] } = {}) {
  if (!t.length) return [];
  const s = new Map(t.map((h) => [h.id, h])), r = new Map(t.map((h) => [h.id, []])), i = new Map(t.map((h) => [h.id, 0]));
  for (const [h, u] of e)
    !s.has(h) || !s.has(u) || h === u || (r.get(h).push(u), i.set(u, i.get(u) + 1));
  const l = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), p = [], g = (h) => {
    p.push(h), m.set(h, 0), l.set(h, []);
    const u = [h];
    for (; u.length; ) {
      const y = u.shift();
      for (const w of r.get(y))
        m.has(w) || (m.set(w, m.get(y) + 1), l.set(w, []), l.get(y).push(w), u.push(w));
    }
  };
  for (const h of t) i.get(h.id) === 0 && !m.has(h.id) && g(h.id);
  for (const h of t) m.has(h.id) || g(h.id);
  const a = [];
  for (const h of t) {
    const u = m.get(h.id);
    a[u] = Math.max(a[u] ?? 0, h.height);
  }
  const c = Math.min(...t.map((h) => h.x)), d = Math.min(...t.map((h) => h.y)), x = [];
  a.forEach((h, u) => {
    x[u] = u === 0 ? d : x[u - 1] + a[u - 1] + n;
  });
  const k = /* @__PURE__ */ new Map(), f = (h) => {
    const u = l.get(h), y = u.reduce((v, A) => v + f(A), 0) + n * Math.max(0, u.length - 1), w = Math.max(s.get(h).width, y);
    return k.set(h, w), w;
  }, b = /* @__PURE__ */ new Map(), $ = (h, u) => {
    const y = s.get(h), w = l.get(h), v = k.get(h), A = x[m.get(h)];
    if (!w.length) {
      b.set(h, { id: h, x: u + (v - y.width) / 2, y: A });
      return;
    }
    const E = w.reduce((P, Y) => P + k.get(Y), 0) + n * (w.length - 1);
    let N = u + (v - E) / 2;
    for (const P of w)
      $(P, N), N += k.get(P) + n;
    const D = b.get(w[0]), j = b.get(w[w.length - 1]), L = (D.x + s.get(w[0]).width / 2 + j.x + s.get(w[w.length - 1]).width / 2) / 2, O = Math.min(Math.max(L - y.width / 2, u), u + v - y.width);
    b.set(h, { id: h, x: O, y: A });
  };
  let _ = c;
  for (const h of p) {
    const u = f(h);
    $(h, _), _ += u + n;
  }
  const I = t.map((h) => b.get(h.id));
  return $r(t, I, o, n);
}
function $r(t, e, n, o) {
  if (!n.length) return e;
  let s = 0;
  for (let r = 0; r <= n.length; r += 1) {
    let i = 0;
    if (e.forEach((l, m) => {
      const p = { ...t[m], x: l.x, y: l.y + s };
      for (const g of n)
        Ut(p, g, o) && (i = Math.max(i, g.y + g.height + o - p.y));
    }), !i) break;
    s += i;
  }
  return s ? e.map((r) => ({ ...r, y: r.y + s })) : e;
}
function Sr() {
  const t = "abcdefghijklmnopqrstuvwxyz0123456789";
  let e = "";
  for (let n = 0; n < 12; n += 1) e += t[Math.floor(Math.random() * t.length)];
  return e;
}
function vr(t) {
  const e = (r) => {
    const i = (parseInt(r, 16) || 0) / 255;
    return i <= 0.03928 ? i / 12.92 : Math.pow((i + 0.055) / 1.055, 2.4);
  }, n = (r) => 0.2126 * e(r.substr(1, 2)) + 0.7152 * e(r.substr(3, 2)) + 0.0722 * e(r.substr(-2)), o = (r, i) => {
    const [l, m] = [n(r), n(i)];
    return (Math.max(l, m) + 0.05) / (Math.min(l, m) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(t) ? t : "#7aa2c8";
  return o(s, "#ffffff") > o(s, "#000000") ? "#ffffff" : "#000000";
}
function Or(t, e, n) {
  return t.x < e.x + e.width + n && t.x + t.width + n > e.x && t.y < e.y + e.height + n && t.y + t.height + n > e.y;
}
function _r(t, e, n, o, s, r) {
  let i = t;
  for (let l = 0; l <= e.length; l += 1) {
    const m = e.filter((a) => i.some((c) => Or({ ...c, width: n, height: o }, a, r)));
    if (!m.length) return i;
    let p = 0, g = 0;
    s === "left" ? p = Math.min(...m.map((a) => a.x - r)) - Math.max(...i.map((a) => a.x + n)) : s === "above" ? g = Math.min(...m.map((a) => a.y - r)) - Math.max(...i.map((a) => a.y + o)) : s === "below" || s === "center" ? g = Math.max(...m.map((a) => a.y + a.height + r)) - Math.min(...i.map((a) => a.y)) : p = Math.max(...m.map((a) => a.x + a.width + r)) - Math.min(...i.map((a) => a.x)), i = i.map((a) => ({ x: a.x + p, y: a.y + g }));
  }
  return i;
}
function Bn(t, e) {
  if (e) {
    const n = t.nodes.find((s) => S(s) === e);
    if (n) return n;
    const o = t.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === e.trim().toLowerCase());
    if (o.length === 1) return o[0];
  }
  return [...t.nodes].sort((n, o) => Q(o).x + Q(o).width - (Q(n).x + Q(n).width))[0];
}
function ye(t, e) {
  const n = e === "grid" ? Math.ceil(Math.sqrt(t)) : t;
  return Array.from({ length: t }, (o, s) => ({
    row: e === "column" ? s : e === "grid" ? Math.floor(s / n) : 0,
    column: e === "column" ? 0 : e === "grid" ? s % n : s
  }));
}
function Ar(t, e, n, o) {
  const s = e.count, r = e.placement || {}, i = r.gap ?? (r.connect ? ns : 48);
  if (e.x !== void 0 && e.y !== void 0) {
    const c = r.arrangement || "row";
    return { points: ye(s, c).map(({ row: x, column: k }) => ({
      x: e.x + k * (n + i),
      y: e.y + x * (o + i)
    })), arrangement: c, gap: i };
  }
  const l = Bn(t, r.relativeTo), m = l ? Q(l) : { x: 0, y: 0, width: 160, height: 100 }, p = r.direction || "right", g = r.arrangement || (["left", "right"].includes(p) ? "column" : "row"), a = ye(s, g).map(({ row: c, column: d }) => {
    let x = m.x + d * (n + i), k = m.y + c * (o + i);
    return p === "right" && (x += m.width + i), p === "left" && (x -= n + i), p === "below" && (k += m.height + i), p === "above" && (k -= o + i), { x, y: k };
  });
  return { points: _r(a, t.nodes.map(Q), n, o, p, i), arrangement: g, gap: i };
}
function Ir(t, e) {
  if (!t) return { childId: `${Nt}${e()}` };
  const n = t.match(/->(__free_.+)$/);
  return { id: t, childId: n ? n[1] : `${Nt}${t.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function oe(t, e) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}~${n}`); ) n += 1;
  return `${e}~${n}`;
}
const se = (t, e) => JSON.stringify([t, e]);
function Et(t, e, n) {
  return new F(
    "id_taken",
    409,
    `${t} names ${e} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${e}s in a later operation.`,
    { ids: n }
  );
}
const Je = (t, e) => JSON.stringify(t) === JSON.stringify(e), Er = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], re = (t) => JSON.parse(JSON.stringify(t)), Dt = 1e6, Ze = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, wt = (t) => ({ id: S(t), ...Q(t), rotationAngle: J(t, "rotationAngle") });
function di(t, e, n = {}) {
  const o = Xt(n), s = Ht(n), r = n.idFactory || Sr, i = Vt(t), l = rr(e, {
    ...n,
    existingNodeIds: i.nodes.map(S),
    existingConnectionIds: ct(i).map(({ association: c }) => c.id)
  });
  if (!l.valid)
    throw new F("invalid_operation_plan", 400, l.errors.join(" "), { errors: l.errors });
  const m = JSON.stringify(i), p = i.nodes.length, g = [], a = {
    created: [],
    updated: [],
    deleted: [],
    connected: [],
    disconnected: [],
    connectionsUpdated: [],
    operations: [],
    skipped: [],
    warnings: [],
    unchanged: !1
  };
  if (e.operations.forEach((c, d) => {
    const x = d + 1, k = `Operation ${x}`, f = { operation: x, kind: c.kind, matched: [], changed: [] };
    a.operations.push(f);
    const b = () => a.warnings.push(`${k} matched no notes.`), $ = (h) => {
      a.skipped.push({ operation: x, id: S(h), reason: "locked" });
    }, _ = (h) => {
      const u = i.nodes.length + h;
      if (h > 0 && u > s.notesPerSlate && u > p)
        throw new F(
          "note_limit",
          422,
          `${k} would leave ${u} notes; a slate can hold at most ${s.notesPerSlate} notes.`,
          { limit: s.notesPerSlate, operation: x }
        );
    }, I = (h, u) => {
      if (u > 0 && h > s.connectorsPerSlate)
        throw new F(
          "connector_limit",
          422,
          `${k} would leave ${h} connectors; a slate can hold at most ${s.connectorsPerSlate} connectors.`,
          { limit: s.connectorsPerSlate, operation: x }
        );
    };
    switch (c.kind) {
      case "add_nodes": {
        if (c.ink !== void 0) {
          const G = Rn(c.ink);
          if (!G.ok) throw new F("invalid_operation_plan", 400, `${k} ink ${G.message}`, { operation: x });
          const At = new Set(i.nodes.map(S)), et = c.ids?.[0] || r();
          if (f.matched.push(et), At.has(et)) {
            if (!n.replay) throw Et(k, "note", [et]);
          } else {
            _(1);
            const U = zn(G.ink), yt = { ...U.options, id: et, name: et };
            C.x.store(yt, U.x, o), C.y.store(yt, U.y, o), i.nodes.push({ options: yt, relationships: { associations: [] } }), f.changed.push(et), a.created.push(et);
          }
          g.push({ ...c, ids: [et] });
          return;
        }
        const h = c.preset ? to[c.preset] : void 0, u = c.placement?.connect === !0, y = u ? i.nodes.find((G) => S(G) === c.placement.relativeTo) : void 0;
        if (u && !y)
          throw new F("no_match", 409, `${k} placement.relativeTo names no note on the slate to connect from.`, { operation: x });
        if (y && y.options.isLocked === !0) {
          $(y);
          return;
        }
        const w = c.shape ?? h?.shape, v = y ? Q(y) : void 0, A = typeof w == "string" && w.toLowerCase() === "triangle", E = w && typeof w == "object" ? qn(w) : 0, N = c.media !== void 0 ? Ln(c.media) : null;
        if (N && !N.ok) throw new F("invalid_operation_plan", 400, `${k} media ${N.message}`, { operation: x });
        const D = c.photo !== void 0 ? jn(c.photo) : null;
        if (D && !D.ok) throw new F("invalid_operation_plan", 400, `${k} photo ${D.message}`, { operation: x });
        const j = N?.ok ? Ns(N.media.provider) : D?.ok ? Hs(D.photo.width, D.photo.height) : void 0, L = c.width ?? j?.width ?? h?.width ?? v?.width ?? (A ? 150 : E ? Math.round(E >= 1 ? 180 : 180 * E) : 180), O = c.height ?? j?.height ?? h?.height ?? v?.height ?? (A ? 130 : E ? Math.round(E >= 1 ? 180 / E : 180) : 110), P = y ?? Bn(i, c.placement?.relativeTo), Y = c.style?.backgroundColor || h?.style?.backgroundColor || P?.options.backgroundColor || "#7aa2c8", { points: z, arrangement: tt, gap: ot } = Ar(i, c, L, O), q = new Set(ct(i).map(({ association: G }) => G.id)), dt = new Set(i.nodes.map(S)), H = (c.ids || []).filter((G) => dt.has(G));
        if (H.length && !n.replay) throw Et(k, "note", H);
        const _t = z.map((G, At) => c.ids?.[At] || r());
        _(_t.filter((G) => !dt.has(G)).length), y && I(q.size + _t.filter((G) => !dt.has(G)).length, _t.length), z.forEach(({ x: G, y: At }, et) => {
          const U = _t[et];
          if (f.matched.push(U), dt.has(U)) return;
          const yt = c.text ? c.count > 1 ? c.text.replace(/\{n\}/g, `${et + 1}`) : c.text : "", jt = y ? re(y.options) : void 0;
          if (jt) for (const at of Er) delete jt[at];
          const it = jt ? { ...jt, id: U, name: U, text: yt, width: L, height: O } : {
            id: U,
            name: U,
            text: yt,
            defaultShaped: !0,
            width: L,
            height: O,
            backgroundColor: Y,
            borderColor: "#333333",
            borderWidth: 1,
            borderOpacity: 1,
            borderStyle: "solid",
            opacity: 1,
            fontFamily: "Manrope",
            fontSize: 20,
            textXAlign: "middle",
            textYAlign: "middle",
            lineColor: "#333333",
            lineWidth: 3,
            filters: { vect: null, text: null },
            animations: { vect: null, text: null }
          };
          w && C.shape.store(it, w, o), C.x.store(it, G, o), C.y.store(it, At, o), y || C.foregroundColor.store(it, vr(Y), o);
          for (const [at, Jt] of Object.entries(h?.style || {})) C[at].store(it, Jt, o);
          for (const [at, Jt] of Object.entries(c.style || {})) C[at].store(it, Jt, o);
          if (N?.ok && Bs(it, N.media), D?.ok && Ks(it, D.photo), i.nodes.push({ options: it, relationships: { associations: [] } }), f.changed.push(U), a.created.push(U), y) {
            const at = oe(q, Tt(S(y), U));
            q.add(at), y.relationships.associations.push({ id: at, parentId: S(y), childId: U, ...te }), a.connected.push(at);
          }
        });
        const { placement: Jr, ...Vn } = c;
        g.push({
          ...Vn,
          ids: _t,
          x: z[0].x,
          y: z[0].y,
          placement: { arrangement: tt, gap: ot, ...y ? { relativeTo: S(y), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const h = st(i, c.target, `${k} target`);
        f.matched = h.map(S), h.length || b();
        const u = [];
        for (const y of h) {
          if (y.options.isLocked === !0 && c.changes.locked !== !1) {
            $(y);
            continue;
          }
          const w = JSON.stringify(y.options);
          for (const [v, A] of Object.entries(c.changes))
            Lt[v] || C[v].store(y.options, A, o);
          Tr(y.options, c.changes), u.push(S(y)), JSON.stringify(y.options) !== w && f.changed.push(S(y));
        }
        if (c.changes.order && u.length) {
          const y = new Set(u), w = i.nodes.map(S), v = i.nodes.filter((E) => y.has(S(E))), A = i.nodes.filter((E) => !y.has(S(E)));
          i.nodes = c.changes.order === "front" ? [...A, ...v] : [...v, ...A], i.nodes.forEach((E, N) => {
            const D = S(E);
            y.has(D) && w[N] !== D && !f.changed.includes(D) && f.changed.push(D);
          });
        }
        a.updated.push(...u), u.length && g.push({ kind: "update_nodes", target: { ids: u }, changes: c.changes });
        return;
      }
      case "delete_nodes": {
        const h = st(i, c.target, `${k} target`);
        if (f.matched = h.map(S), h.length || b(), !c.target.ids && i.nodes.length > 1 && h.length === i.nodes.length && !Yn.test(n.userMessage || ""))
          throw new F("invalid_operation_plan", 400, `${k} cannot delete every note without an explicit request.`);
        const y = /* @__PURE__ */ new Set();
        for (const w of h)
          w.options.isLocked === !0 ? $(w) : y.add(S(w));
        i.nodes = i.nodes.filter((w) => !y.has(S(w)));
        for (const w of i.nodes)
          w.relationships.associations = w.relationships.associations.filter(
            (v) => !y.has(v.parentId) && !y.has(v.childId)
          );
        f.changed = [...y], a.deleted.push(...y), y.size && g.push({ kind: "delete_nodes", target: { ids: [...y] } });
        return;
      }
      case "tidy_ink": {
        const h = st(i, c.target, `${k} target`).filter((v) => Ie(v.options));
        f.matched = h.map(S), h.length || b();
        const u = new Set(i.nodes.map(S)), y = [], w = [];
        for (const v of h) {
          if (v.options.isLocked === !0) {
            $(v);
            continue;
          }
          const A = or(v.options);
          if (!A) continue;
          const E = S(v), N = c.ids?.[w.length] || r();
          if (u.has(N)) throw Et(k, "note", [N]);
          u.add(N);
          const D = i.nodes.indexOf(v), j = { ...A, id: N, name: N };
          C.x.store(j, A.x, o), C.y.store(j, A.y, o), i.nodes[D] = { options: j, relationships: v.relationships };
          for (const L of i.nodes)
            for (const O of L.relationships.associations)
              O.parentId === E && (O.parentId = N), O.childId === E && (O.childId = N);
          y.push(E), w.push(N);
        }
        f.changed = w, a.deleted.push(...y), a.created.push(...w), h.length && !w.length && a.warnings.push(`${k} found no stroke that looks like a shape or a straight line.`), w.length && g.push({ kind: "tidy_ink", target: { ids: y }, ids: w });
        return;
      }
      case "duplicate_nodes": {
        const h = st(i, c.target, `${k} target`);
        f.matched = h.map(S), h.length || b();
        const u = c.offset ?? os, y = new Set(i.nodes.map(S)), w = (c.ids || []).filter((j) => y.has(j));
        if (w.length && !n.replay) throw Et(k, "note", w);
        const v = h.map((j, L) => c.ids?.[L] || r());
        _(v.filter((j) => !y.has(j)).length);
        for (const j of h) {
          const L = J(j, "x") + u.x, O = J(j, "y") + u.y;
          if (Math.abs(L) > Dt || Math.abs(O) > Dt)
            throw new F(
              "invalid_operation_plan",
              400,
              `${k} would put the copy of ${S(j)} at ${L}, ${O}; a note's position must be from -${Dt} to ${Dt}.`
            );
        }
        const A = new Map(h.map((j, L) => [S(j), v[L]])), E = /* @__PURE__ */ new Map();
        h.forEach((j, L) => {
          const O = v[L];
          if (y.has(O)) return;
          const P = { options: { ...re(j.options), id: O, name: O }, relationships: { associations: [] } };
          C.x.store(P.options, J(j, "x") + u.x, o), C.y.store(P.options, J(j, "y") + u.y, o), i.nodes.push(P), E.set(O, P), f.changed.push(O), a.created.push(O);
        });
        const N = new Set(ct(i).map(({ association: j }) => j.id));
        let D = 0;
        for (const j of h) {
          const L = E.get(A.get(S(j)));
          if (L)
            for (const O of j.relationships.associations) {
              const P = A.get(O.childId);
              if (!P || ht(O)) continue;
              const Y = oe(N, Tt(S(L), P));
              N.add(Y), L.relationships.associations.push({ ...re(O), id: Y, parentId: S(L), childId: P }), a.connected.push(Y), D += 1;
            }
        }
        I(N.size, D), h.length && g.push({ kind: "duplicate_nodes", target: { ids: h.map(S) }, ids: v, offset: { ...u } });
        return;
      }
      case "connect_nodes": {
        const h = st(i, c.from, `${k} from`), u = c.to?.point, y = u ? [] : st(i, c.to, `${k} to`);
        (!h.length || !u && !y.length) && b();
        const w = h.length * (u ? 1 : y.length);
        if (w > s.connectorsPerOperation)
          throw new F(
            "connector_limit",
            422,
            `${k} would join ${w} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const v = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map();
        for (const { association: L } of ct(i)) {
          v.add(L.id);
          const O = se(L.parentId, L.childId);
          A.has(O) || A.set(O, L.id);
        }
        const E = [], N = [], D = [];
        let j = 0;
        for (const L of h) {
          const O = S(L), P = u ? [null] : y.filter((Y) => S(Y) !== O);
          if (L.options.isLocked === !0) {
            P.length && $(L), j += P.length;
            continue;
          }
          P.length && D.push(O);
          for (const Y of P) {
            const z = c.ids?.[j];
            if (j += 1, !Y) {
              const dt = Ir(z, r), H = dt.id ?? Tt(O, dt.childId);
              if (v.has(H)) {
                n.replay || E.push(H), N.push(H), f.matched.push(H);
                continue;
              }
              L.relationships.associations.push({ id: H, parentId: O, childId: dt.childId, targetPoint: { ...u }, ...te, ...c.style || {} }), v.add(H), N.push(H), f.matched.push(H), f.changed.push(H), a.connected.push(H);
              continue;
            }
            const tt = S(Y), ot = A.get(se(O, tt));
            if (ot) {
              N.push(ot), f.matched.push(ot);
              continue;
            }
            if (z && v.has(z)) {
              n.replay || E.push(z), N.push(z), f.matched.push(z);
              continue;
            }
            const q = z || oe(v, Tt(O, tt));
            L.relationships.associations.push({ id: q, parentId: O, childId: tt, ...te, ...c.style || {} }), v.add(q), A.set(se(O, tt), q), N.push(q), f.matched.push(q), f.changed.push(q), a.connected.push(q);
          }
        }
        if (E.length) throw Et(k, "connector", E);
        if (v.size > s.connectorsPerSlate && f.changed.length)
          throw new F(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${v.size}.`,
            { limit: s.connectorsPerSlate }
          );
        f.changed.length && g.push({
          kind: "connect_nodes",
          from: { ids: D },
          to: u ? { point: { ...u } } : { ids: y.map(S) },
          ids: N,
          ...c.style ? { style: c.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let h;
        if (c.connectionIds) {
          const u = new Set(c.connectionIds);
          h = ct(i).filter(({ association: y }) => u.has(y.id));
        } else {
          const u = new Set(st(i, c.from, `${k} from`).map(S)), y = new Set(st(i, c.to, `${k} to`).map(S));
          h = ct(i).filter(
            ({ association: w }) => u.has(w.parentId) && y.has(w.childId) || y.has(w.parentId) && u.has(w.childId)
          );
        }
        if (f.matched = h.map(({ association: u }) => u.id), h.length || a.warnings.push(`${k} matched no connectors.`), c.kind === "disconnect_nodes") {
          for (const { node: u, association: y } of h)
            u.relationships.associations = u.relationships.associations.filter((w) => w !== y);
          f.changed = [...f.matched], a.disconnected.push(...f.matched), h.length && g.push({ kind: "disconnect_nodes", connectionIds: f.matched });
          return;
        }
        for (const { node: u, association: y } of h) {
          const w = JSON.stringify([S(u), y]), v = Object.entries(c.changes).filter(([E]) => !Se.includes(E));
          for (const [E, N] of v) y[ut[E].field || E] = N;
          const A = fr(i, u, y, c.changes, k, r);
          JSON.stringify([S(A), y]) !== w && f.changed.push(y.id);
        }
        a.connectionsUpdated.push(...f.matched), h.length && g.push({ kind: "update_connections", connectionIds: f.matched, changes: c.changes });
        return;
      }
      case "arrange_nodes": {
        const h = st(i, c.target, `${k} target`);
        f.matched = h.map(S), h.length || b();
        const u = h.filter((O) => O.options.isLocked !== !0 ? !0 : ($(O), !1));
        if (!u.length) return;
        const y = c.layout;
        let w;
        if (Ze[y]) w = gr(Ze[y], u.map(wt));
        else if (y === "distribute-horizontal" || y === "distribute-vertical")
          w = yr(y === "distribute-horizontal" ? "horizontal" : "vertical", u.map(wt));
        else if (y === "tidy") {
          const O = new Set(u.map(S)), P = i.nodes.filter((Y) => !O.has(S(Y))).map(wt);
          w = wr(u.map(wt), P, { gap: c.gap ?? 20 });
        } else if (y === "tree") {
          const O = ct(i).filter(({ association: z }) => !ht(z)).map(({ association: z }) => [z.parentId, z.childId]), P = new Set(u.map(S)), Y = i.nodes.filter((z) => !P.has(S(z))).map(wt);
          w = kr(u.map(wt), O, { gap: c.gap ?? 48, obstacles: Y });
        }
        if (w) {
          const O = new Map(u.map((P) => [S(P), P]));
          for (const P of w) {
            const Y = O.get(P.id), z = [J(Y, "x"), J(Y, "y")];
            C.x.store(Y.options, P.x, o), C.y.store(Y.options, P.y, o), Je(z, [P.x, P.y]) || f.changed.push(P.id);
          }
          a.updated.push(...u.map(S)), g.push({ kind: "arrange_nodes", target: { ids: u.map(S) }, layout: c.layout, ...c.gap !== void 0 ? { gap: c.gap } : {} });
          return;
        }
        const v = u.map(Q), A = c.gap ?? 48, E = Math.min(...v.map((O) => O.x)), N = Math.min(...v.map((O) => O.y)), D = Math.max(...v.map((O) => O.width), 120), j = Math.max(...v.map((O) => O.height), 80), L = ye(u.length, c.layout === "circle" ? "row" : c.layout);
        u.forEach((O, P) => {
          const Y = [J(O, "x"), J(O, "y")];
          let z, tt;
          if (c.layout === "circle") {
            const ot = Math.max(180, u.length * 35), q = Math.PI * 2 * P / u.length;
            z = E + ot + Math.cos(q) * ot, tt = N + ot + Math.sin(q) * ot;
          } else
            z = E + L[P].column * (D + A), tt = N + L[P].row * (j + A);
          C.x.store(O.options, z, o), C.y.store(O.options, tt, o), Je(Y, [z, tt]) || f.changed.push(S(O));
        }), a.updated.push(...u.map(S)), g.push({ kind: "arrange_nodes", target: { ids: u.map(S) }, layout: c.layout, ...c.gap !== void 0 ? { gap: A } : {} });
        return;
      }
      case "update_slate": {
        const h = c.changes, u = JSON.stringify(i);
        for (const [y, w] of Object.entries($t))
          h[y] !== void 0 && w.store(i, h[y]);
        JSON.stringify(i) !== u && f.changed.push("slate"), g.push({ kind: "update_slate", changes: h });
        return;
      }
    }
  }), n.requireMatches && a.warnings.length) {
    const c = a.warnings[0];
    throw new F("no_match", 409, c, { operation: Number(c.match(/^Operation (\d+)/)?.[1]) });
  }
  return a.unchanged = JSON.stringify(i) === m, { slate: i, materializedPlan: { message: e.message.trim(), operations: g }, report: a };
}
function Tr(t, e) {
  const n = e.shape;
  if (!n || typeof n != "object" || t.shape !== "custom" || e.width !== void 0 && e.height !== void 0) return;
  const o = qn(n);
  if (!o) return;
  const s = (r) => Math.round(Math.min(5e3, Math.max(20, r)));
  e.height !== void 0 ? t.width = s(Number(t.height) * o) : t.height = s(Number(t.width || 180) / o);
}
function qn(t) {
  const e = be(t);
  return e.ok && e.shape.aspect > 0 ? Math.min(10, Math.max(0.1, e.shape.aspect)) : 0;
}
const Qe = ["id", ...Object.keys(C), "image", "media", "photo", "ink", "styleRole"], Yt = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), Pt = (t) => t.options.isComment === !0;
function Un(t, e) {
  const n = t.options, o = (r) => !e || e.includes(r), s = { id: S(t) };
  for (const [r, i] of Object.entries(C)) {
    if (!o(r)) continue;
    const l = i.read(n);
    s[r] = l === void 0 ? null : l;
  }
  return o("image") && (s.image = n.image || null), o("media") && (s.media = qs(n)), o("photo") && (s.photo = Vs(n)), o("ink") && (s.ink = Dn(n)), o("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function Wn(t) {
  const e = ht(t), n = { id: t.id, from: t.parentId, to: e ? null : t.childId };
  for (const [s, r] of Object.entries(ut)) {
    if (Se.includes(s)) continue;
    const i = t[r.field ?? s];
    n[s] = i === void 0 ? null : i;
  }
  e && (n.toPoint = t.targetPoint ?? null);
  const o = mr(t);
  return (o.fromEnd !== "follow" || o.toEnd !== "follow") && Object.assign(n, o), n;
}
const vt = (t) => new F("invalid_selection", 400, t);
function Mr(t) {
  const e = {};
  if (t.ids !== void 0 && (e.ids = t.ids), t.within !== void 0 && (e.within = t.within), t.groupId !== void 0 && (e.groupId = t.groupId), t.q !== void 0)
    e.text = t.q, e.all = !0, t.match !== void 0 && (e.match = t.match);
  else if (t.match !== void 0)
    throw vt("match goes with q.");
  if (!Object.keys(e).length) return null;
  const n = ft(e, "selection").map(
    (o) => o.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw vt(n.join(" "));
  return e;
}
const Nr = (t) => btoa(encodeURIComponent(JSON.stringify(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function Pr(t) {
  try {
    const { after: e, at: n } = JSON.parse(decodeURIComponent(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof e == "string" && e && Number.isSafeInteger(n) && n >= 0) return { after: e, at: n };
  } catch {
  }
  throw vt("cursor is not one this slate gave. Read again from the first page.");
}
function Lr(t, { after: e, at: n }) {
  let o = -1;
  if (t.forEach((s, r) => {
    S(s) === e && (o < 0 || Math.abs(r - n) < Math.abs(o - n)) && (o = r);
  }), o < 0) throw vt("The note this cursor continues from is gone. Read again from the first page.");
  return o + 1;
}
function jr(t) {
  if (!t.length) return null;
  const e = t.map(Q), n = Math.min(...e.map((i) => i.x)), o = Math.min(...e.map((i) => i.y)), s = Math.max(...e.map((i) => i.x + i.width)), r = Math.max(...e.map((i) => i.y + i.height));
  return { x: n, y: o, width: s - n, height: r - o };
}
function li(t, e = {}) {
  const n = Vt(t), o = n.nodes.filter((b) => !Pt(b)), s = e.fields;
  if (s !== void 0) {
    const b = s.filter(($) => !Qe.includes($));
    if (b.length) throw vt(`Unknown note field: ${b.join(", ")}. Choose from ${Qe.join(", ")}.`);
  }
  const r = e.limit ?? Yt.notes;
  if (!Number.isInteger(r) || r < 1 || r > Yt.maxNotes)
    throw vt(`limit must be a whole number from 1 to ${Yt.maxNotes}.`);
  const i = e.maxChars ?? Yt.maxChars, l = Mr(e), m = l ? st({ ...n, nodes: o }, l, "selection") : o;
  let p = 0;
  e.cursor !== void 0 && (p = Lr(m, Pr(e.cursor)));
  const g = new Set(n.nodes.filter(Pt).map(S)), a = /* @__PURE__ */ new Map();
  for (const { association: b } of ct(n)) {
    if (g.has(b.parentId) || g.has(b.childId)) continue;
    const $ = a.get(b.parentId) ?? [];
    $.push(b), a.set(b.parentId, $);
  }
  const c = [], d = [];
  let x = 0, k = p;
  for (; k < m.length && c.length < r; k += 1) {
    const b = m[k], $ = Un(b, s), _ = (a.get(S(b)) ?? []).map(Wn), I = JSON.stringify($).length + JSON.stringify(_).length;
    if (c.length && x + I > i) break;
    x += I, c.push($), d.push(..._);
  }
  const f = c[c.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: Ss(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: jr(o),
    nodeCount: m.length,
    nodes: c,
    connections: d,
    nextCursor: k < m.length && f ? Nr({ after: f.id, at: k - 1 }) : null
  };
}
const Cr = [
  "id",
  "name",
  "description",
  "enabled",
  "allowDrag",
  "followMe",
  "mindMapMode",
  "autoResizeNodesBasedOnText",
  "useLayoutQuadrants",
  "autoEnableDefaultFilters",
  "showbirdsEye",
  "sizeOfbirdsEye",
  "showMultiSelect",
  "showZoom",
  "showUndoRedo",
  "showStatus",
  "showLocks",
  "isTemplate",
  "basedOnTemplate",
  "allowCollaboration",
  "defaultLineColor",
  "style",
  "layoutType",
  "disableAutoLayoutOfManuallyPositionedNodes",
  "nodeOrder",
  "viewPort",
  "containerStyle"
];
function hi(t) {
  const e = Vt(t), n = new Set(e.nodes.filter(Pt).map(S)), o = {};
  for (const r of Cr) e.options[r] !== void 0 && (o[r] = e.options[r]);
  const s = e.nodes.filter((r) => !n.has(S(r))).map((r) => ({
    options: r.options,
    relationships: {
      ...r.relationships,
      associations: r.relationships.associations.filter((i) => !n.has(i.childId))
    }
  }));
  return { options: o, nodes: s, shareId: `${t?.shareId ?? e.options.shareId ?? ""}` };
}
const Rr = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], zr = [
  "lineColor",
  "lineWidth",
  "lineOpacity",
  "lineType",
  "lineCurveType",
  "lineCurviness",
  "showParentArrow",
  "showChildArrow"
];
function ui(t) {
  const e = Vt(t), n = e.nodes.filter((i) => !Pt(i)), o = new Set(e.nodes.filter(Pt).map((i) => i.options.id)), s = n.slice(0, 150).map((i) => {
    const l = Un(i, Rr);
    return {
      id: l.id,
      text: `${l.text ?? ""}`.replace(/\s+/g, " ").trim().slice(0, 240),
      shape: l.shape,
      x: l.x,
      y: l.y,
      width: Number(l.width ?? 120),
      height: Number(l.height ?? 80),
      ...l.rotationAngle ? { rotationAngle: l.rotationAngle } : {},
      ...l.locked === !0 ? { locked: !0 } : {},
      ...l.templateCategory ? { templateCategory: l.templateCategory } : {},
      ...l.hiddenControls?.length ? { hiddenControls: l.hiddenControls } : {},
      ...Ie(i.options) ? { ink: i.options.ink.tool } : {}
    };
  }), r = ct(e).filter(({ association: i }) => !o.has(i.parentId) && !o.has(i.childId)).slice(0, 250).map(({ association: i }) => {
    const l = Wn(i);
    return {
      id: l.id,
      from: l.from,
      to: l.to,
      ..."toPoint" in l ? { toPoint: l.toPoint } : {},
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in l ? { fromEnd: l.fromEnd, toEnd: l.toEnd } : {},
      label: l.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
      ...Object.fromEntries(zr.map((m) => [m, l[m] ?? void 0]))
    };
  });
  return {
    name: e.options.name || "",
    description: e.options.description || "",
    nodeCount: n.length,
    nodes: s,
    connections: r
  };
}
const Dr = /^Operation (\d+) (.+)$/s, Yr = {
  has: "have",
  is: "are",
  needs: "need",
  adds: "add",
  references: "reference",
  requires: "require",
  contains: "contain",
  gives: "give",
  names: "name",
  moves: "move",
  keeps: "keep",
  sets: "set"
};
function tn(t) {
  const e = [...new Set(t)].sort((o, s) => o - s), n = [];
  for (let o = 0; o < e.length; o += 1) {
    let s = o;
    for (; s + 1 < e.length && e[s + 1] === e[s] + 1; ) s += 1;
    n.push(s > o ? `${e[o]}–${e[s]}` : String(e[o])), o = s;
  }
  return n.join(", ");
}
function pi(t) {
  return String(t ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((e) => e.trim()).filter(Boolean);
}
function Xn(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const o = String(n ?? "").trim();
    if (!o) continue;
    const s = Dr.exec(o), r = s ? s[2] : o, i = s ? `op:${r}` : `plan:${o}`, l = e.get(i) ?? { problem: r, operations: [], message: "" };
    s && l.operations.push(Number(s[1])), e.set(i, l);
  }
  for (const n of e.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [o, ...s] = n.problem.split(" "), r = Yr[o];
      n.message = r ? `Operations ${tn(n.operations)} ${[r, ...s].join(" ")}` : `Operations ${tn(n.operations)}: ${n.problem}`;
    }
  return [...e.values()];
}
const Fr = (t) => Ot.filter((e) => Wt[e].includes(t));
function Gr(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { problem: n } of Xn(t)) {
    if (/^count must be an integer/.test(n)) {
      e.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const o = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (o) {
      const s = o[1], r = Fr(s);
      s === "connectionIds" ? e.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : r.length ? e.add(`${s} belongs to ${r.join(", ")} only.`) : e.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && e.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && e.add(`kind is one of ${Ot.join(", ")}.`);
  }
  return [...e];
}
function fi(t = {}) {
  const e = Xt(t), n = (o, s) => Object.fromEntries(Object.entries(o).map(([r, i]) => [r, { ...B(s(i)), description: i.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(Ot.map((o) => [o, { fields: Wt[o].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(C, (o) => o.spec(e)), ...n(Lt, (o) => o.spec) },
    noteStyleKeys: [...xe],
    connectorKeys: n(ut, (o) => o.spec),
    connectorStyleKeys: [...ve],
    slateKeys: Object.fromEntries(
      Object.entries($t).map(([o, s]) => [
        o,
        { ...o === "background" ? An() : o === "style" ? vn() : B(s.spec), description: s.description }
      ])
    ),
    selector: In(),
    layouts: [...ke],
    presets: [...$e],
    limits: Ht(t),
    shapes: e.shapes,
    fonts: e.fonts,
    animations: e.animations,
    effects: e.effects,
    errors: {
      invalid_operation_plan: "400: the plan breaks the contract; the message lists each problem.",
      ambiguous_selector: "400: a text selector matched several notes; details.candidates lists them.",
      no_match: "409 on save: an operation matched no notes or connectors. A preview reports it as a warning instead.",
      note_limit: "422: the plan would leave more notes than the slate may hold.",
      connector_limit: "422: one connect_nodes would join more pairs than limits.connectorsPerOperation, or the slate would hold more connectors than limits.connectorsPerSlate.",
      id_taken: "409: add_nodes or connect_nodes named an id already in use; details.ids lists them."
    }
  };
}
function Br(t = {}, e = {}) {
  const n = Xt(t), o = Ht(t), s = (a) => {
    const c = B(C[a].spec(n));
    return e.modelTool ? io(c) : c;
  }, r = (a) => Object.fromEntries(a.map((c) => [c, s(c)])), i = (a) => Object.fromEntries(a.map((c) => [c, { ...s(c), description: C[c].description }])), l = (a) => Object.fromEntries(a.map((c) => [c, B(ut[c].spec)])), m = In(), p = { type: "array", items: { type: "string" } }, g = Hn();
  return {
    type: "object",
    additionalProperties: !1,
    required: ["message", "operations"],
    properties: {
      message: {
        type: "string",
        description: "A concise, natural response describing exactly what will change. Do not claim an operation that is absent from operations."
      },
      operations: {
        type: "array",
        minItems: 1,
        maxItems: o.operationsPerPlan,
        // On the array as well as its items: a renderer that reads property descriptions only
        // (the exec declarations) still shows which fields each kind takes, and that add_nodes needs count.
        description: qr(o.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${g}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...Ot], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: o.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${o.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...r(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...$e],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...p, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. tidy_ink: ids for the notes its strokes become. An id already in use is refused." },
            connectionIds: {
              ...p,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...B({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...mn] },
                arrangement: { type: "string", enum: [...gn] },
                gap: { type: "number", minimum: 0, maximum: 2e3 },
                connect: { type: "boolean" }
              }
            },
            // Not in a model's tool: a model asks the host's add-media action, which fetches and stores the poster.
            ...e.modelTool ? {} : { media: {
              type: "object",
              additionalProperties: !1,
              required: ["url"],
              description: "add_nodes, count 1, no shape, preset or text: a media note, a video from YouTube, Vimeo or Loom drawn as its poster with a play button; it plays where it sits when someone presses play, never on its own. Hosts add videos through their own add-media action, which fetches the title and stores the poster.",
              properties: {
                url: { type: "string", maxLength: Z.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: Z.titleLength },
                author: { type: "string", maxLength: Z.authorLength },
                start: { type: "integer", minimum: 1, maximum: Z.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: Z.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
                posterWidth: { type: "number", minimum: 1, maximum: 1e4 },
                posterHeight: { type: "number", minimum: 1, maximum: 1e4 }
              }
            } },
            // Not in a model's tool: a photo comes from a person's phone through the host's add-photo action, which cleans and stores it.
            ...e.modelTool ? {} : { photo: {
              type: "object",
              additionalProperties: !1,
              required: ["url", "width", "height"],
              description: "add_nodes, count 1, no shape, preset, text or media: a photo note, a picture the host stored, drawn as the whole note at 320 on its longer side. Hosts add photos through their own add-photo action, which turns the picture upright, shrinks it and removes its location data.",
              properties: {
                url: { type: "string", maxLength: rt.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: rt.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: rt.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: rt.altLength, description: "What the photo shows, for a screen reader." }
              }
            } },
            // Not in a model's tool: a model tidies ink (tidy_ink) but does not draw strokes point by point.
            ...e.modelTool ? {} : { ink: {
              type: "object",
              additionalProperties: !1,
              required: ["points"],
              description: "add_nodes, count 1, no shape, preset, text, x, y, width, height, placement or style: one freehand stroke, drawn as a note whose outline is the stroke (wider where a pen pressed harder). Its points give its place and size. tidy_ink turns pen strokes that look like a box, oval, triangle, diamond or straight line into that shape.",
              properties: {
                points: {
                  type: "array",
                  minItems: 1,
                  maxItems: V.points,
                  items: { type: "array", minItems: 2, maxItems: 3, items: { type: "number" } },
                  description: "[x, y] or [x, y, pressure 0 to 1] in canvas units, in drawing order."
                },
                tool: { type: "string", enum: ["pen", "highlighter"], description: "pen (the default) or highlighter (wide, see-through)." },
                color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
                size: { type: "number", minimum: V.minSize, maximum: V.maxSize, description: "Width in canvas units: 4 for a pen, 18 for a highlighter when left out." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...r(xe), ...l(ve) }
            },
            target: m,
            from: m,
            to: {
              ...m,
              description: `${m.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...m.properties, point: B({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...ke],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys($t).join(", ")}.`,
              properties: {
                ...i(Object.keys(C)),
                ...Object.fromEntries(Object.entries(Lt).map(([a, c]) => [a, B(c.spec)])),
                ...l(Object.keys(ut)),
                ...Object.fromEntries(
                  Object.entries($t).map(([a, c]) => [a, a === "background" ? An() : a === "style" ? vn() : B(c.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function Hn() {
  return Ot.map((t) => `${t}: ${Wt[t].filter((e) => e !== "kind").join(", ")}`).join("; ");
}
function qr(t = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${Hn()}.`,
    `add_nodes requires count (1 to ${t}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const mi = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: Br({}, { modelTool: !0 })
});
function gi(t) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...Xn(t).map((n) => n.message), ...Gr(t)].join(" ")}`;
}
function yi(t) {
  if (typeof t?.message == "string" && t.message.trim()) return t.message.trim();
  const e = (t?.operations || []).reduce(
    (n, o) => n + (o.kind === "add_nodes" ? o.count || 0 : 1),
    0
  );
  return `Done — I applied ${e} ${e === 1 ? "change" : "changes"} to the slate.`;
}
const Ur = /^\s*-?\d+(?:\.\d+)?\s*$/, Wr = /^\s*\d+\s*$/, Xr = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
}, Kn = { textXAlign: pn, textYAlign: fn }, Hr = { center: "middle", centre: "middle" }, Kr = { add_nodes: "style", update_nodes: "changes" };
function Vr(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase(), o = Hr[n] ?? n;
  return Kn[t].includes(o) && o !== e ? o : void 0;
}
function bi(t) {
  if (!M(t) || !Array.isArray(t.operations)) return { plan: t, changes: [] };
  const e = [], n = t.operations.map((o, s) => {
    if (!M(o) || typeof o.kind != "string") return o;
    const r = `Operation ${s + 1}`, i = Xr[o.kind], l = Kr[o.kind];
    if (!i && !l) return o;
    const m = { ...o };
    if (l && M(m[l]))
      for (const p of Object.keys(Kn)) {
        const g = Vr(p, m[l][p]);
        g !== void 0 && (e.push(`${r} ${l}.${p} ${JSON.stringify(m[l][p])} read as "${g}".`), m[l] = { ...m[l], [p]: g });
      }
    for (const [p, g] of Object.entries(i ?? {})) {
      const a = m[p];
      typeof a == "string" && (g === "integer" ? Wr : Ur).test(a) && (m[p] = Number(a), e.push(`${r} ${p} ${JSON.stringify(a)} read as ${m[p]}.`));
    }
    return o.kind === "add_nodes" && m.count === void 0 && Array.isArray(m.ids) && m.ids.length > 0 && m.ids.every((p) => typeof p == "string" && p.length > 0) && (m.count = m.ids.length, e.push(`${r} count read as ${m.count}, one note per id.`)), m;
  });
  return e.length ? { plan: { ...t, operations: n }, changes: e } : { plan: t, changes: e };
}
export {
  de as ARTWORK_ALIGNS,
  on as ARTWORK_ELEMENTS,
  ce as ARTWORK_FITS,
  W as ARTWORK_LIMITS,
  ae as BACKGROUND_GLOWS_MAX,
  Ho as BORDER_STYLES,
  ut as CONNECTOR_KEYS,
  ve as CONNECTOR_STYLE_KEYS,
  rs as DEFAULT_FONTS,
  ni as DESIGN_TOOLS_MAX_BYTES,
  Cr as DOCUMENT_OPTION_KEYS,
  Ko as EFFECTS,
  ao as ELEVATIONS,
  oi as ELEVATION_LAYERS,
  ei as EXPORT_MODES,
  co as FONT_STYLES,
  Gt as FONT_WEIGHTS,
  ie as GRADIENT_LIMITS,
  Mt as INK_DEFAULTS,
  V as INK_LIMITS,
  Cn as INK_TOOLS,
  ke as LAYOUTS,
  ss as LIMITS,
  ri as MEDIA_FRAME_ORIGINS,
  As as MEDIA_HOST_NAMES,
  Z as MEDIA_LIMITS,
  Ts as MEDIA_NOTE_SIZE,
  En as MEDIA_PROVIDERS,
  Lt as NODE_INTENT_KEYS,
  C as NODE_KEYS,
  xe as NODE_STYLE_KEYS,
  nn as NOTE_GRADIENT_TYPES,
  Qe as NOTE_READ_KEYS,
  Me as NOTE_ROLES,
  lo as NUMERIC_STYLES,
  Wt as OPERATION_FIELDS,
  F as OperationPlanError,
  Ms as PAGE_NOTE_SIZE,
  rt as PHOTO_LIMITS,
  Us as PHOTO_NOTE_LONG_SIDE,
  $e as PRESETS,
  Yt as READ_LIMITS,
  $t as SLATE_KEYS,
  Ot as SLATE_OPERATION_KINDS,
  mi as SLATE_OPERATION_TOOL,
  Te as TEXT_TRANSFORMS,
  lt as TYPE_LIMITS,
  Is as VIDEO_PROVIDERS,
  gr as alignPositions,
  di as applyPlanToJSON,
  Ss as backgroundOf,
  qo as checkArtwork,
  un as checkPart,
  Ht as contractLimits,
  Xt as contractLists,
  fi as describeOperations,
  yr as distributePositions,
  Xn as groupPlanErrors,
  zn as inkNote,
  Qs as inkOutline,
  Ie as isInkNote,
  ii as isMediaUrl,
  Es as isVideoProvider,
  ai as mediaEmbedUrl,
  ci as mediaLabel,
  Ns as mediaNoteSize,
  yi as naturalOperationFallback,
  bi as normalizePlan,
  Hn as operationFieldsByKind,
  gi as operationPlanRetryPrompt,
  tn as operationRanges,
  qr as operationsDescription,
  si as parseArtwork,
  Pn as parseMediaUrl,
  _e as parseStart,
  Hs as photoNoteSize,
  Gr as planErrorHints,
  pi as planErrorsOf,
  Wn as readConnector,
  So as readFontWeight,
  Dn as readInk,
  Rn as readInkValue,
  qs as readMedia,
  Ln as readMediaValue,
  Un as readNote,
  Vs as readPhoto,
  jn as readPhotoValue,
  li as readSlate,
  nr as recognizeInk,
  Gn as rotatedBounds,
  hn as sanitizeArtwork,
  Br as slateOperationPlanSchema,
  er as storeInk,
  Ks as storePhoto,
  ui as summarizeSlate,
  or as tidyInkOptions,
  wr as tidyPositions,
  hi as toSlateDocument,
  Vt as toStoredSlate,
  kr as treePositions,
  rr as validatePlan
};
