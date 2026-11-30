import { SHAPE_LIMITS as Re, prepareShape as Ze, storeCustomShape as Kt } from "./shapes.mjs";
import { N as Vt } from "./NoteDefaults-Cyhmg7qk.mjs";
const Jt = 10, ce = (e) => String(Math.round(e * 1e3) / 1e3);
function rt(e, t, n = Jt) {
  const o = Math.max(0, Number(e) || 0), s = Math.max(0, Number(t) || 0), i = Math.max(0, Math.min(Number(n) || 0, o / 2, s / 2));
  if (!i) return `M 0 0 H ${ce(o)} V ${ce(s)} H 0 Z`;
  const r = ce(i), h = (m, y) => `A ${r} ${r} 0 0 1 ${ce(m)} ${ce(y)}`;
  return [
    `M ${r} 0`,
    `H ${ce(o - i)}`,
    h(o, i),
    `V ${ce(s - i)}`,
    h(o - i, s),
    `H ${r}`,
    h(0, s - i),
    `V ${r}`,
    h(i, 0),
    "Z"
  ].join(" ");
}
const B = /* @__PURE__ */ new Map();
B.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
B.set("roundedrectangle", {
  path: rt(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (e, t) => rt(e, t)
});
B.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
B.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
B.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
B.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
B.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
B.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
B.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
B.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
B.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
B.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
B.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
B.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
B.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function Qt() {
  return Array.from(B.keys());
}
const de = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", en = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${de}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${de}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${de}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${de}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${de}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${de}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${de}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
function tn() {
  return { ...en };
}
function j(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
const nn = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, on = /^https?:\/\/[^\s]+$/i, $t = 2e3, sn = /^[A-Za-z0-9_-]{1,64}$/;
function Ie(e, t) {
  if (typeof t != "string") return;
  const n = t.trim().toLowerCase();
  return e.find((o) => o.toLowerCase() === n);
}
function D(e, t, n) {
  switch (e.type) {
    case "string":
      return t === null && e.nullable ? null : typeof t != "string" ? `${n} must be a string.` : t.length > e.maxLength ? `${n} must be at most ${e.maxLength} characters.` : e.minLength && t.trim().length < e.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof t != "number" || !Number.isFinite(t) || t < e.min || t > e.max ? `${n} must be a number from ${e.min} to ${e.max}.` : null;
    case "boolean":
      return typeof t == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return t === null && e.nullable || (e.caseless ? Ie(e.values, t) : e.values.find((s) => s === t)) !== void 0 ? null : `${n} must be one of: ${e.values.join(", ")}.`;
    case "shape": {
      if (t && typeof t == "object" && !Array.isArray(t)) {
        const o = Ze(t);
        return o.ok ? null : `${n} is not a usable custom shape: ${o.message}`;
      }
      return Ie(e.values, t) !== void 0 ? null : `${n} must be one of: ${e.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(t) && t.every((o) => typeof o == "string" && e.values.includes(o)) && new Set(t).size === t.length ? null : `${n} must be a list of different values from: ${e.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof t == "string" && nn.test(t.trim()) ? null : `${n} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return j(t) && Object.keys(t).every((o) => o === "x" || o === "y") && [t.x, t.y].every((o) => typeof o == "number" && Number.isFinite(o) && Math.abs(o) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return j(t) ? null : `${n} must be an object.`;
    case "url":
      return t === null && e.nullable || typeof t == "string" && t.length <= $t && on.test(t.trim()) ? null : `${n} must be an http or https address${e.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return t === null && e.nullable || typeof t == "string" && sn.test(t) ? null : `${n} must be 1 to 64 letters, digits, _ or -${e.nullable ? ", or null" : ""}.`;
  }
}
function K(e) {
  switch (e.type) {
    case "string":
      return { type: e.nullable ? ["string", "null"] : "string", maxLength: e.maxLength, ...e.minLength ? { minLength: e.minLength } : {} };
    case "number":
      return { type: "number", minimum: e.min, maximum: e.max };
    case "boolean":
      return { type: "boolean" };
    case "enum":
      return e.nullable ? { type: ["string", "null"], enum: [...e.values, null] } : { type: "string", enum: [...e.values] };
    case "shape":
      return { oneOf: [{ type: "string", enum: [...e.values] }, rn()] };
    case "list":
      return { type: "array", items: { type: "string", enum: [...e.values] } };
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
    case "url":
      return {
        type: e.nullable ? ["string", "null"] : "string",
        maxLength: $t,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: e.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
  }
}
function rn() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: Re.maxName },
      d: { type: "string", minLength: 1, maxLength: Re.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: Re.maxName } }
      }
    }
  };
}
function an(e) {
  return Array.isArray(e.oneOf) && e.oneOf[0]?.type === "string" && e.oneOf[0]?.enum ? { ...e.oneOf[0], ...Object.fromEntries(Object.entries(e).filter(([t]) => t !== "oneOf")) } : e;
}
const X = (e) => ({
  store: (t, n) => {
    t[e] = n;
  },
  read: (t) => t[e]
}), cn = ["solid", "dashed", "dotted", "combo"], dn = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), ln = ["front", "back"], hn = ["left", "middle", "right"], un = ["top", "middle", "bottom"], Xe = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), at = Object.keys(Xe), C = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...X("text") },
  shape: {
    spec: (e) => ({ type: "shape", values: e.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (e, t, n) => {
      if (t && typeof t == "object") {
        const s = Ze(t);
        s.ok && Kt(e, s.shape);
        return;
      }
      const o = Ie(n.shapes, t);
      e.shape = o, e.vectorPath = o, e.shapeHint = o, delete e.fillRule, delete e.textBox, delete e.shapeRef;
    },
    // A custom outline reads as its name, never its (long) path.
    // A named shape (or a shapeHint like "rect") reads as itself, even when
    // the note also stores its drawn path.
    read: (e) => {
      const t = String(e.shape || e.shapeHint || e.vectorPath || "rectangle");
      if (t === "custom" || /^[Mm]/.test(t.trim())) {
        const n = e.shapeRef?.name;
        return typeof n == "string" && n ? `custom:${n}` : "custom";
      }
      return t;
    }
  },
  x: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Left edge on the canvas.",
    store: (e, t) => {
      e.xPos = t, delete e.x;
    },
    read: (e) => Number(e.xPos ?? e.x ?? 0)
  },
  y: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Top edge on the canvas.",
    store: (e, t) => {
      e.yPos = t, delete e.y;
    },
    read: (e) => Number(e.yPos ?? e.y ?? 0)
  },
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...X("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...X("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (e, t) => {
      e.rotate = { ...e.rotate || {}, rotationAngle: t }, delete e.rotationAngle;
    },
    read: (e) => Number(e.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...X("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (e, t) => {
      e.foregroundColor = t, e.fontColor = t;
    },
    read: (e) => e.fontColor ?? e.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...X("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...X("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...X("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: cn }),
    description: "Border line style.",
    ...X("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...X("opacity") },
  fontFamily: {
    spec: (e) => ({ type: "enum", values: e.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (e, t, n) => {
      e.fontFamily = Ie(n.fonts, t);
    },
    read: (e) => e.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...X("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: hn }), description: "Horizontal text alignment.", ...X("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: un }), description: "Vertical text alignment.", ...X("textYAlign") },
  animation: {
    spec: (e) => ({ type: "enum", values: e.animations, nullable: !0 }),
    description: "An entrance or looping animation, or null for none.",
    store: (e, t) => {
      e.animations = { ...e.animations || {}, vect: t ?? null };
    },
    read: (e) => e.animations?.vect ?? null
  },
  textOpacity: {
    spec: () => ({ type: "number", min: 0, max: 1 }),
    description: "Text opacity from 0 to 1.",
    store: (e, t) => {
      e.textOpacity = t;
    },
    // A note with none stored draws its text fully opaque (Node's default).
    read: (e) => e.textOpacity ?? 1
  },
  link: {
    spec: () => ({ type: "url", nullable: !0 }),
    description: "A web address the note opens (http or https), or null to remove it.",
    store: (e, t) => {
      t === null ? delete e.link : e.link = { show: !0, type: "url", data: `${t}`.trim() };
    },
    read: (e) => e.link?.show && e.link.type === "url" ? e.link.data : null
  },
  effect: {
    spec: (e) => ({ type: "enum", values: e.effects, nullable: !0 }),
    description: "A note effect such as dropShadow or postItNote, or null for none.",
    store: (e, t) => {
      e.filters = { ...e.filters || {}, vect: t ?? null };
    },
    read: (e) => e.filters?.vect ?? null
  },
  groupId: {
    spec: () => ({ type: "id", nullable: !0 }),
    description: "Notes sharing a groupId select and move as one group; null takes the note out of its group.",
    store: (e, t) => {
      t === null ? delete e.groupId : e.groupId = t;
    },
    read: (e) => e.groupId ?? null
  },
  templateCategory: {
    spec: () => ({ type: "string", minLength: 1, maxLength: 200, nullable: !0 }),
    description: "Only when asked to make a note a template's category heading: names the bucket the template's AI conversation files notes under, and presentations skip the note. Not for grouping or labelling notes by theme (use groupId or text). null makes it an ordinary note.",
    store: (e, t) => {
      t === null ? (e.isCategory = !1, delete e.categoryName) : (e.isCategory = !0, e.categoryName = `${t}`.trim());
    },
    // Read the way the template conversation reads it: a category has a name.
    read: (e) => e.isCategory === !0 && e.categoryName ? e.categoryName : null
  },
  hiddenControls: {
    spec: () => ({ type: "list", values: at }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (e, t) => {
      for (const [n, o] of Object.entries(Xe)) e[o] = !t.includes(n);
    },
    read: (e) => at.filter((t) => e[Xe[t]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (e, t) => {
      e.isLocked = t;
    },
    read: (e) => e.isLocked === !0
  }
}, ke = {
  order: {
    spec: { type: "enum", values: ln },
    description: "Bring the note to the front or send it to the back."
  }
}, pn = [...Object.keys(C), ...Object.keys(ke)], fn = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), Ke = Object.keys(C).filter((e) => !fn.has(e)), ge = [
  "add_nodes",
  "update_nodes",
  "delete_nodes",
  "duplicate_nodes",
  "connect_nodes",
  "disconnect_nodes",
  "update_connections",
  "arrange_nodes",
  "update_slate"
], Ne = {
  add_nodes: ["kind", "count", "shape", "preset", "text", "ids", "x", "y", "width", "height", "placement", "style", "media", "photo"],
  update_nodes: ["kind", "target", "changes"],
  delete_nodes: ["kind", "target"],
  duplicate_nodes: ["kind", "target", "offset", "ids"],
  connect_nodes: ["kind", "from", "to", "ids", "style"],
  disconnect_nodes: ["kind", "from", "to", "connectionIds"],
  update_connections: ["kind", "from", "to", "connectionIds", "changes"],
  arrange_nodes: ["kind", "target", "layout", "gap"],
  update_slate: ["kind", "changes"]
}, kt = ["left", "right", "above", "below", "center"], vt = ["row", "column", "grid"], mn = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], gn = ["distribute-horizontal", "distribute-vertical"], Ve = ["row", "column", "grid", "circle", ...mn, ...gn, "tidy", "tree"], Je = ["text", "sticky"], yn = 75, bn = Object.freeze({ x: 20, y: 20 }), wn = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), ct = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, dt = 200, xn = Object.freeze([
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
function Te(e = {}) {
  return {
    shapes: [...e.shapes ?? Qt()],
    fonts: [...e.fonts ?? xn],
    animations: Object.keys(tn()),
    effects: [...dn]
  };
}
function Ae(e = {}) {
  return { ...wn, ...e.limits || {} };
}
class Y extends Error {
  constructor(t, n, o, s) {
    super(o), this.name = "OperationPlanError", this.code = t, this.status = n, s && (this.details = s);
  }
}
const $n = ["bezier", "orthogonal", "straight", "linear", "curved"], kn = ["cubic", "quadratic"], vn = ["solid", "dashed", "dotted"], _n = ["follow", "pinned"], lt = ["follow", "pinned", "top", "right", "bottom", "left"], ae = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: $n }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: kn }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: vn }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: _n },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: lt },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: lt },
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
}, Qe = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], et = Object.keys(ae).filter((e) => !Qe.includes(e)), ze = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, xe = "__free_", _t = ["linear", "radial"], St = ["horizontal", "vertical", "diagonal"], tt = ["cover", "contain", "repeat"], Ee = 0.8, Ot = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, It = 2e3;
function Sn(e) {
  return typeof e == "string" && e.length <= It && Ot.test(e) && !/(^|\/)\.\.(\/|$)/.test(e);
}
const _e = (e) => ({
  store: (t, n) => {
    t.options[e] = n;
  }
}), ht = (e) => ({
  store: (t, n) => {
    t.options.viewPort = { ...t.options.viewPort || {}, [e]: n };
  }
}), pe = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ..._e("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ..._e("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors, direction?, angle?}} or {color, picture: {url, fit?, dim?}}. A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (e, t) => {
      const n = { ...e.options.containerStyle || {}, ...Nn(t) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      e.options.containerStyle = n;
      const o = e.options.style;
      if (j(o) && typeof o.id == "string") {
        const s = { ...j(o.overrides) ? o.overrides : {}, bg: t.color }, i = Tn(t);
        i ? s.background = i : delete s.background, e.options.style = { ...o, overrides: s };
      }
    }
  },
  style: {
    spec: { type: "object" },
    description: "The style the slate wears, as a record: {id, overrides?: {bg?, palette?, fonts?: {display?, body?}}, v?}, or null to take it off. The look itself lives in the slate's background, its notes and its style art (real notes the app writes with the style); sent alone, the app wears the whole style.",
    store: (e, t) => {
      t === null ? delete e.options.style : e.options.style = t;
    }
  },
  mindMapMode: {
    spec: { type: "boolean" },
    description: "Mind map mode: the slate's style colors notes by their depth in the connected tree.",
    ..._e("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ..._e("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...ht("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...ht("snapToObjects") },
  defaultLineColor: {
    spec: { type: "color" },
    description: "The slate's line colour: every connector and every note's line colour takes it, as the Colours panel does.",
    store: (e, t) => {
      e.options.defaultLineColor = t;
      for (const n of e.nodes) {
        n.options.lineColor = t;
        for (const o of n.relationships.associations) o.lineColor = t;
      }
    }
  }
};
function Et(e, t) {
  if (!j(e)) return [`${t} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(e))
    s !== "color" && s !== "gradient" && s !== "picture" && n.push(`${t} has an unknown field: ${s}.`);
  const o = D({ type: "color" }, e.color, `${t}.color`);
  if (o && n.push(o), e.gradient !== void 0 && e.picture !== void 0 && n.push(`${t} is a gradient or a picture, not both.`), e.picture !== void 0 && n.push(...On(e.picture, `${t}.picture`)), e.gradient !== void 0) {
    const s = e.gradient;
    if (!j(s)) return [...n, `${t}.gradient must be an object {type, colors, direction?, angle?}.`];
    for (const r of Object.keys(s))
      ["type", "colors", "direction", "angle"].includes(r) || n.push(`${t}.gradient has an unknown field: ${r}.`);
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${t}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const i = D({ type: "enum", values: _t }, s.type, `${t}.gradient.type`);
    if (i && n.push(i), s.direction !== void 0) {
      const r = D({ type: "enum", values: St }, s.direction, `${t}.gradient.direction`);
      r && n.push(r);
    }
    !Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${t}.gradient.colors must list 2 to 8 colours.`) : s.colors.forEach((r, h) => {
      const m = D({ type: "color" }, r, `${t}.gradient.colors[${h}]`);
      m && n.push(m);
    });
  }
  return n;
}
function On(e, t) {
  if (!j(e)) return [`${t} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const o of Object.keys(e))
    ["url", "fit", "dim"].includes(o) || n.push(`${t} has an unknown field: ${o}.`);
  if (Sn(e.url) || n.push(`${t}.url must be an https address or a file this app stored (a path such as /files/...).`), e.fit !== void 0) {
    const o = D({ type: "enum", values: tt }, e.fit, `${t}.fit`);
    o && n.push(o);
  }
  return e.dim !== void 0 && (typeof e.dim != "number" || !Number.isFinite(e.dim) || e.dim < 0 || e.dim > Ee) && n.push(`${t}.dim must be a number from 0 to ${Ee}.`), n;
}
const In = /^[a-z][a-z-]{0,39}$/, En = ["bg", "palette", "fonts", "background"];
function Ln(e, t, n) {
  if (e === null) return [];
  if (!j(e)) return [`${t} must be an object {id, overrides?, v?} or null.`];
  const o = [];
  for (const i of Object.keys(e))
    ["id", "overrides", "v"].includes(i) || o.push(`${t} has an unknown field: ${i}.`);
  (typeof e.id != "string" || !In.test(e.id)) && o.push(`${t}.id must be a style name (lowercase letters and hyphens, at most 40).`), e.v !== void 0 && (typeof e.v != "number" || !Number.isInteger(e.v) || e.v < 1 || e.v > 1e3) && o.push(`${t}.v must be a whole number from 1 to 1000.`);
  const s = e.overrides;
  if (s === void 0) return o;
  if (!j(s)) return [...o, `${t}.overrides must be an object.`];
  for (const i of Object.keys(s))
    En.includes(i) || o.push(`${t}.overrides has an unknown field: ${i}.`);
  if (s.bg !== void 0) {
    const i = D({ type: "color" }, s.bg, `${t}.overrides.bg`);
    i && o.push(i);
  }
  if (s.background !== void 0) {
    const i = s.background, r = `${t}.overrides.background`;
    if (!j(i) || Object.keys(i).length !== 1 || !["gradient", "picture"].includes(Object.keys(i)[0]))
      o.push(`${r} must be {gradient} or {picture}.`);
    else {
      const h = typeof s.bg == "string" ? s.bg : "#ffffff";
      o.push(...Et({ color: h, ...i }, r).filter((m) => !m.startsWith(`${r}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? o.push(`${t}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((i, r) => {
    const h = typeof i == "string" ? i.split("-") : [i];
    h.length > 2 && o.push(`${t}.overrides.palette[${r}] must be a color or a "from-to" pair.`);
    for (const m of h) {
      const y = D({ type: "color" }, m, `${t}.overrides.palette[${r}]`);
      if (y) {
        o.push(y);
        break;
      }
    }
  })), s.fonts !== void 0)
    if (!j(s.fonts)) o.push(`${t}.overrides.fonts must be an object {display?, body?}.`);
    else
      for (const [i, r] of Object.entries(s.fonts))
        i !== "display" && i !== "body" ? o.push(`${t}.overrides.fonts has an unknown field: ${i}.`) : (typeof r != "string" || !n.some((h) => h.toLowerCase() === r.toLowerCase())) && o.push(`${t}.overrides.fonts.${i} must be a font this instance offers.`);
  return o;
}
const Mn = (e) => {
  const t = (e % 180 + 180) % 180;
  return t < 22.5 || t >= 157.5 ? "vertical" : t >= 67.5 && t < 112.5 ? "horizontal" : "diagonal";
};
function Nn(e) {
  const t = e.gradient, n = e.picture, o = typeof t?.angle == "number" ? t.angle : void 0;
  return {
    backgroundColor: e.color,
    backgroundColorAsGradient: !!t,
    backgroundGradientType: t?.type ?? "linear",
    backgroundGradientColors: t?.colors ?? [],
    backgroundGradientStrategy: t?.direction ?? (o !== void 0 ? Mn(o) : "horizontal"),
    backgroundGradientAngle: t?.type === "linear" ? o : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function Tn(e) {
  if (e.picture) {
    const { url: t, fit: n = "cover", dim: o = 0 } = e.picture;
    return { picture: { url: t, fit: n, dim: o } };
  }
  if (e.gradient) {
    const { type: t, colors: n, angle: o } = e.gradient;
    return { gradient: { type: t, colors: [...n], ...t === "linear" && typeof o == "number" ? { angle: o } : {} } };
  }
  return null;
}
function Lt() {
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
          bg: K({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: Mt(), picture: Nt() }
          }
        }
      }
    }
  };
}
function Mt() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type", "colors"],
    properties: {
      type: { type: "string", enum: [..._t] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: K({ type: "color" }) },
      direction: { type: "string", enum: [...St] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function Nt() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: It, pattern: Ot.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...tt], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: Ee, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function Tt() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: K({ type: "color" }),
      gradient: Mt(),
      picture: Nt()
    }
  };
}
function An(e) {
  if (!e?.backgroundColor) return null;
  const t = e.backgroundGradientColors;
  if (!e.backgroundColorAsGradient || !Array.isArray(t) || t.length < 2) {
    if (typeof e.backgroundImage == "string" && e.backgroundImage) {
      const s = tt.includes(e.backgroundSize) ? e.backgroundSize : "cover", i = typeof e.backgroundDim == "number" && e.backgroundDim > 0 ? Math.min(e.backgroundDim, Ee) : 0;
      return { color: e.backgroundColor, picture: { url: e.backgroundImage, fit: s, dim: i } };
    }
    return { color: e.backgroundColor };
  }
  const n = e.backgroundGradientType ?? "linear", o = n === "linear" && typeof e.backgroundGradientAngle == "number" ? e.backgroundGradientAngle : void 0;
  return {
    color: e.backgroundColor,
    gradient: {
      type: n,
      colors: [...t],
      direction: e.backgroundGradientStrategy ?? "horizontal",
      ...o !== void 0 ? { angle: o } : {}
    }
  };
}
const Pn = ["ids", "text", "match", "all", "within", "groupId"], Cn = ["ids", "text", "within", "groupId"];
function he(e, t) {
  if (!j(e)) return [`${t} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(e))
    Pn.includes(s) || n.push(`${t} has an unknown field: ${s}.`);
  const o = Cn.filter((s) => e[s] !== void 0);
  if (o.length > 1 && n.push(`${t} must name notes one way, not by ${o.join(" and ")}.`), !o.length && e.all !== !0 && n.push(`${t} must name notes by ids, text, within, groupId or all: true.`), e.ids !== void 0 && (!Array.isArray(e.ids) || !e.ids.length || e.ids.some((s) => typeof s != "string" || !s)) && n.push(`${t}.ids must be a list of note ids.`), e.text !== void 0 && (typeof e.text != "string" || !e.text.trim()) && n.push(`${t}.text must be the text of a note.`), e.match !== void 0) {
    e.text === void 0 && n.push(`${t}.match goes with text.`);
    const s = D({ type: "enum", values: ["exact", "contains"] }, e.match, `${t}.match`);
    s && n.push(s);
  }
  if (e.all !== void 0 && e.all !== !0 && n.push(`${t}.all must be true when given.`), e.groupId !== void 0 && (typeof e.groupId != "string" || !e.groupId) && n.push(`${t}.groupId must be a group id.`), e.within !== void 0) {
    const s = e.within;
    j(s) && Object.keys(s).every((r) => ["x", "y", "width", "height"].includes(r)) && ["x", "y", "width", "height"].every((r) => typeof s[r] == "number" && Number.isFinite(s[r])) && s.width > 0 && s.height > 0 || n.push(`${t}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function At() {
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
const Pt = ["youtube", "vimeo", "loom"], jn = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom"
}), qo = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com"
]), Rn = Object.freeze({ width: 320, height: 180 }), q = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), Ct = /^[A-Za-z0-9_-]{11}$/, Fe = /^\d{1,12}$/, qe = /^[0-9a-f]{6,20}$/i, jt = /^[0-9a-f]{32}$/i, zn = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), Dn = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), Yn = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]);
function nt(e) {
  if (!e) return;
  const t = String(e).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(t)) n = Number(t);
  else {
    const o = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
    if (!o || !o[0]) return;
    n = Number(o[1] || 0) * 3600 + Number(o[2] || 0) * 60 + Number(o[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= q.startSeconds ? n : void 0;
}
function ot(e) {
  return e.hostname.toLowerCase().replace(/\.$/, "");
}
function Bn(e) {
  const t = ot(e), n = e.pathname.split("/").filter(Boolean);
  let o;
  if (t === "youtu.be" ? o = n[0] : n[0] === "watch" ? o = e.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (o = n[1]), !o || !Ct.test(o)) return null;
  const s = nt(e.searchParams.get("t") ?? e.searchParams.get("start"));
  return { provider: "youtube", id: o, url: `https://www.youtube.com/watch?v=${o}`, ...s ? { start: s } : {} };
}
function Hn(e) {
  const t = ot(e), n = e.pathname.split("/").filter(Boolean);
  let o, s;
  if (t === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    o = n[1], s = e.searchParams.get("h") ?? void 0;
  } else {
    const r = n.findIndex((m) => Fe.test(m));
    if (r < 0) return null;
    o = n[r];
    const h = n[r + 1];
    h && qe.test(h) && (s = h);
  }
  if (!o || !Fe.test(o)) return null;
  s !== void 0 && !qe.test(s) && (s = void 0);
  const i = nt((e.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: o,
    url: s ? `https://vimeo.com/${o}/${s}` : `https://vimeo.com/${o}`,
    ...s ? { hash: s } : {},
    ...i ? { start: i } : {}
  };
}
function Un(e) {
  const t = e.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(t[0])) return null;
  const n = t[1] ? t[1].split("-").pop() : void 0;
  if (!n || !jt.test(n)) return null;
  const o = n.toLowerCase(), s = nt(e.searchParams.get("t"));
  return { provider: "loom", id: o, url: `https://www.loom.com/share/${o}`, ...s ? { start: s } : {} };
}
function Rt(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t || t.length > q.urlLength || /\s/.test(t)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(t) ? t : `https://${t}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const o = ot(n);
  return zn.has(o) ? Bn(n) : Dn.has(o) ? Hn(n) : Yn.has(o) ? Un(n) : null;
}
const Go = (e) => Rt(e) !== null;
function Zo(e, { play: t = !1 } = {}) {
  const n = t ? "1" : "0";
  switch (e?.provider) {
    case "youtube": {
      if (!Ct.test(e.id)) return null;
      const o = new URLSearchParams({ autoplay: n, rel: "0", playsinline: "1", modestbranding: "1" });
      return e.start && o.set("start", String(e.start)), `https://www.youtube-nocookie.com/embed/${e.id}?${o}`;
    }
    case "vimeo": {
      if (!Fe.test(e.id)) return null;
      const o = new URLSearchParams({ autoplay: n, dnt: "1" });
      return e.hash && qe.test(e.hash) && o.set("h", e.hash), `https://player.vimeo.com/video/${e.id}?${o}${e.start ? `#t=${e.start}s` : ""}`;
    }
    case "loom": {
      if (!jt.test(e.id)) return null;
      const o = new URLSearchParams({ autoplay: n, hide_owner: "true", hideEmbedTopBar: "true" });
      return e.start && o.set("t", String(e.start)), `https://www.loom.com/embed/${e.id}?${o}`;
    }
    default:
      return null;
  }
}
const Wn = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, ut = (e, t) => typeof e != "string" ? void 0 : e.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t) || void 0, pt = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 && e <= 1e4 ? Math.round(e) : void 0;
function zt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return { ok: !1, message: "must be an object with the video's url." };
  const t = e, n = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], o = Object.keys(t).filter((p) => !n.includes(p));
  if (o.length) return { ok: !1, message: `has fields it does not take: ${o.join(", ")}.` };
  const s = Rt(t.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address." };
  if (t.provider !== void 0 && t.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (t.id !== void 0 && t.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (t.poster !== void 0 && (typeof t.poster != "string" || t.poster.length > q.urlLength || !Wn.test(t.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const i = t.start === void 0 ? s.start : Number.isSafeInteger(t.start) && t.start > 0 && t.start <= q.startSeconds ? t.start : NaN;
  if (Number.isNaN(i)) return { ok: !1, message: `start must be whole seconds from 1 to ${q.startSeconds}.` };
  const r = ut(t.title, q.titleLength), h = ut(t.author, q.authorLength), m = pt(t.posterWidth), y = pt(t.posterHeight);
  return {
    ok: !0,
    media: {
      ...s,
      ...i ? { start: i } : {},
      ...r ? { title: r } : {},
      ...h ? { author: h } : {},
      ...typeof t.poster == "string" ? { poster: t.poster } : {},
      ...m && y ? { posterWidth: m, posterHeight: y } : {}
    }
  };
}
function Xn(e, t) {
  e.media = { ...t }, e.text = "", e.shape = "rectangle", e.vectorPath = "rectangle", e.shapeHint = "rectangle", e.imageFit = "cover", e.backgroundColor = "#111418", e.borderColor = "#111418", e.showTextTab = !1, t.poster ? (e.image = t.poster, e.imageOrigWidth = t.posterWidth || 480, e.imageOrigHeight = t.posterHeight || 360) : delete e.image;
}
function Fn(e) {
  const t = e?.media;
  return !t || typeof t != "object" || !Pt.includes(t.provider) ? null : {
    provider: t.provider,
    url: t.url,
    ...t.title ? { title: t.title } : {},
    ...t.author ? { author: t.author } : {},
    ...t.start ? { start: t.start } : {},
    ...t.poster ? { poster: t.poster } : {}
  };
}
function Ko(e) {
  if (!e || !Pt.includes(e.provider)) return "Video";
  const t = jn[e.provider];
  return e.title ? `Video: ${e.title} (${t})` : `${t} video`;
}
const ee = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), qn = 320, Gn = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, fe = (e) => typeof e == "number" && Number.isFinite(e) && e >= 1 && e <= ee.dimension ? Math.round(e) : void 0, Zn = (e, t) => typeof e != "string" ? void 0 : e.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t) || void 0;
function Dt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const t = e, n = Object.keys(t).filter((r) => !["url", "width", "height", "alt"].includes(r));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof t.url != "string" || t.url.length > ee.urlLength || !Gn.test(t.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const o = fe(t.width), s = fe(t.height);
  if (!o || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${ee.dimension}.` };
  if (t.alt !== void 0 && (typeof t.alt != "string" || t.alt.length > ee.altLength))
    return { ok: !1, message: `alt must be text of at most ${ee.altLength} characters.` };
  const i = Zn(t.alt, ee.altLength);
  return { ok: !0, photo: { url: t.url, width: o, height: s, ...i ? { alt: i } : {} } };
}
function Kn(e, t) {
  const n = fe(e) ?? 1, o = fe(t) ?? 1, s = qn / Math.max(n, o);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(o * s)) };
}
function Vn(e, t) {
  e.photo = { ...t }, e.text = "", e.shape = "rectangle", e.vectorPath = "rectangle", e.shapeHint = "rectangle", e.image = t.url, e.imageOrigWidth = t.width, e.imageOrigHeight = t.height, e.imageFit = "cover", e.showTextTab = !1;
}
function Jn(e) {
  const t = e?.photo;
  if (!t || typeof t != "object" || typeof e.image != "string" || !e.image) return null;
  const n = fe(t.width), o = fe(t.height);
  return !n || !o ? null : { url: e.image, width: n, height: o, ...typeof t.alt == "string" && t.alt ? { alt: t.alt } : {} };
}
const Qn = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, Yt = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function be(e, t, n, o, s, { required: i = !0, plural: r = `${o}s` } = {}) {
  const h = [];
  if (e === void 0 && !i) return h;
  if (!j(e) || i && !Object.keys(e).length)
    return [i ? `${n} requires at least one ${o}.` : `${n} ${r} must be an object.`];
  const m = Object.keys(e).filter((y) => !t.includes(y));
  m.length && h.push(`${n} contains unsupported ${r}: ${m.join(", ")}.`);
  for (const [y, p] of Object.entries(e))
    t.includes(y) && s(y, p, h);
  return h;
}
function ft(e, t) {
  return (n, o, s) => {
    const i = ke[n]?.spec ?? C[n].spec(e), r = D(i, o, `${t} ${n}`);
    r && s.push(r);
  };
}
function mt(e) {
  return (t, n, o) => {
    const s = D(ae[t].spec, n, `${e} ${t}`);
    s && o.push(s);
  };
}
function Q(e) {
  return Array.isArray(e) && e.length > 0 && e.every((t) => typeof t == "string" && t.length > 0);
}
function eo(e, t = {}) {
  const n = Te(t), o = Ae(t), s = t.userMessage || "";
  if (!j(e)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const i = [];
  for (const a of Object.keys(e))
    a !== "message" && a !== "operations" && i.push(`The plan has an unknown field: ${a}.`);
  (typeof e.message != "string" || !e.message.trim()) && i.push("A natural completion message is required."), !Array.isArray(e.operations) || e.operations.length === 0 ? i.push("At least one slate operation is required.") : e.operations.length > o.operationsPerPlan && i.push(`A plan cannot contain more than ${o.operationsPerPlan} operations.`);
  const r = !!t.existingNodeIds?.length, h = new Set((t.existingNodeIds || []).filter(Boolean)), m = !!t.existingConnectionIds?.length, y = new Set((t.existingConnectionIds || []).filter(Boolean)), p = (a, c) => {
    r && j(a) && Array.isArray(a.ids) && a.ids.some((d) => !h.has(d)) && i.push(`${c} references notes that are not in the slate.`);
  };
  return (Array.isArray(e.operations) ? e.operations : []).forEach((a, c) => {
    const d = `Operation ${c + 1}`;
    if (!j(a) || !ge.includes(a.kind)) {
      i.push(`${d} has an unsupported kind.`);
      return;
    }
    const $ = Ne[a.kind], x = Object.keys(a).filter((g) => !$.includes(g));
    for (const g of x) i.push(`${d} has an unknown field: ${g}.`);
    switch (a.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(a.count) || a.count < 1 || a.count > o.notesPerAdd) && i.push(`${d} count must be an integer from 1 to ${o.notesPerAdd}.`), a.preset !== void 0) {
          const O = D({ type: "enum", values: Je }, a.preset, `${d} preset`);
          O && i.push(O);
        }
        const g = j(a.placement) && a.placement.connect === !0, k = a.media !== void 0;
        if (k) {
          const O = zt(a.media);
          O.ok || i.push(`${d} media ${O.message}`), a.count !== 1 && i.push(`${d} adds one media note at a time (count 1).`);
          for (const l of ["shape", "preset", "text"])
            a[l] !== void 0 && i.push(`${d} is a media note, so it takes no ${l}.`);
          g && i.push(`${d} is a media note, so it cannot copy and connect from another note.`);
        }
        const v = a.photo !== void 0;
        if (v) {
          const O = Dt(a.photo);
          O.ok || i.push(`${d} photo ${O.message}`), a.count !== 1 && i.push(`${d} adds one photo note at a time (count 1).`);
          for (const l of ["shape", "preset", "text", "media"])
            a[l] !== void 0 && i.push(`${d} is a photo note, so it takes no ${l}.`);
          g && i.push(`${d} is a photo note, so it cannot copy and connect from another note.`);
        }
        if (!k && !v && (a.shape !== void 0 || a.preset === void 0 && !g)) {
          const O = D(C.shape.spec(n), a.shape, `${d} shape`);
          O && i.push(O);
        }
        for (const O of ["text", "width", "height"]) {
          if (a[O] === void 0) continue;
          const l = D(C[O].spec(n), a[O], `${d} ${O}`);
          l && i.push(l);
        }
        a.x === void 0 != (a.y === void 0) && i.push(`${d} needs both x and y, or neither.`);
        for (const O of ["x", "y"]) {
          if (a[O] === void 0) continue;
          const l = D(C[O].spec(n), a[O], `${d} ${O}`);
          l && i.push(l);
        }
        a.ids !== void 0 && (!Q(a.ids) || new Set(a.ids).size !== a.ids.length ? i.push(`${d} ids must be a list of different note ids.`) : a.ids.some((O) => !ct.test(O)) ? i.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(a.count) && a.ids.length > a.count && i.push(`${d} has more ids than notes to add.`));
        const S = a.placement;
        if (S !== void 0)
          if (!j(S))
            i.push(`${d} placement must be an object.`);
          else {
            const O = a.x !== void 0 ? ["arrangement", "gap", ...S.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const l of Object.keys(S))
              O.includes(l) || i.push(
                a.x !== void 0 && ["relativeTo", "direction", "connect"].includes(l) ? `${d} gives x and y, so placement cannot also give ${l}.` : `${d} placement has an unknown field: ${l}.`
              );
            S.connect !== void 0 && (typeof S.connect != "boolean" ? i.push(`${d} placement.connect must be true or false.`) : S.connect && (S.relativeTo === void 0 && i.push(`${d} placement.connect needs relativeTo, the note to copy and connect from.`), S.direction === "center" && i.push(`${d} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), S.relativeTo !== void 0 && typeof S.relativeTo != "string" ? i.push(`${d} placement.relativeTo must be a note id.`) : S.relativeTo && r && !h.has(S.relativeTo) && i.push(`${d} references a note that is not in the slate.`);
            for (const [l, u] of [["direction", kt], ["arrangement", vt]]) {
              if (S[l] === void 0) continue;
              const f = D({ type: "enum", values: u }, S[l], `${d} placement.${l}`);
              f && i.push(f);
            }
            if (S.gap !== void 0) {
              const l = D({ type: "number", min: 0, max: 2e3 }, S.gap, `${d} placement.gap`);
              l && i.push(l);
            }
          }
        i.push(...be(a.style, Ke, d, "node style", ft(n, d), { required: !1 })), Q(a.ids) && a.ids.forEach((O) => h.add(O));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const g = he(a.target, `${d} target`);
        if (i.push(...g), g.length || p(a.target, d), a.kind === "update_nodes" && i.push(...be(a.changes, pn, d, "node change", ft(n, d), { plural: "changes" })), a.kind === "delete_nodes" && j(a.target) && a.target.all === !0 && Object.keys(a.target).length === 1 && !Yt.test(s) && i.push(`${d} cannot delete every note without an explicit request.`), a.kind === "arrange_nodes") {
          const k = D({ type: "enum", values: Ve }, a.layout, `${d} layout`);
          if (k && i.push(k), a.gap !== void 0) {
            const v = D({ type: "number", min: 0, max: 2e3 }, a.gap, `${d} gap`);
            v && i.push(v);
          }
        }
        return;
      }
      case "duplicate_nodes": {
        const g = he(a.target, `${d} target`);
        if (i.push(...g), g.length || p(a.target, d), a.offset !== void 0) {
          const k = D({ type: "point" }, a.offset, `${d} offset`);
          k && i.push(k);
        }
        a.ids !== void 0 && (!Q(a.ids) || new Set(a.ids).size !== a.ids.length ? i.push(`${d} ids must be a list of different note ids.`) : a.ids.some((k) => !ct.test(k)) ? i.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : j(a.target) && Q(a.target.ids) && a.ids.length > a.target.ids.length && i.push(`${d} has more ids than notes to copy.`)), Q(a.ids) && a.ids.forEach((k) => h.add(k));
        return;
      }
      case "connect_nodes": {
        const g = he(a.from, `${d} from`);
        if (i.push(...g), g.length || p(a.from, d), j(a.to) && a.to.point !== void 0) {
          Object.keys(a.to).length !== 1 && i.push(`${d} to must be a note selector or {point}, not both.`);
          const S = D({ type: "point" }, a.to.point, `${d} to.point`);
          S && i.push(S);
        } else {
          const S = he(a.to, `${d} to`);
          i.push(...S), S.length || p(a.to, d);
        }
        a.ids !== void 0 && (!Q(a.ids) || new Set(a.ids).size !== a.ids.length ? i.push(`${d} ids must be a list of different connector ids.`) : a.ids.some((S) => S.length > dt) && i.push(`${d} connector ids can be at most ${dt} characters.`)), i.push(...be(a.style, et, d, "connection style", mt(d), { required: !1 })), Q(a.ids) && a.ids.forEach((S) => y.add(S));
        const k = a.from?.ids, v = a.to?.ids;
        Q(k) && Q(v) && k.forEach((S) => v.forEach((O) => y.add(`${S}->${O}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const g = a.connectionIds !== void 0, k = a.from !== void 0 || a.to !== void 0;
        if (g && k && i.push(`${d} names connectors by connectionIds or by from and to, not both.`), !g && !k && i.push(`${d} requires connectionIds or both from and to note selectors.`), g && (Q(a.connectionIds) ? m && a.connectionIds.some((v) => !y.has(v)) && i.push(`${d} references connectors that are not in the slate.`) : i.push(`${d} connectionIds must be a list of connector ids.`)), k)
          for (const v of ["from", "to"]) {
            const S = he(a[v], `${d} ${v}`);
            i.push(...S), S.length || p(a[v], d);
          }
        if (a.kind === "update_connections") {
          i.push(...be(a.changes, Object.keys(ae), d, "connection change", mt(d)));
          const v = j(a.changes) ? a.changes : {};
          v.toNote !== void 0 && v.toPoint !== void 0 && i.push(`${d} moves the far end with toNote or toPoint, not both.`), v.fromNote !== void 0 && v.fromPoint !== void 0 && i.push(`${d} moves the starting end with fromNote or fromPoint, not both.`), v.ends !== void 0 && (v.fromEnd !== void 0 || v.toEnd !== void 0) && i.push(`${d} sets ends, or fromEnd and toEnd, not both.`), v.toPoint !== void 0 && v.toEnd !== void 0 && i.push(`${d} cannot pin a far end it leaves free (toPoint with toEnd).`), v.fromPoint !== void 0 && (v.toPoint !== void 0 || v.fromEnd !== void 0) && i.push(`${d} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        i.push(
          ...be(a.changes, Object.keys(pe), d, "slate change", (g, k, v) => {
            if (g === "background") {
              v.push(...Et(k, `${d} background`));
              return;
            }
            if (g === "style") {
              v.push(...Ln(k, `${d} style`, n.fonts));
              return;
            }
            const S = D(pe[g].spec, k, `${d} ${g}`);
            S && v.push(S);
          })
        ), j(a.changes) && a.changes.background !== void 0 && !Qn.test(s) && i.push(`${d} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: i.length === 0, errors: i };
}
const w = (e) => e.options.id, F = (e, t) => C[t].read(e.options), G = (e) => ({
  x: F(e, "x"),
  y: F(e, "y"),
  width: Number(e.options.width ?? 120),
  height: Number(e.options.height ?? 80)
}), re = (e) => !!e.targetPoint || `${e.childId || ""}`.startsWith(xe), we = (e, t) => `${e}->${t}`;
function Le(e) {
  return JSON.parse(JSON.stringify(e ?? null));
}
function Pe(e) {
  const t = e?.nodes && !Array.isArray(e.nodes), n = t ? e.v2 ?? e : null, o = t ? {
    options: Le(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => to(s?.v2 ?? s))
  } : Le(e || {});
  return o.options || (o.options = {}), o.nodes = (Array.isArray(o.nodes) ? o.nodes : []).map((s) => {
    const i = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return i.options.relationships && delete i.options.relationships, i.relationships = { ...i.relationships || {}, associations: [...i.relationships?.associations || []] }, i.relationships.associations.forEach((r) => {
      r.parentId || (r.parentId = i.options.id), r.id || (r.id = we(r.parentId, r.childId));
    }), i;
  }), o;
}
function to(e) {
  const t = Le(e.options || {});
  t.x !== void 0 && (t.xPos = t.x, delete t.x), t.y !== void 0 && (t.yPos = t.y, delete t.y), t.fontColor !== void 0 && t.foregroundColor === void 0 && (t.foregroundColor = t.fontColor);
  const n = typeof e.getRotation == "function" ? e.getRotation() : void 0;
  typeof n == "number" && (t.rotate = { ...t.rotate || {}, rotationAngle: n });
  const o = e.relationships, s = typeof o?.getAssociations == "function" ? o.getAssociations() : Array.from(o?.associations || []);
  return {
    options: t,
    relationships: {
      associations: s.map(({ parent: i, child: r, ...h }) => Le(h))
    }
  };
}
function se(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const o of e.nodes)
    for (const s of o.relationships.associations)
      t.has(s.id) || (t.add(s.id), n.push({ node: o, association: s }));
  return n;
}
const De = (e) => `${e ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function oe(e, t, n) {
  const o = e.nodes;
  if (t.ids)
    return t.ids.map((s) => o.find((i) => w(i) === s)).filter(Boolean);
  if (t.text !== void 0) {
    const s = De(t.text), i = o.filter(
      (r) => t.match === "contains" ? De(r.options.text).includes(s) : De(r.options.text) === s
    );
    if (i.length > 1 && t.all !== !0)
      throw new Y(
        "ambiguous_selector",
        400,
        `${n} "${t.text}" matches ${i.length} notes (${i.map(w).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: i.map((r) => ({ id: w(r), text: r.options.text ?? "" })) }
      );
    return i;
  }
  if (t.within) {
    const s = t.within;
    return o.filter((i) => {
      const r = G(i);
      return r.x >= s.x && r.y >= s.y && r.x + r.width <= s.x + s.width && r.y + r.height <= s.y + s.height;
    });
  }
  return t.groupId !== void 0 ? o.filter((s) => s.options.groupId === t.groupId) : t.all === !0 ? [...o] : [];
}
const ue = (e) => Math.round(e * 1e4) / 1e4, gt = (e) => Math.max(0, Math.min(1, e));
function no(e) {
  const t = gt(e.x), n = gt(e.y), o = [t, 1 - t, n, 1 - n], s = Math.min(...o);
  return s === o[0] ? { x: 0, y: ue(n) } : s === o[1] ? { x: 1, y: ue(n) } : s === o[2] ? { x: ue(t), y: 0 } : { x: ue(t), y: 1 };
}
function oo(e) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[e];
}
function Bt(e, t, n) {
  if (!n) return { ...e };
  const o = n * Math.PI / 180, s = e.x - t.x, i = e.y - t.y;
  return { x: t.x + s * Math.cos(o) - i * Math.sin(o), y: t.y + s * Math.sin(o) + i * Math.cos(o) };
}
function so(e, t) {
  const n = { x: e.x + e.width / 2, y: e.y + e.height / 2 }, o = Bt(t, n, -(e.rotation || 0));
  return { x: (o.x - e.x) / (e.width || 1), y: (o.y - e.y) / (e.height || 1) };
}
function io(e, t) {
  const n = { x: e.x + e.width / 2, y: e.y + e.height / 2 }, o = Bt({ x: e.x + t.x * e.width, y: e.y + t.y * e.height }, n, e.rotation || 0);
  return { x: ue(o.x), y: ue(o.y) };
}
function ro(e, t) {
  const n = so(e, t), o = (n.x - 0.5) * (e.width || 1), s = (n.y - 0.5) * (e.height || 1);
  if (Math.abs(o) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const i = o !== 0 ? e.width / 2 / Math.abs(o) : 1 / 0, r = s !== 0 ? e.height / 2 / Math.abs(s) : 1 / 0, h = Math.min(i, r);
  return no({ x: 0.5 + o * h / (e.width || 1), y: 0.5 + s * h / (e.height || 1) });
}
function ao(e) {
  const t = { ...e };
  return t.showParentArrow = e.showChildArrow !== !1, t.showChildArrow = !!e.showParentArrow, t.sourceAnchor = e.targetAnchor ?? null, t.targetAnchor = null, t;
}
const Ye = (e) => ({ ...G(e), rotation: Number(F(e, "rotationAngle")) || 0 }), co = (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 });
function lo(e, t, n, o, s, i) {
  const r = (d) => e.nodes.find(($) => w($) === d), h = (d) => {
    throw new Y("invalid_operation_plan", 400, `${s} ${d}`);
  }, m = (d) => {
    throw new Y("no_match", 409, `${s} names no note ${JSON.stringify(d)} on the slate.`);
  }, y = (d, $) => {
    d !== $ && (d.relationships.associations = d.relationships.associations.filter((x) => x !== n), $.relationships.associations.push(n));
  };
  let p = t;
  if (o.toNote !== void 0) {
    const d = r(o.toNote) ?? m(o.toNote);
    n.childId = w(d), delete n.targetPoint, n.targetAnchor = null;
  } else o.toPoint !== void 0 && (re(n) || (n.childId = `${xe}${i()}`), n.targetPoint = { x: o.toPoint.x, y: o.toPoint.y }, n.targetAnchor = null);
  if (o.fromNote !== void 0) {
    const d = r(o.fromNote) ?? m(o.fromNote);
    n.parentId = w(d), n.sourceAnchor = null, y(p, d), p = d;
  } else if (o.fromPoint !== void 0) {
    re(n) && h(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const d = r(n.childId) ?? m(n.childId), $ = ao(n);
    for (const x of Object.keys(n)) delete n[x];
    Object.assign(n, $, {
      parentId: w(d),
      childId: `${xe}${i()}`,
      targetPoint: { x: o.fromPoint.x, y: o.fromPoint.y }
    }), y(p, d), p = d;
  }
  n.parentId === n.childId && h(`cannot connect ${n.id} from a note to itself.`);
  const a = (d) => {
    if (d === "target" && re(n)) return n.targetPoint;
    const $ = r(d === "source" ? n.parentId : n.childId);
    if (!$) return null;
    const x = d === "source" ? n.sourceAnchor : n.targetAnchor;
    return x ? io(Ye($), x) : co(Ye($));
  }, c = (d, $, x) => {
    if (d === "target" && re(n)) {
      x && h(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const g = d === "source" ? "sourceAnchor" : "targetAnchor";
    if ($ === "follow") n[g] = null;
    else if ($ !== "pinned") n[g] = oo($);
    else if (!n[g]) {
      const k = r(d === "source" ? n.parentId : n.childId), v = a(d === "source" ? "target" : "source");
      k && v && (n[g] = ro(Ye(k), v));
    }
  };
  return o.ends !== void 0 && (c("source", o.ends, !1), c("target", o.ends, !1)), o.fromEnd !== void 0 && c("source", o.fromEnd, !0), o.toEnd !== void 0 && c("target", o.toEnd, !0), p;
}
function ho(e) {
  return {
    fromEnd: e.sourceAnchor ? "pinned" : "follow",
    toEnd: re(e) ? "free" : e.targetAnchor ? "pinned" : "follow"
  };
}
function Ht(e) {
  const { x: t, y: n, width: o, height: s } = e, i = e.rotationAngle || 0;
  if (!i) return { minX: t, minY: n, maxX: t + o, maxY: n + s };
  const r = t + o / 2, h = n + s / 2, m = i * Math.PI / 180, y = Math.cos(m), p = Math.sin(m);
  let a = 1 / 0, c = 1 / 0, d = -1 / 0, $ = -1 / 0;
  for (const [g, k] of [[t, n], [t + o, n], [t + o, n + s], [t, n + s]]) {
    const v = g - r, S = k - h, O = r + v * y - S * p, l = h + v * p + S * y;
    a = Math.min(a, O), c = Math.min(c, l), d = Math.max(d, O), $ = Math.max($, l);
  }
  const x = (g) => Math.round(g * 1e6) / 1e6;
  return { minX: x(a), minY: x(c), maxX: x(d), maxY: x($) };
}
function uo(e, t) {
  if (t.length < 2) return [];
  const n = t.map(Ht), o = Math.min(...n.map((y) => y.minX)), s = Math.max(...n.map((y) => y.maxX)), i = Math.min(...n.map((y) => y.minY)), r = Math.max(...n.map((y) => y.maxY)), h = (o + s) / 2, m = (i + r) / 2;
  return t.map((y, p) => {
    const a = n[p];
    let { x: c, y: d } = y;
    return e === "left" ? c += o - a.minX : e === "right" ? c += s - a.maxX : e === "centerH" ? c += h - (a.minX + a.maxX) / 2 : e === "top" ? d += i - a.minY : e === "bottom" ? d += r - a.maxY : e === "middle" && (d += m - (a.minY + a.maxY) / 2), { id: y.id, x: c, y: d };
  });
}
function po(e, t) {
  if (t.length < 3) return [];
  const n = t.map((c, d) => ({ box: c, index: d, b: Ht(c) })), o = e === "horizontal", s = (c) => o ? c.b.minX : c.b.minY, i = (c) => o ? c.b.maxX - c.b.minX : c.b.maxY - c.b.minY, r = [...n].sort((c, d) => s(c) - s(d) || c.index - d.index), h = s(r[0]), y = (r.reduce((c, d) => Math.max(c, s(d) + i(d)), -1 / 0) - h - r.reduce((c, d) => c + i(d), 0)) / (r.length - 1), p = /* @__PURE__ */ new Map();
  let a = h;
  for (const c of r) {
    const d = a - s(c);
    p.set(c.index, {
      id: c.box.id,
      x: o ? c.box.x + d : c.box.x,
      y: o ? c.box.y : c.box.y + d
    }), a += i(c) + y;
  }
  return n.map((c) => p.get(c.index));
}
function Me(e, t, n) {
  const o = Math.min(e.x + e.width + n - t.x, t.x + t.width + n - e.x), s = Math.min(e.y + e.height + n - t.y, t.y + t.height + n - e.y);
  return o > 0 && s > 0 ? { x: o, y: s } : null;
}
const fo = 4e6;
function mo(e, t, { gap: n = 20 } = {}) {
  const o = e.map((p) => ({ ...p })), s = t.map((p) => ({ ...p })), i = (p, a, c, d, $) => {
    const x = p.x + p.width / 2 - (a.x + a.width / 2), g = p.y + p.height / 2 - (a.y + a.height / 2);
    c.y <= c.x ? p.y += (g > 0 || g === 0 && $ > 0 ? 1 : -1) * c.y * d : p.x += (x > 0 || x === 0 && $ > 0 ? 1 : -1) * c.x * d;
  }, r = Math.max(1, o.length * (s.length + o.length / 2)), h = Math.max(1, Math.min(1e3, Math.floor(fo / r)));
  let m = !1;
  for (let p = 0; p < h; p += 1) {
    let a = !1;
    for (let c = 0; c < o.length; c += 1) {
      for (const d of s) {
        const $ = Me(o[c], d, n);
        $ && (i(o[c], d, $, 1, 1), a = !0);
      }
      for (let d = c + 1; d < o.length; d += 1) {
        const $ = Me(o[c], o[d], n);
        $ && (i(o[c], o[d], $, 0.5, -1), i(o[d], o[c], $, 0.5, 1), a = !0);
      }
    }
    if (!a) {
      m = !0;
      break;
    }
  }
  const y = (p) => Math.round(p * 100) / 100;
  for (const p of o)
    p.x = y(p.x), p.y = y(p.y);
  return m || go(o, s, n), o.map(({ id: p, x: a, y: c }) => ({ id: p, x: a, y: c }));
}
function go(e, t, n) {
  const o = [...t], s = [];
  for (const d of e)
    o.some(($) => Me(d, $, n)) ? s.push(d) : o.push(d);
  if (!s.length) return;
  const i = Math.min(...e.map((d) => d.x)), r = o.length ? Math.max(...o.map((d) => d.y + d.height)) + n : Math.min(...e.map((d) => d.y)), h = o.length ? Math.max(...o.map((d) => d.x + d.width)) : i, m = s.reduce((d, $) => d + ($.width + n) * ($.height + n), 0), y = Math.max(h - i, Math.sqrt(m) * 1.5, ...s.map((d) => d.width));
  let p = i, a = r, c = 0;
  for (const d of s)
    p > i && p + d.width > i + y && (p = i, a += c + n, c = 0), d.x = p, d.y = a, p += d.width + n, c = Math.max(c, d.height);
}
function yo(e, t, { gap: n = 48, obstacles: o = [] } = {}) {
  if (!e.length) return [];
  const s = new Map(e.map((l) => [l.id, l])), i = new Map(e.map((l) => [l.id, []])), r = new Map(e.map((l) => [l.id, 0]));
  for (const [l, u] of t)
    !s.has(l) || !s.has(u) || l === u || (i.get(l).push(u), r.set(u, r.get(u) + 1));
  const h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), y = [], p = (l) => {
    y.push(l), m.set(l, 0), h.set(l, []);
    const u = [l];
    for (; u.length; ) {
      const f = u.shift();
      for (const b of i.get(f))
        m.has(b) || (m.set(b, m.get(f) + 1), h.set(b, []), h.get(f).push(b), u.push(b));
    }
  };
  for (const l of e) r.get(l.id) === 0 && !m.has(l.id) && p(l.id);
  for (const l of e) m.has(l.id) || p(l.id);
  const a = [];
  for (const l of e) {
    const u = m.get(l.id);
    a[u] = Math.max(a[u] ?? 0, l.height);
  }
  const c = Math.min(...e.map((l) => l.x)), d = Math.min(...e.map((l) => l.y)), $ = [];
  a.forEach((l, u) => {
    $[u] = u === 0 ? d : $[u - 1] + a[u - 1] + n;
  });
  const x = /* @__PURE__ */ new Map(), g = (l) => {
    const u = h.get(l), f = u.reduce((I, A) => I + g(A), 0) + n * Math.max(0, u.length - 1), b = Math.max(s.get(l).width, f);
    return x.set(l, b), b;
  }, k = /* @__PURE__ */ new Map(), v = (l, u) => {
    const f = s.get(l), b = h.get(l), I = x.get(l), A = $[m.get(l)];
    if (!b.length) {
      k.set(l, { id: l, x: u + (I - f.width) / 2, y: A });
      return;
    }
    const M = b.reduce((E, R) => E + x.get(R), 0) + n * (b.length - 1);
    let T = u + (I - M) / 2;
    for (const E of b)
      v(E, T), T += x.get(E) + n;
    const z = k.get(b[0]), N = k.get(b[b.length - 1]), L = (z.x + s.get(b[0]).width / 2 + N.x + s.get(b[b.length - 1]).width / 2) / 2, _ = Math.min(Math.max(L - f.width / 2, u), u + I - f.width);
    k.set(l, { id: l, x: _, y: A });
  };
  let S = c;
  for (const l of y) {
    const u = g(l);
    v(l, S), S += u + n;
  }
  const O = e.map((l) => k.get(l.id));
  return bo(e, O, o, n);
}
function bo(e, t, n, o) {
  if (!n.length) return t;
  let s = 0;
  for (let i = 0; i <= n.length; i += 1) {
    let r = 0;
    if (t.forEach((h, m) => {
      const y = { ...e[m], x: h.x, y: h.y + s };
      for (const p of n)
        Me(y, p, o) && (r = Math.max(r, p.y + p.height + o - y.y));
    }), !r) break;
    s += r;
  }
  return s ? t.map((i) => ({ ...i, y: i.y + s })) : t;
}
function wo() {
  const e = "abcdefghijklmnopqrstuvwxyz0123456789";
  let t = "";
  for (let n = 0; n < 12; n += 1) t += e[Math.floor(Math.random() * e.length)];
  return t;
}
function xo(e) {
  const t = (i) => {
    const r = (parseInt(i, 16) || 0) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  }, n = (i) => 0.2126 * t(i.substr(1, 2)) + 0.7152 * t(i.substr(3, 2)) + 0.0722 * t(i.substr(-2)), o = (i, r) => {
    const [h, m] = [n(i), n(r)];
    return (Math.max(h, m) + 0.05) / (Math.min(h, m) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(e) ? e : "#7aa2c8";
  return o(s, "#ffffff") > o(s, "#000000") ? "#ffffff" : "#000000";
}
function $o(e, t, n) {
  return e.x < t.x + t.width + n && e.x + e.width + n > t.x && e.y < t.y + t.height + n && e.y + e.height + n > t.y;
}
function ko(e, t, n, o, s, i) {
  let r = e;
  for (let h = 0; h <= t.length; h += 1) {
    const m = t.filter((a) => r.some((c) => $o({ ...c, width: n, height: o }, a, i)));
    if (!m.length) return r;
    let y = 0, p = 0;
    s === "left" ? y = Math.min(...m.map((a) => a.x - i)) - Math.max(...r.map((a) => a.x + n)) : s === "above" ? p = Math.min(...m.map((a) => a.y - i)) - Math.max(...r.map((a) => a.y + o)) : s === "below" || s === "center" ? p = Math.max(...m.map((a) => a.y + a.height + i)) - Math.min(...r.map((a) => a.y)) : y = Math.max(...m.map((a) => a.x + a.width + i)) - Math.min(...r.map((a) => a.x)), r = r.map((a) => ({ x: a.x + y, y: a.y + p }));
  }
  return r;
}
function Ut(e, t) {
  if (t) {
    const n = e.nodes.find((s) => w(s) === t);
    if (n) return n;
    const o = e.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === t.trim().toLowerCase());
    if (o.length === 1) return o[0];
  }
  return [...e.nodes].sort((n, o) => G(o).x + G(o).width - (G(n).x + G(n).width))[0];
}
function Ge(e, t) {
  const n = t === "grid" ? Math.ceil(Math.sqrt(e)) : e;
  return Array.from({ length: e }, (o, s) => ({
    row: t === "column" ? s : t === "grid" ? Math.floor(s / n) : 0,
    column: t === "column" ? 0 : t === "grid" ? s % n : s
  }));
}
function vo(e, t, n, o) {
  const s = t.count, i = t.placement || {}, r = i.gap ?? (i.connect ? yn : 48);
  if (t.x !== void 0 && t.y !== void 0) {
    const c = i.arrangement || "row";
    return { points: Ge(s, c).map(({ row: $, column: x }) => ({
      x: t.x + x * (n + r),
      y: t.y + $ * (o + r)
    })), arrangement: c, gap: r };
  }
  const h = Ut(e, i.relativeTo), m = h ? G(h) : { x: 0, y: 0, width: 160, height: 100 }, y = i.direction || "right", p = i.arrangement || (["left", "right"].includes(y) ? "column" : "row"), a = Ge(s, p).map(({ row: c, column: d }) => {
    let $ = m.x + d * (n + r), x = m.y + c * (o + r);
    return y === "right" && ($ += m.width + r), y === "left" && ($ -= n + r), y === "below" && (x += m.height + r), y === "above" && (x -= o + r), { x: $, y: x };
  });
  return { points: ko(a, e.nodes.map(G), n, o, y, r), arrangement: p, gap: r };
}
function _o(e, t) {
  if (!e) return { childId: `${xe}${t()}` };
  const n = e.match(/->(__free_.+)$/);
  return { id: e, childId: n ? n[1] : `${xe}${e.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function Be(e, t) {
  if (!e.has(t)) return t;
  let n = 2;
  for (; e.has(`${t}~${n}`); ) n += 1;
  return `${t}~${n}`;
}
const He = (e, t) => JSON.stringify([e, t]);
function Ue(e, t, n) {
  return new Y(
    "id_taken",
    409,
    `${e} names ${t} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${t}s in a later operation.`,
    { ids: n }
  );
}
const yt = (e, t) => JSON.stringify(e) === JSON.stringify(t), So = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], We = (e) => JSON.parse(JSON.stringify(e)), Se = 1e6, bt = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, le = (e) => ({ id: w(e), ...G(e), rotationAngle: F(e, "rotationAngle") });
function Vo(e, t, n = {}) {
  const o = Te(n), s = Ae(n), i = n.idFactory || wo, r = Pe(e), h = eo(t, {
    ...n,
    existingNodeIds: r.nodes.map(w),
    existingConnectionIds: se(r).map(({ association: c }) => c.id)
  });
  if (!h.valid)
    throw new Y("invalid_operation_plan", 400, h.errors.join(" "), { errors: h.errors });
  const m = JSON.stringify(r), y = r.nodes.length, p = [], a = {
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
  if (t.operations.forEach((c, d) => {
    const $ = d + 1, x = `Operation ${$}`, g = { operation: $, kind: c.kind, matched: [], changed: [] };
    a.operations.push(g);
    const k = () => a.warnings.push(`${x} matched no notes.`), v = (l) => {
      a.skipped.push({ operation: $, id: w(l), reason: "locked" });
    }, S = (l) => {
      const u = r.nodes.length + l;
      if (l > 0 && u > s.notesPerSlate && u > y)
        throw new Y(
          "note_limit",
          422,
          `${x} would leave ${u} notes; a slate can hold at most ${s.notesPerSlate} notes.`,
          { limit: s.notesPerSlate, operation: $ }
        );
    }, O = (l, u) => {
      if (u > 0 && l > s.connectorsPerSlate)
        throw new Y(
          "connector_limit",
          422,
          `${x} would leave ${l} connectors; a slate can hold at most ${s.connectorsPerSlate} connectors.`,
          { limit: s.connectorsPerSlate, operation: $ }
        );
    };
    switch (c.kind) {
      case "add_nodes": {
        const l = c.preset ? Vt[c.preset] : void 0, u = c.placement?.connect === !0, f = u ? r.nodes.find((W) => w(W) === c.placement.relativeTo) : void 0;
        if (u && !f)
          throw new Y("no_match", 409, `${x} placement.relativeTo names no note on the slate to connect from.`, { operation: $ });
        if (f && f.options.isLocked === !0) {
          v(f);
          return;
        }
        const b = c.shape ?? l?.shape, I = f ? G(f) : void 0, A = typeof b == "string" && b.toLowerCase() === "triangle", M = b && typeof b == "object" ? Wt(b) : 0, T = c.media !== void 0 ? zt(c.media) : null;
        if (T && !T.ok) throw new Y("invalid_operation_plan", 400, `${x} media ${T.message}`, { operation: $ });
        const z = c.photo !== void 0 ? Dt(c.photo) : null;
        if (z && !z.ok) throw new Y("invalid_operation_plan", 400, `${x} photo ${z.message}`, { operation: $ });
        const N = T ? Rn : z?.ok ? Kn(z.photo.width, z.photo.height) : void 0, L = c.width ?? N?.width ?? l?.width ?? I?.width ?? (A ? 150 : M ? Math.round(M >= 1 ? 180 : 180 * M) : 180), _ = c.height ?? N?.height ?? l?.height ?? I?.height ?? (A ? 130 : M ? Math.round(M >= 1 ? 180 / M : 180) : 110), E = f ?? Ut(r, c.placement?.relativeTo), R = c.style?.backgroundColor || l?.style?.backgroundColor || E?.options.backgroundColor || "#7aa2c8", { points: P, arrangement: Z, gap: V } = vo(r, c, L, _), H = new Set(se(r).map(({ association: W }) => W.id)), ie = new Set(r.nodes.map(w)), U = (c.ids || []).filter((W) => ie.has(W));
        if (U.length && !n.replay) throw Ue(x, "note", U);
        const ye = P.map((W, Ce) => c.ids?.[Ce] || i());
        S(ye.filter((W) => !ie.has(W)).length), f && O(H.size + ye.filter((W) => !ie.has(W)).length, ye.length), P.forEach(({ x: W, y: Ce }, st) => {
          const J = ye[st];
          if (g.matched.push(J), ie.has(J)) return;
          const it = c.text ? c.count > 1 ? c.text.replace(/\{n\}/g, `${st + 1}`) : c.text : "", ve = f ? We(f.options) : void 0;
          if (ve) for (const ne of So) delete ve[ne];
          const te = ve ? { ...ve, id: J, name: J, text: it, width: L, height: _ } : {
            id: J,
            name: J,
            text: it,
            defaultShaped: !0,
            width: L,
            height: _,
            backgroundColor: R,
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
          b && C.shape.store(te, b, o), C.x.store(te, W, o), C.y.store(te, Ce, o), f || C.foregroundColor.store(te, xo(R), o);
          for (const [ne, je] of Object.entries(l?.style || {})) C[ne].store(te, je, o);
          for (const [ne, je] of Object.entries(c.style || {})) C[ne].store(te, je, o);
          if (T?.ok && Xn(te, T.media), z?.ok && Vn(te, z.photo), r.nodes.push({ options: te, relationships: { associations: [] } }), g.changed.push(J), a.created.push(J), f) {
            const ne = Be(H, we(w(f), J));
            H.add(ne), f.relationships.associations.push({ id: ne, parentId: w(f), childId: J, ...ze }), a.connected.push(ne);
          }
        });
        const { placement: Wo, ...Zt } = c;
        p.push({
          ...Zt,
          ids: ye,
          x: P[0].x,
          y: P[0].y,
          placement: { arrangement: Z, gap: V, ...f ? { relativeTo: w(f), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const l = oe(r, c.target, `${x} target`);
        g.matched = l.map(w), l.length || k();
        const u = [];
        for (const f of l) {
          if (f.options.isLocked === !0 && c.changes.locked !== !1) {
            v(f);
            continue;
          }
          const b = JSON.stringify(f.options);
          for (const [I, A] of Object.entries(c.changes))
            ke[I] || C[I].store(f.options, A, o);
          Oo(f.options, c.changes), u.push(w(f)), JSON.stringify(f.options) !== b && g.changed.push(w(f));
        }
        if (c.changes.order && u.length) {
          const f = new Set(u), b = r.nodes.map(w), I = r.nodes.filter((M) => f.has(w(M))), A = r.nodes.filter((M) => !f.has(w(M)));
          r.nodes = c.changes.order === "front" ? [...A, ...I] : [...I, ...A], r.nodes.forEach((M, T) => {
            const z = w(M);
            f.has(z) && b[T] !== z && !g.changed.includes(z) && g.changed.push(z);
          });
        }
        a.updated.push(...u), u.length && p.push({ kind: "update_nodes", target: { ids: u }, changes: c.changes });
        return;
      }
      case "delete_nodes": {
        const l = oe(r, c.target, `${x} target`);
        if (g.matched = l.map(w), l.length || k(), !c.target.ids && r.nodes.length > 1 && l.length === r.nodes.length && !Yt.test(n.userMessage || ""))
          throw new Y("invalid_operation_plan", 400, `${x} cannot delete every note without an explicit request.`);
        const f = /* @__PURE__ */ new Set();
        for (const b of l)
          b.options.isLocked === !0 ? v(b) : f.add(w(b));
        r.nodes = r.nodes.filter((b) => !f.has(w(b)));
        for (const b of r.nodes)
          b.relationships.associations = b.relationships.associations.filter(
            (I) => !f.has(I.parentId) && !f.has(I.childId)
          );
        g.changed = [...f], a.deleted.push(...f), f.size && p.push({ kind: "delete_nodes", target: { ids: [...f] } });
        return;
      }
      case "duplicate_nodes": {
        const l = oe(r, c.target, `${x} target`);
        g.matched = l.map(w), l.length || k();
        const u = c.offset ?? bn, f = new Set(r.nodes.map(w)), b = (c.ids || []).filter((N) => f.has(N));
        if (b.length && !n.replay) throw Ue(x, "note", b);
        const I = l.map((N, L) => c.ids?.[L] || i());
        S(I.filter((N) => !f.has(N)).length);
        for (const N of l) {
          const L = F(N, "x") + u.x, _ = F(N, "y") + u.y;
          if (Math.abs(L) > Se || Math.abs(_) > Se)
            throw new Y(
              "invalid_operation_plan",
              400,
              `${x} would put the copy of ${w(N)} at ${L}, ${_}; a note's position must be from -${Se} to ${Se}.`
            );
        }
        const A = new Map(l.map((N, L) => [w(N), I[L]])), M = /* @__PURE__ */ new Map();
        l.forEach((N, L) => {
          const _ = I[L];
          if (f.has(_)) return;
          const E = { options: { ...We(N.options), id: _, name: _ }, relationships: { associations: [] } };
          C.x.store(E.options, F(N, "x") + u.x, o), C.y.store(E.options, F(N, "y") + u.y, o), r.nodes.push(E), M.set(_, E), g.changed.push(_), a.created.push(_);
        });
        const T = new Set(se(r).map(({ association: N }) => N.id));
        let z = 0;
        for (const N of l) {
          const L = M.get(A.get(w(N)));
          if (L)
            for (const _ of N.relationships.associations) {
              const E = A.get(_.childId);
              if (!E || re(_)) continue;
              const R = Be(T, we(w(L), E));
              T.add(R), L.relationships.associations.push({ ...We(_), id: R, parentId: w(L), childId: E }), a.connected.push(R), z += 1;
            }
        }
        O(T.size, z), l.length && p.push({ kind: "duplicate_nodes", target: { ids: l.map(w) }, ids: I, offset: { ...u } });
        return;
      }
      case "connect_nodes": {
        const l = oe(r, c.from, `${x} from`), u = c.to?.point, f = u ? [] : oe(r, c.to, `${x} to`);
        (!l.length || !u && !f.length) && k();
        const b = l.length * (u ? 1 : f.length);
        if (b > s.connectorsPerOperation)
          throw new Y(
            "connector_limit",
            422,
            `${x} would join ${b} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const I = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map();
        for (const { association: L } of se(r)) {
          I.add(L.id);
          const _ = He(L.parentId, L.childId);
          A.has(_) || A.set(_, L.id);
        }
        const M = [], T = [], z = [];
        let N = 0;
        for (const L of l) {
          const _ = w(L), E = u ? [null] : f.filter((R) => w(R) !== _);
          if (L.options.isLocked === !0) {
            E.length && v(L), N += E.length;
            continue;
          }
          E.length && z.push(_);
          for (const R of E) {
            const P = c.ids?.[N];
            if (N += 1, !R) {
              const ie = _o(P, i), U = ie.id ?? we(_, ie.childId);
              if (I.has(U)) {
                n.replay || M.push(U), T.push(U), g.matched.push(U);
                continue;
              }
              L.relationships.associations.push({ id: U, parentId: _, childId: ie.childId, targetPoint: { ...u }, ...ze, ...c.style || {} }), I.add(U), T.push(U), g.matched.push(U), g.changed.push(U), a.connected.push(U);
              continue;
            }
            const Z = w(R), V = A.get(He(_, Z));
            if (V) {
              T.push(V), g.matched.push(V);
              continue;
            }
            if (P && I.has(P)) {
              n.replay || M.push(P), T.push(P), g.matched.push(P);
              continue;
            }
            const H = P || Be(I, we(_, Z));
            L.relationships.associations.push({ id: H, parentId: _, childId: Z, ...ze, ...c.style || {} }), I.add(H), A.set(He(_, Z), H), T.push(H), g.matched.push(H), g.changed.push(H), a.connected.push(H);
          }
        }
        if (M.length) throw Ue(x, "connector", M);
        if (I.size > s.connectorsPerSlate && g.changed.length)
          throw new Y(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${I.size}.`,
            { limit: s.connectorsPerSlate }
          );
        g.changed.length && p.push({
          kind: "connect_nodes",
          from: { ids: z },
          to: u ? { point: { ...u } } : { ids: f.map(w) },
          ids: T,
          ...c.style ? { style: c.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let l;
        if (c.connectionIds) {
          const u = new Set(c.connectionIds);
          l = se(r).filter(({ association: f }) => u.has(f.id));
        } else {
          const u = new Set(oe(r, c.from, `${x} from`).map(w)), f = new Set(oe(r, c.to, `${x} to`).map(w));
          l = se(r).filter(
            ({ association: b }) => u.has(b.parentId) && f.has(b.childId) || f.has(b.parentId) && u.has(b.childId)
          );
        }
        if (g.matched = l.map(({ association: u }) => u.id), l.length || a.warnings.push(`${x} matched no connectors.`), c.kind === "disconnect_nodes") {
          for (const { node: u, association: f } of l)
            u.relationships.associations = u.relationships.associations.filter((b) => b !== f);
          g.changed = [...g.matched], a.disconnected.push(...g.matched), l.length && p.push({ kind: "disconnect_nodes", connectionIds: g.matched });
          return;
        }
        for (const { node: u, association: f } of l) {
          const b = JSON.stringify([w(u), f]), I = Object.entries(c.changes).filter(([M]) => !Qe.includes(M));
          for (const [M, T] of I) f[ae[M].field || M] = T;
          const A = lo(r, u, f, c.changes, x, i);
          JSON.stringify([w(A), f]) !== b && g.changed.push(f.id);
        }
        a.connectionsUpdated.push(...g.matched), l.length && p.push({ kind: "update_connections", connectionIds: g.matched, changes: c.changes });
        return;
      }
      case "arrange_nodes": {
        const l = oe(r, c.target, `${x} target`);
        g.matched = l.map(w), l.length || k();
        const u = l.filter((_) => _.options.isLocked !== !0 ? !0 : (v(_), !1));
        if (!u.length) return;
        const f = c.layout;
        let b;
        if (bt[f]) b = uo(bt[f], u.map(le));
        else if (f === "distribute-horizontal" || f === "distribute-vertical")
          b = po(f === "distribute-horizontal" ? "horizontal" : "vertical", u.map(le));
        else if (f === "tidy") {
          const _ = new Set(u.map(w)), E = r.nodes.filter((R) => !_.has(w(R))).map(le);
          b = mo(u.map(le), E, { gap: c.gap ?? 20 });
        } else if (f === "tree") {
          const _ = se(r).filter(({ association: P }) => !re(P)).map(({ association: P }) => [P.parentId, P.childId]), E = new Set(u.map(w)), R = r.nodes.filter((P) => !E.has(w(P))).map(le);
          b = yo(u.map(le), _, { gap: c.gap ?? 48, obstacles: R });
        }
        if (b) {
          const _ = new Map(u.map((E) => [w(E), E]));
          for (const E of b) {
            const R = _.get(E.id), P = [F(R, "x"), F(R, "y")];
            C.x.store(R.options, E.x, o), C.y.store(R.options, E.y, o), yt(P, [E.x, E.y]) || g.changed.push(E.id);
          }
          a.updated.push(...u.map(w)), p.push({ kind: "arrange_nodes", target: { ids: u.map(w) }, layout: c.layout, ...c.gap !== void 0 ? { gap: c.gap } : {} });
          return;
        }
        const I = u.map(G), A = c.gap ?? 48, M = Math.min(...I.map((_) => _.x)), T = Math.min(...I.map((_) => _.y)), z = Math.max(...I.map((_) => _.width), 120), N = Math.max(...I.map((_) => _.height), 80), L = Ge(u.length, c.layout === "circle" ? "row" : c.layout);
        u.forEach((_, E) => {
          const R = [F(_, "x"), F(_, "y")];
          let P, Z;
          if (c.layout === "circle") {
            const V = Math.max(180, u.length * 35), H = Math.PI * 2 * E / u.length;
            P = M + V + Math.cos(H) * V, Z = T + V + Math.sin(H) * V;
          } else
            P = M + L[E].column * (z + A), Z = T + L[E].row * (N + A);
          C.x.store(_.options, P, o), C.y.store(_.options, Z, o), yt(R, [P, Z]) || g.changed.push(w(_));
        }), a.updated.push(...u.map(w)), p.push({ kind: "arrange_nodes", target: { ids: u.map(w) }, layout: c.layout, ...c.gap !== void 0 ? { gap: A } : {} });
        return;
      }
      case "update_slate": {
        const l = c.changes, u = JSON.stringify(r);
        for (const [f, b] of Object.entries(pe))
          l[f] !== void 0 && b.store(r, l[f]);
        JSON.stringify(r) !== u && g.changed.push("slate"), p.push({ kind: "update_slate", changes: l });
        return;
      }
    }
  }), n.requireMatches && a.warnings.length) {
    const c = a.warnings[0];
    throw new Y("no_match", 409, c, { operation: Number(c.match(/^Operation (\d+)/)?.[1]) });
  }
  return a.unchanged = JSON.stringify(r) === m, { slate: r, materializedPlan: { message: t.message.trim(), operations: p }, report: a };
}
function Oo(e, t) {
  const n = t.shape;
  if (!n || typeof n != "object" || e.shape !== "custom" || t.width !== void 0 && t.height !== void 0) return;
  const o = Wt(n);
  if (!o) return;
  const s = (i) => Math.round(Math.min(5e3, Math.max(20, i)));
  t.height !== void 0 ? e.width = s(Number(e.height) * o) : e.height = s(Number(e.width || 180) / o);
}
function Wt(e) {
  const t = Ze(e);
  return t.ok && t.shape.aspect > 0 ? Math.min(10, Math.max(0.1, t.shape.aspect)) : 0;
}
const wt = ["id", ...Object.keys(C), "image", "media", "photo", "styleRole"], Oe = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), $e = (e) => e.options.isComment === !0;
function Xt(e, t) {
  const n = e.options, o = (i) => !t || t.includes(i), s = { id: w(e) };
  for (const [i, r] of Object.entries(C)) {
    if (!o(i)) continue;
    const h = r.read(n);
    s[i] = h === void 0 ? null : h;
  }
  return o("image") && (s.image = n.image || null), o("media") && (s.media = Fn(n)), o("photo") && (s.photo = Jn(n)), o("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function Ft(e) {
  const t = re(e), n = { id: e.id, from: e.parentId, to: t ? null : e.childId };
  for (const [s, i] of Object.entries(ae)) {
    if (Qe.includes(s)) continue;
    const r = e[i.field ?? s];
    n[s] = r === void 0 ? null : r;
  }
  t && (n.toPoint = e.targetPoint ?? null);
  const o = ho(e);
  return (o.fromEnd !== "follow" || o.toEnd !== "follow") && Object.assign(n, o), n;
}
const me = (e) => new Y("invalid_selection", 400, e);
function Io(e) {
  const t = {};
  if (e.ids !== void 0 && (t.ids = e.ids), e.within !== void 0 && (t.within = e.within), e.groupId !== void 0 && (t.groupId = e.groupId), e.q !== void 0)
    t.text = e.q, t.all = !0, e.match !== void 0 && (t.match = e.match);
  else if (e.match !== void 0)
    throw me("match goes with q.");
  if (!Object.keys(t).length) return null;
  const n = he(t, "selection").map(
    (o) => o.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw me(n.join(" "));
  return t;
}
const Eo = (e) => btoa(encodeURIComponent(JSON.stringify(e))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function Lo(e) {
  try {
    const { after: t, at: n } = JSON.parse(decodeURIComponent(atob(e.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof t == "string" && t && Number.isSafeInteger(n) && n >= 0) return { after: t, at: n };
  } catch {
  }
  throw me("cursor is not one this slate gave. Read again from the first page.");
}
function Mo(e, { after: t, at: n }) {
  let o = -1;
  if (e.forEach((s, i) => {
    w(s) === t && (o < 0 || Math.abs(i - n) < Math.abs(o - n)) && (o = i);
  }), o < 0) throw me("The note this cursor continues from is gone. Read again from the first page.");
  return o + 1;
}
function No(e) {
  if (!e.length) return null;
  const t = e.map(G), n = Math.min(...t.map((r) => r.x)), o = Math.min(...t.map((r) => r.y)), s = Math.max(...t.map((r) => r.x + r.width)), i = Math.max(...t.map((r) => r.y + r.height));
  return { x: n, y: o, width: s - n, height: i - o };
}
function Jo(e, t = {}) {
  const n = Pe(e), o = n.nodes.filter((k) => !$e(k)), s = t.fields;
  if (s !== void 0) {
    const k = s.filter((v) => !wt.includes(v));
    if (k.length) throw me(`Unknown note field: ${k.join(", ")}. Choose from ${wt.join(", ")}.`);
  }
  const i = t.limit ?? Oe.notes;
  if (!Number.isInteger(i) || i < 1 || i > Oe.maxNotes)
    throw me(`limit must be a whole number from 1 to ${Oe.maxNotes}.`);
  const r = t.maxChars ?? Oe.maxChars, h = Io(t), m = h ? oe({ ...n, nodes: o }, h, "selection") : o;
  let y = 0;
  t.cursor !== void 0 && (y = Mo(m, Lo(t.cursor)));
  const p = new Set(n.nodes.filter($e).map(w)), a = /* @__PURE__ */ new Map();
  for (const { association: k } of se(n)) {
    if (p.has(k.parentId) || p.has(k.childId)) continue;
    const v = a.get(k.parentId) ?? [];
    v.push(k), a.set(k.parentId, v);
  }
  const c = [], d = [];
  let $ = 0, x = y;
  for (; x < m.length && c.length < i; x += 1) {
    const k = m[x], v = Xt(k, s), S = (a.get(w(k)) ?? []).map(Ft), O = JSON.stringify(v).length + JSON.stringify(S).length;
    if (c.length && $ + O > r) break;
    $ += O, c.push(v), d.push(...S);
  }
  const g = c[c.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: An(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: No(o),
    nodeCount: m.length,
    nodes: c,
    connections: d,
    nextCursor: x < m.length && g ? Eo({ after: g.id, at: x - 1 }) : null
  };
}
const To = [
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
function Qo(e) {
  const t = Pe(e), n = new Set(t.nodes.filter($e).map(w)), o = {};
  for (const i of To) t.options[i] !== void 0 && (o[i] = t.options[i]);
  const s = t.nodes.filter((i) => !n.has(w(i))).map((i) => ({
    options: i.options,
    relationships: {
      ...i.relationships,
      associations: i.relationships.associations.filter((r) => !n.has(r.childId))
    }
  }));
  return { options: o, nodes: s, shareId: `${e?.shareId ?? t.options.shareId ?? ""}` };
}
const Ao = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], Po = [
  "lineColor",
  "lineWidth",
  "lineOpacity",
  "lineType",
  "lineCurveType",
  "lineCurviness",
  "showParentArrow",
  "showChildArrow"
];
function es(e) {
  const t = Pe(e), n = t.nodes.filter((r) => !$e(r)), o = new Set(t.nodes.filter($e).map((r) => r.options.id)), s = n.slice(0, 150).map((r) => {
    const h = Xt(r, Ao);
    return {
      id: h.id,
      text: `${h.text ?? ""}`.replace(/\s+/g, " ").trim().slice(0, 240),
      shape: h.shape,
      x: h.x,
      y: h.y,
      width: Number(h.width ?? 120),
      height: Number(h.height ?? 80),
      ...h.rotationAngle ? { rotationAngle: h.rotationAngle } : {},
      ...h.locked === !0 ? { locked: !0 } : {},
      ...h.templateCategory ? { templateCategory: h.templateCategory } : {},
      ...h.hiddenControls?.length ? { hiddenControls: h.hiddenControls } : {}
    };
  }), i = se(t).filter(({ association: r }) => !o.has(r.parentId) && !o.has(r.childId)).slice(0, 250).map(({ association: r }) => {
    const h = Ft(r);
    return {
      id: h.id,
      from: h.from,
      to: h.to,
      ..."toPoint" in h ? { toPoint: h.toPoint } : {},
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in h ? { fromEnd: h.fromEnd, toEnd: h.toEnd } : {},
      label: h.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
      ...Object.fromEntries(Po.map((m) => [m, h[m] ?? void 0]))
    };
  });
  return {
    name: t.options.name || "",
    description: t.options.description || "",
    nodeCount: n.length,
    nodes: s,
    connections: i
  };
}
const Co = /^Operation (\d+) (.+)$/s, jo = {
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
function xt(e) {
  const t = [...new Set(e)].sort((o, s) => o - s), n = [];
  for (let o = 0; o < t.length; o += 1) {
    let s = o;
    for (; s + 1 < t.length && t[s + 1] === t[s] + 1; ) s += 1;
    n.push(s > o ? `${t[o]}–${t[s]}` : String(t[o])), o = s;
  }
  return n.join(", ");
}
function ts(e) {
  return String(e ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((t) => t.trim()).filter(Boolean);
}
function qt(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const o = String(n ?? "").trim();
    if (!o) continue;
    const s = Co.exec(o), i = s ? s[2] : o, r = s ? `op:${i}` : `plan:${o}`, h = t.get(r) ?? { problem: i, operations: [], message: "" };
    s && h.operations.push(Number(s[1])), t.set(r, h);
  }
  for (const n of t.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [o, ...s] = n.problem.split(" "), i = jo[o];
      n.message = i ? `Operations ${xt(n.operations)} ${[i, ...s].join(" ")}` : `Operations ${xt(n.operations)}: ${n.problem}`;
    }
  return [...t.values()];
}
const Ro = (e) => ge.filter((t) => Ne[t].includes(e));
function zo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const { problem: n } of qt(e)) {
    if (/^count must be an integer/.test(n)) {
      t.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const o = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (o) {
      const s = o[1], i = Ro(s);
      s === "connectionIds" ? t.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : i.length ? t.add(`${s} belongs to ${i.join(", ")} only.`) : t.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && t.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && t.add(`kind is one of ${ge.join(", ")}.`);
  }
  return [...t];
}
function ns(e = {}) {
  const t = Te(e), n = (o, s) => Object.fromEntries(Object.entries(o).map(([i, r]) => [i, { ...K(s(r)), description: r.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(ge.map((o) => [o, { fields: Ne[o].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(C, (o) => o.spec(t)), ...n(ke, (o) => o.spec) },
    noteStyleKeys: [...Ke],
    connectorKeys: n(ae, (o) => o.spec),
    connectorStyleKeys: [...et],
    slateKeys: Object.fromEntries(
      Object.entries(pe).map(([o, s]) => [
        o,
        { ...o === "background" ? Tt() : o === "style" ? Lt() : K(s.spec), description: s.description }
      ])
    ),
    selector: At(),
    layouts: [...Ve],
    presets: [...Je],
    limits: Ae(e),
    shapes: t.shapes,
    fonts: t.fonts,
    animations: t.animations,
    effects: t.effects,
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
function Do(e = {}, t = {}) {
  const n = Te(e), o = Ae(e), s = (a) => {
    const c = K(C[a].spec(n));
    return t.modelTool ? an(c) : c;
  }, i = (a) => Object.fromEntries(a.map((c) => [c, s(c)])), r = (a) => Object.fromEntries(a.map((c) => [c, { ...s(c), description: C[c].description }])), h = (a) => Object.fromEntries(a.map((c) => [c, K(ae[c].spec)])), m = At(), y = { type: "array", items: { type: "string" } }, p = Gt();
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
        description: Yo(o.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${p}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...ge], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: o.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${o.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...i(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...Je],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...y, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. An id already in use is refused." },
            connectionIds: {
              ...y,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...K({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...kt] },
                arrangement: { type: "string", enum: [...vt] },
                gap: { type: "number", minimum: 0, maximum: 2e3 },
                connect: { type: "boolean" }
              }
            },
            // Not in a model's tool: a model asks the host's add-media action, which fetches and stores the poster.
            ...t.modelTool ? {} : { media: {
              type: "object",
              additionalProperties: !1,
              required: ["url"],
              description: "add_nodes, count 1, no shape, preset or text: a media note, a video from YouTube, Vimeo or Loom drawn as its poster with a play button; it plays where it sits when someone presses play, never on its own. Hosts add videos through their own add-media action, which fetches the title and stores the poster.",
              properties: {
                url: { type: "string", maxLength: q.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: q.titleLength },
                author: { type: "string", maxLength: q.authorLength },
                start: { type: "integer", minimum: 1, maximum: q.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: q.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
                posterWidth: { type: "number", minimum: 1, maximum: 1e4 },
                posterHeight: { type: "number", minimum: 1, maximum: 1e4 }
              }
            } },
            // Not in a model's tool: a photo comes from a person's phone through the host's add-photo action, which cleans and stores it.
            ...t.modelTool ? {} : { photo: {
              type: "object",
              additionalProperties: !1,
              required: ["url", "width", "height"],
              description: "add_nodes, count 1, no shape, preset, text or media: a photo note, a picture the host stored, drawn as the whole note at 320 on its longer side. Hosts add photos through their own add-photo action, which turns the picture upright, shrinks it and removes its location data.",
              properties: {
                url: { type: "string", maxLength: ee.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: ee.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: ee.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: ee.altLength, description: "What the photo shows, for a screen reader." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...i(Ke), ...h(et) }
            },
            target: m,
            from: m,
            to: {
              ...m,
              description: `${m.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...m.properties, point: K({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...Ve],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(pe).join(", ")}.`,
              properties: {
                ...r(Object.keys(C)),
                ...Object.fromEntries(Object.entries(ke).map(([a, c]) => [a, K(c.spec)])),
                ...h(Object.keys(ae)),
                ...Object.fromEntries(
                  Object.entries(pe).map(([a, c]) => [a, a === "background" ? Tt() : a === "style" ? Lt() : K(c.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function Gt() {
  return ge.map((e) => `${e}: ${Ne[e].filter((t) => t !== "kind").join(", ")}`).join("; ");
}
function Yo(e = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${Gt()}.`,
    `add_nodes requires count (1 to ${e}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const os = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: Do({}, { modelTool: !0 })
});
function ss(e) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...qt(e).map((n) => n.message), ...zo(e)].join(" ")}`;
}
function is(e) {
  if (typeof e?.message == "string" && e.message.trim()) return e.message.trim();
  const t = (e?.operations || []).reduce(
    (n, o) => n + (o.kind === "add_nodes" ? o.count || 0 : 1),
    0
  );
  return `Done — I applied ${t} ${t === 1 ? "change" : "changes"} to the slate.`;
}
const Bo = /^\s*-?\d+(?:\.\d+)?\s*$/, Ho = /^\s*\d+\s*$/, Uo = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
};
function rs(e) {
  if (!j(e) || !Array.isArray(e.operations)) return { plan: e, changes: [] };
  const t = [], n = e.operations.map((o, s) => {
    if (!j(o) || typeof o.kind != "string") return o;
    const i = `Operation ${s + 1}`, r = Uo[o.kind];
    if (!r) return o;
    const h = { ...o };
    for (const [m, y] of Object.entries(r)) {
      const p = h[m];
      typeof p == "string" && (y === "integer" ? Ho : Bo).test(p) && (h[m] = Number(p), t.push(`${i} ${m} ${JSON.stringify(p)} read as ${h[m]}.`));
    }
    return o.kind === "add_nodes" && h.count === void 0 && Array.isArray(h.ids) && h.ids.length > 0 && h.ids.every((m) => typeof m == "string" && m.length > 0) && (h.count = h.ids.length, t.push(`${i} count read as ${h.count}, one note per id.`)), h;
  });
  return t.length ? { plan: { ...e, operations: n }, changes: t } : { plan: e, changes: t };
}
export {
  cn as BORDER_STYLES,
  ae as CONNECTOR_KEYS,
  et as CONNECTOR_STYLE_KEYS,
  xn as DEFAULT_FONTS,
  To as DOCUMENT_OPTION_KEYS,
  dn as EFFECTS,
  Ve as LAYOUTS,
  wn as LIMITS,
  qo as MEDIA_FRAME_ORIGINS,
  jn as MEDIA_HOST_NAMES,
  q as MEDIA_LIMITS,
  Rn as MEDIA_NOTE_SIZE,
  Pt as MEDIA_PROVIDERS,
  ke as NODE_INTENT_KEYS,
  C as NODE_KEYS,
  Ke as NODE_STYLE_KEYS,
  wt as NOTE_READ_KEYS,
  Ne as OPERATION_FIELDS,
  Y as OperationPlanError,
  ee as PHOTO_LIMITS,
  qn as PHOTO_NOTE_LONG_SIDE,
  Je as PRESETS,
  Oe as READ_LIMITS,
  pe as SLATE_KEYS,
  ge as SLATE_OPERATION_KINDS,
  os as SLATE_OPERATION_TOOL,
  uo as alignPositions,
  Vo as applyPlanToJSON,
  An as backgroundOf,
  Ae as contractLimits,
  Te as contractLists,
  ns as describeOperations,
  po as distributePositions,
  qt as groupPlanErrors,
  Go as isMediaUrl,
  Zo as mediaEmbedUrl,
  Ko as mediaLabel,
  is as naturalOperationFallback,
  rs as normalizePlan,
  Gt as operationFieldsByKind,
  ss as operationPlanRetryPrompt,
  xt as operationRanges,
  Yo as operationsDescription,
  Rt as parseMediaUrl,
  nt as parseStart,
  Kn as photoNoteSize,
  zo as planErrorHints,
  ts as planErrorsOf,
  Ft as readConnector,
  Fn as readMedia,
  zt as readMediaValue,
  Xt as readNote,
  Jn as readPhoto,
  Dt as readPhotoValue,
  Jo as readSlate,
  Ht as rotatedBounds,
  Do as slateOperationPlanSchema,
  Vn as storePhoto,
  es as summarizeSlate,
  mo as tidyPositions,
  Qo as toSlateDocument,
  Pe as toStoredSlate,
  yo as treePositions,
  eo as validatePlan
};
