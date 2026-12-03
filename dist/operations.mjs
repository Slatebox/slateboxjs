import { g as cn, p as dn } from "./ShapeRegistry-BvIK7gSF.mjs";
import { SHAPE_LIMITS as Ut, prepareShape as ne, storeCustomShape as ln } from "./shapes.mjs";
import { N as hn } from "./NoteDefaults-BjVBa8YH.mjs";
const lt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", un = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${lt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${lt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${lt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${lt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${lt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${lt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${lt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
function pn() {
  return { ...un };
}
function L(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
const ue = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, fn = /^https?:\/\/[^\s]+$/i, Oe = 2e3, mn = /^[A-Za-z0-9_-]{1,64}$/;
function Ct(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase();
  return t.find((o) => o.toLowerCase() === n);
}
function D(t, e, n) {
  switch (t.type) {
    case "string":
      return e === null && t.nullable ? null : typeof e != "string" ? `${n} must be a string.` : e.length > t.maxLength ? `${n} must be at most ${t.maxLength} characters.` : t.minLength && e.trim().length < t.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof e != "number" || !Number.isFinite(e) || e < t.min || e > t.max ? `${n} must be a number from ${t.min} to ${t.max}.` : null;
    case "boolean":
      return typeof e == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return e === null && t.nullable || (t.caseless ? Ct(t.values, e) : t.values.find((s) => s === e)) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")}.`;
    case "shape": {
      if (e && typeof e == "object" && !Array.isArray(e)) {
        const o = ne(e);
        return o.ok ? null : `${n} is not a usable custom shape: ${o.message}`;
      }
      return Ct(t.values, e) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(e) && e.every((o) => typeof o == "string" && t.values.includes(o)) && new Set(e).size === e.length ? null : `${n} must be a list of different values from: ${t.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof e == "string" && ue.test(e.trim()) ? null : `${n} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return L(e) && Object.keys(e).every((o) => o === "x" || o === "y") && [e.x, e.y].every((o) => typeof o == "number" && Number.isFinite(o) && Math.abs(o) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return L(e) ? null : `${n} must be an object.`;
    case "lineStyles": {
      const o = `${n} must be a list of at most ${t.max} paragraph styles, each null or {fontSize (1 to 500), color, weight ("normal" or "bold")}.`;
      if (!Array.isArray(e) || e.length > t.max) return o;
      for (const s of e)
        if (s !== null && (!L(s) || !Object.keys(s).every((i) => i === "fontSize" || i === "color" || i === "weight") || s.fontSize !== void 0 && (typeof s.fontSize != "number" || !Number.isFinite(s.fontSize) || s.fontSize < 1 || s.fontSize > 500) || s.color !== void 0 && (typeof s.color != "string" || !ue.test(s.color.trim())) || s.weight !== void 0 && s.weight !== "normal" && s.weight !== "bold"))
          return o;
      return null;
    }
    case "url":
      return e === null && t.nullable || typeof e == "string" && e.length <= Oe && fn.test(e.trim()) ? null : `${n} must be an http or https address${t.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return e === null && t.nullable || typeof e == "string" && mn.test(e) ? null : `${n} must be 1 to 64 letters, digits, _ or -${t.nullable ? ", or null" : ""}.`;
  }
}
function tt(t) {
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
      return { oneOf: [{ type: "string", enum: [...t.values] }, gn()] };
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
        maxLength: Oe,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: t.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
  }
}
function gn() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: Ut.maxName },
      d: { type: "string", minLength: 1, maxLength: Ut.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: Ut.maxName } }
      }
    }
  };
}
function yn(t) {
  return Array.isArray(t.oneOf) && t.oneOf[0]?.type === "string" && t.oneOf[0]?.enum ? { ...t.oneOf[0], ...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "oneOf")) } : t;
}
const H = (t) => ({
  store: (e, n) => {
    e[t] = n;
  },
  read: (e) => e[t]
}), bn = ["solid", "dashed", "dotted", "combo"], wn = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), xn = ["front", "back"], kn = ["left", "middle", "right"], $n = ["top", "middle", "bottom"], vn = 50, Zt = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), pe = Object.keys(Zt), C = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...H("text") },
  shape: {
    spec: (t) => ({ type: "shape", values: t.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (t, e, n) => {
      if (delete t.ink, e && typeof e == "object") {
        const s = ne(e);
        s.ok && ln(t, s.shape);
        return;
      }
      const o = Ct(n.shapes, e);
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
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...H("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...H("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (t, e) => {
      t.rotate = { ...t.rotate || {}, rotationAngle: e }, delete t.rotationAngle;
    },
    read: (t) => Number(t.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...H("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (t, e) => {
      t.foregroundColor = e, t.fontColor = e;
    },
    read: (t) => t.fontColor ?? t.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...H("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...H("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...H("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: bn }),
    description: "Border line style.",
    ...H("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...H("opacity") },
  fontFamily: {
    spec: (t) => ({ type: "enum", values: t.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (t, e, n) => {
      t.fontFamily = Ct(n.fonts, e);
    },
    read: (t) => t.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...H("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: kn }), description: "Horizontal text alignment.", ...H("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: $n }), description: "Vertical text alignment.", ...H("textYAlign") },
  textOffset: {
    spec: () => ({ type: "point" }),
    description: "Moves the words from where their alignment puts them, in canvas units: {x: 0, y: 24} lowers them 24 (room for an icon above centred words). {x: 0, y: 0} for none.",
    store: (t, e) => {
      !e.x && !e.y ? delete t.textOffset : t.textOffset = { x: e.x, y: e.y };
    },
    read: (t) => ({ x: Number(t.textOffset?.x) || 0, y: Number(t.textOffset?.y) || 0 })
  },
  textLines: {
    spec: () => ({ type: "lineStyles", max: vn }),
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
    spec: () => ({ type: "list", values: pe }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (t, e) => {
      for (const [n, o] of Object.entries(Zt)) t[o] = !e.includes(n);
    },
    read: (t) => pe.filter((e) => t[Zt[e]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (t, e) => {
      t.isLocked = e;
    },
    read: (t) => t.isLocked === !0
  }
}, Et = {
  order: {
    spec: { type: "enum", values: xn },
    description: "Bring the note to the front or send it to the back."
  }
}, Sn = [...Object.keys(C), ...Object.keys(Et)], _n = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), oe = Object.keys(C).filter((t) => !_n.has(t)), wt = [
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
], Rt = {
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
}, Ee = ["left", "right", "above", "below", "center"], Me = ["row", "column", "grid"], In = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], On = ["distribute-horizontal", "distribute-vertical"], se = ["row", "column", "grid", "circle", ...In, ...On, "tidy", "tree"], ie = ["text", "sticky"], En = 75, Mn = Object.freeze({ x: 20, y: 20 }), An = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), qt = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, fe = 200, Nn = Object.freeze([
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
function Dt(t = {}) {
  return {
    shapes: [...t.shapes ?? cn()],
    fonts: [...t.fonts ?? Nn],
    animations: Object.keys(pn()),
    effects: [...wn]
  };
}
function Yt(t = {}) {
  return { ...An, ...t.limits || {} };
}
class Y extends Error {
  constructor(e, n, o, s) {
    super(o), this.name = "OperationPlanError", this.code = e, this.status = n, s && (this.details = s);
  }
}
const Tn = ["bezier", "orthogonal", "straight", "linear", "curved"], Pn = ["cubic", "quadratic"], Cn = ["solid", "dashed", "dotted"], Ln = ["follow", "pinned"], me = ["follow", "pinned", "top", "right", "bottom", "left"], dt = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: Tn }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: Pn }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: Cn }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: Ln },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: me },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: me },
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
}, re = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], ae = Object.keys(dt).filter((t) => !re.includes(t)), Ht = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, It = "__free_", Ae = ["linear", "radial"], Ne = ["horizontal", "vertical", "diagonal"], ce = ["cover", "contain", "repeat"], Lt = 0.8, Te = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, Pe = 2e3;
function jn(t) {
  return typeof t == "string" && t.length <= Pe && Te.test(t) && !/(^|\/)\.\.(\/|$)/.test(t);
}
const At = (t) => ({
  store: (e, n) => {
    e.options[t] = n;
  }
}), ge = (t) => ({
  store: (e, n) => {
    e.options.viewPort = { ...e.options.viewPort || {}, [t]: n };
  }
}), gt = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ...At("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ...At("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors, direction?, angle?}} or {color, picture: {url, fit?, dim?}}. A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (t, e) => {
      const n = { ...t.options.containerStyle || {}, ...Bn(e) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      t.options.containerStyle = n;
      const o = t.options.style;
      if (L(o) && typeof o.id == "string") {
        const s = { ...L(o.overrides) ? o.overrides : {}, bg: e.color }, i = Fn(e);
        i ? s.background = i : delete s.background, t.options.style = { ...o, overrides: s };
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
    ...At("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ...At("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...ge("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...ge("snapToObjects") },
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
  }
};
function Ce(t, e) {
  if (!L(t)) return [`${e} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(t))
    s !== "color" && s !== "gradient" && s !== "picture" && n.push(`${e} has an unknown field: ${s}.`);
  const o = D({ type: "color" }, t.color, `${e}.color`);
  if (o && n.push(o), t.gradient !== void 0 && t.picture !== void 0 && n.push(`${e} is a gradient or a picture, not both.`), t.picture !== void 0 && n.push(...zn(t.picture, `${e}.picture`)), t.gradient !== void 0) {
    const s = t.gradient;
    if (!L(s)) return [...n, `${e}.gradient must be an object {type, colors, direction?, angle?}.`];
    for (const r of Object.keys(s))
      ["type", "colors", "direction", "angle"].includes(r) || n.push(`${e}.gradient has an unknown field: ${r}.`);
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${e}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const i = D({ type: "enum", values: Ae }, s.type, `${e}.gradient.type`);
    if (i && n.push(i), s.direction !== void 0) {
      const r = D({ type: "enum", values: Ne }, s.direction, `${e}.gradient.direction`);
      r && n.push(r);
    }
    !Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${e}.gradient.colors must list 2 to 8 colours.`) : s.colors.forEach((r, h) => {
      const m = D({ type: "color" }, r, `${e}.gradient.colors[${h}]`);
      m && n.push(m);
    });
  }
  return n;
}
function zn(t, e) {
  if (!L(t)) return [`${e} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const o of Object.keys(t))
    ["url", "fit", "dim"].includes(o) || n.push(`${e} has an unknown field: ${o}.`);
  if (jn(t.url) || n.push(`${e}.url must be an https address or a file this app stored (a path such as /files/...).`), t.fit !== void 0) {
    const o = D({ type: "enum", values: ce }, t.fit, `${e}.fit`);
    o && n.push(o);
  }
  return t.dim !== void 0 && (typeof t.dim != "number" || !Number.isFinite(t.dim) || t.dim < 0 || t.dim > Lt) && n.push(`${e}.dim must be a number from 0 to ${Lt}.`), n;
}
const Rn = /^[a-z][a-z-]{0,39}$/, Dn = ["bg", "palette", "fonts", "background"];
function Yn(t, e, n) {
  if (t === null) return [];
  if (!L(t)) return [`${e} must be an object {id, overrides?, v?} or null.`];
  const o = [];
  for (const i of Object.keys(t))
    ["id", "overrides", "v"].includes(i) || o.push(`${e} has an unknown field: ${i}.`);
  (typeof t.id != "string" || !Rn.test(t.id)) && o.push(`${e}.id must be a style name (lowercase letters and hyphens, at most 40).`), t.v !== void 0 && (typeof t.v != "number" || !Number.isInteger(t.v) || t.v < 1 || t.v > 1e3) && o.push(`${e}.v must be a whole number from 1 to 1000.`);
  const s = t.overrides;
  if (s === void 0) return o;
  if (!L(s)) return [...o, `${e}.overrides must be an object.`];
  for (const i of Object.keys(s))
    Dn.includes(i) || o.push(`${e}.overrides has an unknown field: ${i}.`);
  if (s.bg !== void 0) {
    const i = D({ type: "color" }, s.bg, `${e}.overrides.bg`);
    i && o.push(i);
  }
  if (s.background !== void 0) {
    const i = s.background, r = `${e}.overrides.background`;
    if (!L(i) || Object.keys(i).length !== 1 || !["gradient", "picture"].includes(Object.keys(i)[0]))
      o.push(`${r} must be {gradient} or {picture}.`);
    else {
      const h = typeof s.bg == "string" ? s.bg : "#ffffff";
      o.push(...Ce({ color: h, ...i }, r).filter((m) => !m.startsWith(`${r}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? o.push(`${e}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((i, r) => {
    const h = typeof i == "string" ? i.split("-") : [i];
    h.length > 2 && o.push(`${e}.overrides.palette[${r}] must be a color or a "from-to" pair.`);
    for (const m of h) {
      const y = D({ type: "color" }, m, `${e}.overrides.palette[${r}]`);
      if (y) {
        o.push(y);
        break;
      }
    }
  })), s.fonts !== void 0)
    if (!L(s.fonts)) o.push(`${e}.overrides.fonts must be an object {display?, body?}.`);
    else
      for (const [i, r] of Object.entries(s.fonts))
        i !== "display" && i !== "body" ? o.push(`${e}.overrides.fonts has an unknown field: ${i}.`) : (typeof r != "string" || !n.some((h) => h.toLowerCase() === r.toLowerCase())) && o.push(`${e}.overrides.fonts.${i} must be a font this instance offers.`);
  return o;
}
const Xn = (t) => {
  const e = (t % 180 + 180) % 180;
  return e < 22.5 || e >= 157.5 ? "vertical" : e >= 67.5 && e < 112.5 ? "horizontal" : "diagonal";
};
function Bn(t) {
  const e = t.gradient, n = t.picture, o = typeof e?.angle == "number" ? e.angle : void 0;
  return {
    backgroundColor: t.color,
    backgroundColorAsGradient: !!e,
    backgroundGradientType: e?.type ?? "linear",
    backgroundGradientColors: e?.colors ?? [],
    backgroundGradientStrategy: e?.direction ?? (o !== void 0 ? Xn(o) : "horizontal"),
    backgroundGradientAngle: e?.type === "linear" ? o : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function Fn(t) {
  if (t.picture) {
    const { url: e, fit: n = "cover", dim: o = 0 } = t.picture;
    return { picture: { url: e, fit: n, dim: o } };
  }
  if (t.gradient) {
    const { type: e, colors: n, angle: o } = t.gradient;
    return { gradient: { type: e, colors: [...n], ...e === "linear" && typeof o == "number" ? { angle: o } : {} } };
  }
  return null;
}
function Le() {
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
          bg: tt({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: je(), picture: ze() }
          }
        }
      }
    }
  };
}
function je() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type", "colors"],
    properties: {
      type: { type: "string", enum: [...Ae] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: tt({ type: "color" }) },
      direction: { type: "string", enum: [...Ne] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function ze() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: Pe, pattern: Te.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...ce], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: Lt, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function Re() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: tt({ type: "color" }),
      gradient: je(),
      picture: ze()
    }
  };
}
function Un(t) {
  if (!t?.backgroundColor) return null;
  const e = t.backgroundGradientColors;
  if (!t.backgroundColorAsGradient || !Array.isArray(e) || e.length < 2) {
    if (typeof t.backgroundImage == "string" && t.backgroundImage) {
      const s = ce.includes(t.backgroundSize) ? t.backgroundSize : "cover", i = typeof t.backgroundDim == "number" && t.backgroundDim > 0 ? Math.min(t.backgroundDim, Lt) : 0;
      return { color: t.backgroundColor, picture: { url: t.backgroundImage, fit: s, dim: i } };
    }
    return { color: t.backgroundColor };
  }
  const n = t.backgroundGradientType ?? "linear", o = n === "linear" && typeof t.backgroundGradientAngle == "number" ? t.backgroundGradientAngle : void 0;
  return {
    color: t.backgroundColor,
    gradient: {
      type: n,
      colors: [...e],
      direction: t.backgroundGradientStrategy ?? "horizontal",
      ...o !== void 0 ? { angle: o } : {}
    }
  };
}
const qn = ["ids", "text", "match", "all", "within", "groupId"], Hn = ["ids", "text", "within", "groupId"];
function ht(t, e) {
  if (!L(t)) return [`${e} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(t))
    qn.includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  const o = Hn.filter((s) => t[s] !== void 0);
  if (o.length > 1 && n.push(`${e} must name notes one way, not by ${o.join(" and ")}.`), !o.length && t.all !== !0 && n.push(`${e} must name notes by ids, text, within, groupId or all: true.`), t.ids !== void 0 && (!Array.isArray(t.ids) || !t.ids.length || t.ids.some((s) => typeof s != "string" || !s)) && n.push(`${e}.ids must be a list of note ids.`), t.text !== void 0 && (typeof t.text != "string" || !t.text.trim()) && n.push(`${e}.text must be the text of a note.`), t.match !== void 0) {
    t.text === void 0 && n.push(`${e}.match goes with text.`);
    const s = D({ type: "enum", values: ["exact", "contains"] }, t.match, `${e}.match`);
    s && n.push(s);
  }
  if (t.all !== void 0 && t.all !== !0 && n.push(`${e}.all must be true when given.`), t.groupId !== void 0 && (typeof t.groupId != "string" || !t.groupId) && n.push(`${e}.groupId must be a group id.`), t.within !== void 0) {
    const s = t.within;
    L(s) && Object.keys(s).every((r) => ["x", "y", "width", "height"].includes(r)) && ["x", "y", "width", "height"].every((r) => typeof s[r] == "number" && Number.isFinite(s[r])) && s.width > 0 && s.height > 0 || n.push(`${e}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function De() {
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
const Ye = ["youtube", "vimeo", "loom", "gamma"], Gn = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
  gamma: "Gamma"
}), Wn = Object.freeze(["youtube", "vimeo", "loom"]), Kn = (t) => Wn.includes(t), ws = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com",
  "https://gamma.app"
]), Vn = Object.freeze({ width: 320, height: 180 }), Jn = Object.freeze({ width: 640, height: 360 }), Zn = (t) => t === "gamma" ? Jn : Vn, K = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), Xe = /^[A-Za-z0-9_-]{11}$/, Qt = /^\d{1,12}$/, te = /^[0-9a-f]{6,20}$/i, Be = /^[0-9a-f]{32}$/i, Fe = /^[a-z0-9]{8,40}$/, Qn = /^[A-Za-z0-9-]{1,200}$/, to = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), eo = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), no = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]), oo = /* @__PURE__ */ new Set(["gamma.app", "www.gamma.app"]);
function de(t) {
  if (!t) return;
  const e = String(t).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(e)) n = Number(e);
  else {
    const o = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(e);
    if (!o || !o[0]) return;
    n = Number(o[1] || 0) * 3600 + Number(o[2] || 0) * 60 + Number(o[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= K.startSeconds ? n : void 0;
}
function le(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function so(t) {
  const e = le(t), n = t.pathname.split("/").filter(Boolean);
  let o;
  if (e === "youtu.be" ? o = n[0] : n[0] === "watch" ? o = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (o = n[1]), !o || !Xe.test(o)) return null;
  const s = de(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: o, url: `https://www.youtube.com/watch?v=${o}`, ...s ? { start: s } : {} };
}
function io(t) {
  const e = le(t), n = t.pathname.split("/").filter(Boolean);
  let o, s;
  if (e === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    o = n[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const r = n.findIndex((m) => Qt.test(m));
    if (r < 0) return null;
    o = n[r];
    const h = n[r + 1];
    h && te.test(h) && (s = h);
  }
  if (!o || !Qt.test(o)) return null;
  s !== void 0 && !te.test(s) && (s = void 0);
  const i = de((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: o,
    url: s ? `https://vimeo.com/${o}/${s}` : `https://vimeo.com/${o}`,
    ...s ? { hash: s } : {},
    ...i ? { start: i } : {}
  };
}
function ro(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(e[0])) return null;
  const n = e[1] ? e[1].split("-").pop() : void 0;
  if (!n || !Be.test(n)) return null;
  const o = n.toLowerCase(), s = de(t.searchParams.get("t"));
  return { provider: "loom", id: o, url: `https://www.loom.com/share/${o}`, ...s ? { start: s } : {} };
}
function ao(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (e.length !== 2 || !["docs", "public", "embed"].includes(e[0])) return null;
  const n = e[1];
  if (!Qn.test(n)) return null;
  const o = e[0] === "embed" ? n : n.split("-").pop();
  if (!o || !Fe.test(o)) return null;
  const s = e[0] === "embed" ? "" : n.slice(0, n.length - o.length).replace(/-+$/, "");
  return { provider: "gamma", id: o, url: `https://gamma.app/docs/${s ? `${s}-` : ""}${o}` };
}
function Ue(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > K.urlLength || /\s/.test(e)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(e) ? e : `https://${e}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const o = le(n);
  return to.has(o) ? so(n) : eo.has(o) ? io(n) : no.has(o) ? ro(n) : oo.has(o) ? ao(n) : null;
}
const xs = (t) => Ue(t) !== null;
function ks(t, { play: e = !1 } = {}) {
  const n = e ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!Xe.test(t.id)) return null;
      const o = new URLSearchParams({ autoplay: n, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && o.set("start", String(t.start)), `https://www.youtube-nocookie.com/embed/${t.id}?${o}`;
    }
    case "vimeo": {
      if (!Qt.test(t.id)) return null;
      const o = new URLSearchParams({ autoplay: n, dnt: "1" });
      return t.hash && te.test(t.hash) && o.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${o}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!Be.test(t.id)) return null;
      const o = new URLSearchParams({ autoplay: n, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && o.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${o}`;
    }
    case "gamma":
      return Fe.test(t.id) ? `https://gamma.app/embed/${t.id}` : null;
    default:
      return null;
  }
}
const co = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, ye = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0, be = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 && t <= 1e4 ? Math.round(t) : void 0;
function qe(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the video's url." };
  const e = t, n = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], o = Object.keys(e).filter((p) => !n.includes(p));
  if (o.length) return { ok: !1, message: `has fields it does not take: ${o.join(", ")}.` };
  const s = Ue(e.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address, or a gamma's address (gamma.app/docs/...)." };
  if (e.provider !== void 0 && e.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (e.id !== void 0 && e.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (e.poster !== void 0 && (typeof e.poster != "string" || e.poster.length > K.urlLength || !co.test(e.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const i = e.start === void 0 ? s.start : Number.isSafeInteger(e.start) && e.start > 0 && e.start <= K.startSeconds ? e.start : NaN;
  if (Number.isNaN(i)) return { ok: !1, message: `start must be whole seconds from 1 to ${K.startSeconds}.` };
  const r = ye(e.title, K.titleLength), h = ye(e.author, K.authorLength), m = be(e.posterWidth), y = be(e.posterHeight);
  return {
    ok: !0,
    media: {
      ...s,
      ...i ? { start: i } : {},
      ...r ? { title: r } : {},
      ...h ? { author: h } : {},
      ...typeof e.poster == "string" ? { poster: e.poster } : {},
      ...m && y ? { posterWidth: m, posterHeight: y } : {}
    }
  };
}
function lo(t, e) {
  t.media = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover";
  const n = e.provider === "gamma" ? "#22163f" : "#111418";
  t.backgroundColor = n, t.borderColor = n, t.showTextTab = !1, e.poster ? (t.image = e.poster, t.imageOrigWidth = e.posterWidth || 480, t.imageOrigHeight = e.posterHeight || 360) : delete t.image;
}
function ho(t) {
  const e = t?.media;
  return !e || typeof e != "object" || !Ye.includes(e.provider) ? null : {
    provider: e.provider,
    url: e.url,
    ...e.title ? { title: e.title } : {},
    ...e.author ? { author: e.author } : {},
    ...e.start ? { start: e.start } : {},
    ...e.poster ? { poster: e.poster } : {}
  };
}
function $s(t) {
  if (!t || !Ye.includes(t.provider)) return "Video";
  const e = Gn[t.provider];
  return Kn(t.provider) ? t.title ? `Video: ${t.title} (${e})` : `${e} video` : t.title ? `${e}: ${t.title}` : e;
}
const ot = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), uo = 320, po = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, yt = (t) => typeof t == "number" && Number.isFinite(t) && t >= 1 && t <= ot.dimension ? Math.round(t) : void 0, fo = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0;
function He(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const e = t, n = Object.keys(e).filter((r) => !["url", "width", "height", "alt"].includes(r));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof e.url != "string" || e.url.length > ot.urlLength || !po.test(e.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const o = yt(e.width), s = yt(e.height);
  if (!o || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${ot.dimension}.` };
  if (e.alt !== void 0 && (typeof e.alt != "string" || e.alt.length > ot.altLength))
    return { ok: !1, message: `alt must be text of at most ${ot.altLength} characters.` };
  const i = fo(e.alt, ot.altLength);
  return { ok: !0, photo: { url: e.url, width: o, height: s, ...i ? { alt: i } : {} } };
}
function mo(t, e) {
  const n = yt(t) ?? 1, o = yt(e) ?? 1, s = uo / Math.max(n, o);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(o * s)) };
}
function go(t, e) {
  t.photo = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.image = e.url, t.imageOrigWidth = e.width, t.imageOrigHeight = e.height, t.imageFit = "cover", t.showTextTab = !1;
}
function yo(t) {
  const e = t?.photo;
  if (!e || typeof e != "object" || typeof t.image != "string" || !t.image) return null;
  const n = yt(e.width), o = yt(e.height);
  return !n || !o ? null : { url: t.image, width: n, height: o, ...typeof e.alt == "string" && e.alt ? { alt: e.alt } : {} };
}
const Ge = ["pen", "highlighter"];
function he(t) {
  const e = t?.ink;
  return !!e && typeof e == "object" && Array.isArray(e.points) && Ge.includes(e.tool);
}
const G = Object.freeze({ points: 2e3, minSize: 1, maxSize: 64, coordinate: 1e6 }), _t = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 }), bo = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, U = (t, e = 1) => {
  const n = 10 ** e;
  return Math.round(t * n) / n;
}, ut = (t) => typeof t == "number" && Number.isFinite(t);
function We(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the stroke's points." };
  const e = t, n = Object.keys(e).filter((y) => !["points", "tool", "color", "size"].includes(y));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  const o = e.tool === void 0 ? "pen" : e.tool;
  if (!Ge.includes(o)) return { ok: !1, message: "tool must be pen or highlighter." };
  const s = e.color === void 0 ? _t.color : e.color;
  if (typeof s != "string" || !bo.test(s)) return { ok: !1, message: "color must be a hex color such as #1f2937." };
  const i = o === "highlighter" ? _t.highlighterSize : _t.penSize, r = e.size === void 0 ? i : e.size;
  if (!ut(r) || r < G.minSize || r > G.maxSize)
    return { ok: !1, message: `size must be a number from ${G.minSize} to ${G.maxSize}.` };
  const h = e.points;
  if (!Array.isArray(h) || h.length < 1 || h.length > G.points)
    return { ok: !1, message: `points must be a list of 1 to ${G.points} points, each [x, y] or [x, y, pressure].` };
  const m = [];
  for (const y of h) {
    if (!Array.isArray(y) || y.length < 2 || y.length > 3 || !y.every(ut))
      return { ok: !1, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [p, a, c = 0.5] = y;
    if (Math.abs(p) > G.coordinate || Math.abs(a) > G.coordinate)
      return { ok: !1, message: `each point must lie within ${G.coordinate} of the origin.` };
    if (c < 0 || c > 1) return { ok: !1, message: "pressure must be from 0 to 1." };
    m.push([p, a, c]);
  }
  return { ok: !0, ink: { tool: o, color: s.toLowerCase(), size: r, points: m } };
}
function Xt(t, e = 1) {
  if (t.length <= 2) return t.slice();
  const n = [t[0]];
  for (let o = 1; o < t.length - 1; o += 1) {
    const s = n[n.length - 1];
    Math.hypot(t[o][0] - s[0], t[o][1] - s[1]) >= e && n.push(t[o]);
  }
  return n.push(t[t.length - 1]), n;
}
const Nt = (t, e, n) => t === "highlighter" ? e / 2 : Math.max(0.5, e / 2 * (0.5 + n));
function wo(t) {
  return t.length < 3 ? t : t.map((e, n) => {
    if (n === 0 || n === t.length - 1) return e;
    const o = t[n - 1], s = t[n + 1];
    return [(o[0] + 2 * e[0] + s[0]) / 4, (o[1] + 2 * e[1] + s[1]) / 4, e[2]];
  });
}
function xo(t, e, n = "pen") {
  const o = wo(Xt(t, Math.max(0.5, e / 8))), s = (w, x, g, k, $ = 8) => Array.from({ length: $ + 1 }, (I, E) => {
    const l = k + Math.PI * E / $;
    return [w + Math.cos(l) * g, x + Math.sin(l) * g];
  }), i = o[0], r = o[o.length - 1];
  if (o.length < 2 || o.every((w) => Math.hypot(w[0] - i[0], w[1] - i[1]) < 0.5)) {
    const w = Nt(n, e, i[2]);
    return [...s(i[0], i[1], w, 0, 12), ...s(i[0], i[1], w, Math.PI, 12).slice(1, -1)];
  }
  const h = [], m = [];
  o.forEach((w, x) => {
    const g = o[Math.max(0, x - 1)], k = o[Math.min(o.length - 1, x + 1)];
    let $ = k[0] - g[0], I = k[1] - g[1];
    const E = Math.hypot($, I) || 1;
    $ /= E, I /= E;
    const l = Nt(n, e, w[2]);
    h.push([w[0] - I * l, w[1] + $ * l]), m.push([w[0] + I * l, w[1] - $ * l]);
  });
  const y = (w, x) => Math.atan2(x[1] - w[1], x[0] - w[0]), p = y(o[o.length - 2], r) + Math.PI / 2, a = y(o[1], i) + Math.PI / 2, c = s(r[0], r[1], Nt(n, e, r[2]), p).slice(1, -1), d = s(i[0], i[1], Nt(n, e, i[2]), a).slice(1, -1);
  return [...h, ...c, ...m.reverse(), ...d];
}
function we(t, e = 0, n = 0) {
  const o = t.length;
  if (o < 3) return "";
  const s = (y) => t[(y + o) % o], i = (y, p) => [(y[0] + p[0]) / 2 - e, (y[1] + p[1]) / 2 - n], r = (y) => `${U(y, 2)}`, h = i(s(0), s(1)), m = [`M${r(h[0])} ${r(h[1])}`];
  for (let y = 1; y <= o; y += 1) {
    const p = s(y), a = i(s(y), s(y + 1));
    m.push(`Q${r(p[0] - e)} ${r(p[1] - n)} ${r(a[0])} ${r(a[1])}`);
  }
  return m.join("") + "Z";
}
function ko(t) {
  let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
  for (const [i, r] of t)
    i < e && (e = i), r < n && (n = r), i > o && (o = i), r > s && (s = r);
  return { x: e, y: n, width: Math.max(o - e, 1), height: Math.max(s - n, 1) };
}
function Ke(t) {
  const e = Xt(t.points, 0.5), n = xo(e, t.size, t.tool), o = dn(we(n)), s = U(o.x, 2), i = U(o.y, 2), r = U(Math.max(o.width, 1), 2), h = U(Math.max(o.height, 1), 2), m = { x: s, y: i, width: r, height: h };
  return $o(m, t, { x: s, y: i, width: r, height: h }, we(n, s, i)), { x: s, y: i, width: r, height: h, options: m };
}
function $o(t, e, n, o) {
  const s = [];
  for (const [i, r, h] of Xt(e.points, 0.5)) s.push(U(i - n.x), U(r - n.y), U(h, 2));
  t.ink = { tool: e.tool, size: e.size, points: s, w: n.width, h: n.height }, t.text = "", t.shape = "custom", t.shapeHint = "custom", t.vectorPath = o, t.fillRule = "nonzero", t.textBox = null, t.backgroundColor = e.color, t.borderWidth = 0, t.borderColor = e.color, t.borderOpacity = 0, t.opacity = e.tool === "highlighter" ? _t.highlighterOpacity : 1, t.filters = { vect: null, text: null }, t.showTextTab = !1, t.showShapeTab = !1, t.showAITab = !1, t.showImageTab = !1;
}
function Ve(t) {
  if (!he(t)) return null;
  const e = t.ink, n = ut(e.w) && e.w > 0 && ut(t.width) ? t.width / e.w : 1, o = ut(e.h) && e.h > 0 && ut(t.height) ? t.height / e.h : 1, s = Number(t.xPos ?? t.x ?? 0) || 0, i = Number(t.yPos ?? t.y ?? 0) || 0, r = [];
  for (let h = 0; h + 2 < e.points.length; h += 3) {
    const m = ut(e.points[h + 2]) ? e.points[h + 2] : 0.5;
    r.push([U(s + e.points[h] * n), U(i + e.points[h + 1] * o), m]);
  }
  return { tool: e.tool, color: typeof t.backgroundColor == "string" ? t.backgroundColor : _t.color, size: e.size, points: r };
}
function vo(t) {
  const e = Xt(t, 1);
  if (e.length < 2) return null;
  const n = e.map((l) => [l[0], l[1]]), o = ko(n), s = Math.hypot(o.width, o.height);
  if (s < 12) return null;
  let i = 0;
  for (let l = 1; l < n.length; l += 1) i += Math.hypot(n[l][0] - n[l - 1][0], n[l][1] - n[l - 1][1]);
  const r = n[0], h = n[n.length - 1], m = Math.hypot(h[0] - r[0], h[1] - r[1]);
  if (m >= 0.92 * i) return { shape: "line", ...o, from: r, to: h };
  if (m > Math.max(0.25 * s, 24) || n.length < 8) return null;
  const y = 2 * (o.width + o.height);
  if (i > 1.6 * y) return null;
  const p = i / 48, a = [[n[0][0], n[0][1]]];
  let c = 0;
  for (let l = 1; l < n.length; l += 1) {
    let [u, f] = n[l - 1];
    const [b, S] = n[l];
    let O = Math.hypot(b - u, S - f);
    for (; O > 0 && c + O >= p; ) {
      const M = (p - c) / O;
      u += (b - u) * M, f += (S - f) * M, a.push([u, f]), O = Math.hypot(b - u, S - f), c = 0;
    }
    c += O;
  }
  const d = a.length;
  if (d < 8) return null;
  const w = [], x = Math.max(2, Math.round(d / 16));
  for (let l = 0; l < d; l += 1) {
    const u = a[(l - x + d) % d], f = a[l], b = a[(l + x) % d], S = [f[0] - u[0], f[1] - u[1]], O = [b[0] - f[0], b[1] - f[1]], M = S[0] * O[0] + S[1] * O[1];
    Math.acos(Math.max(-1, Math.min(1, M / ((Math.hypot(S[0], S[1]) || 1) * (Math.hypot(O[0], O[1]) || 1))))) > 0.95 && w.push(l);
  }
  const g = [];
  w.forEach((l, u) => {
    (u === 0 || l - w[u - 1] > x) && g.push(l);
  }), g.length > 1 && g[0] + d - g[g.length - 1] <= x && g.pop();
  const k = g.length;
  let $ = 0;
  for (let l = 0; l < d; l += 1) {
    const [u, f] = a[l], [b, S] = a[(l + 1) % d];
    $ += u * S - b * f;
  }
  const I = Math.abs($) / 2 / (o.width * o.height), E = (l) => ({ shape: l, ...o });
  return k <= 1 && I > 0.62 && I < 0.92 ? E("ellipse") : k === 3 && I < 0.7 ? E("triangle") : k === 4 && I < 0.7 && g.filter((u) => {
    const [f, b] = a[u], S = o.x + o.width / 2, O = o.y + o.height / 2;
    return Math.abs(f - S) < o.width * 0.2 || Math.abs(b - O) < o.height * 0.2;
  }).length >= 3 ? E("diamond") : k >= 3 && k <= 5 && I >= 0.78 ? E("rectangle") : k <= 2 && I > 0.62 && I < 0.92 ? E("ellipse") : null;
}
function So(t) {
  const e = Ve(t);
  if (!e || e.tool !== "pen") return null;
  const n = vo(e.points);
  if (!n) return null;
  const o = typeof t.groupId == "string" && t.groupId ? { groupId: t.groupId } : {};
  if (n.shape === "line") {
    const r = e.points.reduce((m, y) => m + y[2], 0) / e.points.length;
    return { ...Ke({ tool: "pen", color: e.color, size: e.size, points: [[...n.from, r], [...n.to, r]] }).options, ...o };
  }
  const s = Math.max(20, U(n.width)), i = Math.max(20, U(n.height));
  return {
    ...o,
    x: U(n.x + (n.width - s) / 2),
    y: U(n.y + (n.height - i) / 2),
    width: s,
    height: i,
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
const _o = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, Je = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function $t(t, e, n, o, s, { required: i = !0, plural: r = `${o}s` } = {}) {
  const h = [];
  if (t === void 0 && !i) return h;
  if (!L(t) || i && !Object.keys(t).length)
    return [i ? `${n} requires at least one ${o}.` : `${n} ${r} must be an object.`];
  const m = Object.keys(t).filter((y) => !e.includes(y));
  m.length && h.push(`${n} contains unsupported ${r}: ${m.join(", ")}.`);
  for (const [y, p] of Object.entries(t))
    e.includes(y) && s(y, p, h);
  return h;
}
function xe(t, e) {
  return (n, o, s) => {
    const i = Et[n]?.spec ?? C[n].spec(t), r = D(i, o, `${e} ${n}`);
    r && s.push(r);
  };
}
function ke(t) {
  return (e, n, o) => {
    const s = D(dt[e].spec, n, `${t} ${e}`);
    s && o.push(s);
  };
}
function Q(t) {
  return Array.isArray(t) && t.length > 0 && t.every((e) => typeof e == "string" && e.length > 0);
}
function Io(t, e = {}) {
  const n = Dt(e), o = Yt(e), s = e.userMessage || "";
  if (!L(t)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const i = [];
  for (const a of Object.keys(t))
    a !== "message" && a !== "operations" && i.push(`The plan has an unknown field: ${a}.`);
  (typeof t.message != "string" || !t.message.trim()) && i.push("A natural completion message is required."), !Array.isArray(t.operations) || t.operations.length === 0 ? i.push("At least one slate operation is required.") : t.operations.length > o.operationsPerPlan && i.push(`A plan cannot contain more than ${o.operationsPerPlan} operations.`);
  const r = !!e.existingNodeIds?.length, h = new Set((e.existingNodeIds || []).filter(Boolean)), m = !!e.existingConnectionIds?.length, y = new Set((e.existingConnectionIds || []).filter(Boolean)), p = (a, c) => {
    r && L(a) && Array.isArray(a.ids) && a.ids.some((d) => !h.has(d)) && i.push(`${c} references notes that are not in the slate.`);
  };
  return (Array.isArray(t.operations) ? t.operations : []).forEach((a, c) => {
    const d = `Operation ${c + 1}`;
    if (!L(a) || !wt.includes(a.kind)) {
      i.push(`${d} has an unsupported kind.`);
      return;
    }
    const w = Rt[a.kind], x = Object.keys(a).filter((g) => !w.includes(g));
    for (const g of x) i.push(`${d} has an unknown field: ${g}.`);
    switch (a.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(a.count) || a.count < 1 || a.count > o.notesPerAdd) && i.push(`${d} count must be an integer from 1 to ${o.notesPerAdd}.`), a.preset !== void 0) {
          const l = D({ type: "enum", values: ie }, a.preset, `${d} preset`);
          l && i.push(l);
        }
        const g = L(a.placement) && a.placement.connect === !0, k = a.media !== void 0;
        if (k) {
          const l = qe(a.media);
          l.ok || i.push(`${d} media ${l.message}`), a.count !== 1 && i.push(`${d} adds one media note at a time (count 1).`);
          for (const u of ["shape", "preset", "text"])
            a[u] !== void 0 && i.push(`${d} is a media note, so it takes no ${u}.`);
          g && i.push(`${d} is a media note, so it cannot copy and connect from another note.`);
        }
        const $ = a.photo !== void 0;
        if ($) {
          const l = He(a.photo);
          l.ok || i.push(`${d} photo ${l.message}`), a.count !== 1 && i.push(`${d} adds one photo note at a time (count 1).`);
          for (const u of ["shape", "preset", "text", "media"])
            a[u] !== void 0 && i.push(`${d} is a photo note, so it takes no ${u}.`);
          g && i.push(`${d} is a photo note, so it cannot copy and connect from another note.`);
        }
        const I = a.ink !== void 0;
        if (I) {
          const l = We(a.ink);
          l.ok || i.push(`${d} ink ${l.message}`), a.count !== 1 && i.push(`${d} adds one ink stroke at a time (count 1).`);
          for (const u of ["shape", "preset", "text", "media", "photo", "x", "y", "width", "height", "placement", "style"])
            a[u] !== void 0 && i.push(`${d} is an ink stroke, so it takes no ${u}.`);
        }
        if (!k && !$ && !I && (a.shape !== void 0 || a.preset === void 0 && !g)) {
          const l = D(C.shape.spec(n), a.shape, `${d} shape`);
          l && i.push(l);
        }
        for (const l of ["text", "width", "height"]) {
          if (a[l] === void 0) continue;
          const u = D(C[l].spec(n), a[l], `${d} ${l}`);
          u && i.push(u);
        }
        a.x === void 0 != (a.y === void 0) && i.push(`${d} needs both x and y, or neither.`);
        for (const l of ["x", "y"]) {
          if (a[l] === void 0) continue;
          const u = D(C[l].spec(n), a[l], `${d} ${l}`);
          u && i.push(u);
        }
        a.ids !== void 0 && (!Q(a.ids) || new Set(a.ids).size !== a.ids.length ? i.push(`${d} ids must be a list of different note ids.`) : a.ids.some((l) => !qt.test(l)) ? i.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(a.count) && a.ids.length > a.count && i.push(`${d} has more ids than notes to add.`));
        const E = a.placement;
        if (E !== void 0)
          if (!L(E))
            i.push(`${d} placement must be an object.`);
          else {
            const l = a.x !== void 0 ? ["arrangement", "gap", ...E.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const u of Object.keys(E))
              l.includes(u) || i.push(
                a.x !== void 0 && ["relativeTo", "direction", "connect"].includes(u) ? `${d} gives x and y, so placement cannot also give ${u}.` : `${d} placement has an unknown field: ${u}.`
              );
            E.connect !== void 0 && (typeof E.connect != "boolean" ? i.push(`${d} placement.connect must be true or false.`) : E.connect && (E.relativeTo === void 0 && i.push(`${d} placement.connect needs relativeTo, the note to copy and connect from.`), E.direction === "center" && i.push(`${d} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), E.relativeTo !== void 0 && typeof E.relativeTo != "string" ? i.push(`${d} placement.relativeTo must be a note id.`) : E.relativeTo && r && !h.has(E.relativeTo) && i.push(`${d} references a note that is not in the slate.`);
            for (const [u, f] of [["direction", Ee], ["arrangement", Me]]) {
              if (E[u] === void 0) continue;
              const b = D({ type: "enum", values: f }, E[u], `${d} placement.${u}`);
              b && i.push(b);
            }
            if (E.gap !== void 0) {
              const u = D({ type: "number", min: 0, max: 2e3 }, E.gap, `${d} placement.gap`);
              u && i.push(u);
            }
          }
        i.push(...$t(a.style, oe, d, "node style", xe(n, d), { required: !1 })), Q(a.ids) && a.ids.forEach((l) => h.add(l));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const g = ht(a.target, `${d} target`);
        if (i.push(...g), g.length || p(a.target, d), a.kind === "update_nodes" && i.push(...$t(a.changes, Sn, d, "node change", xe(n, d), { plural: "changes" })), a.kind === "delete_nodes" && L(a.target) && a.target.all === !0 && Object.keys(a.target).length === 1 && !Je.test(s) && i.push(`${d} cannot delete every note without an explicit request.`), a.kind === "arrange_nodes") {
          const k = D({ type: "enum", values: se }, a.layout, `${d} layout`);
          if (k && i.push(k), a.gap !== void 0) {
            const $ = D({ type: "number", min: 0, max: 2e3 }, a.gap, `${d} gap`);
            $ && i.push($);
          }
        }
        return;
      }
      case "tidy_ink": {
        const g = ht(a.target, `${d} target`);
        i.push(...g), g.length || p(a.target, d), a.ids !== void 0 && (!Q(a.ids) || new Set(a.ids).size !== a.ids.length ? i.push(`${d} ids must be a list of different note ids.`) : a.ids.some((k) => !qt.test(k)) ? i.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : a.ids.forEach((k) => h.add(k)));
        return;
      }
      case "duplicate_nodes": {
        const g = ht(a.target, `${d} target`);
        if (i.push(...g), g.length || p(a.target, d), a.offset !== void 0) {
          const k = D({ type: "point" }, a.offset, `${d} offset`);
          k && i.push(k);
        }
        a.ids !== void 0 && (!Q(a.ids) || new Set(a.ids).size !== a.ids.length ? i.push(`${d} ids must be a list of different note ids.`) : a.ids.some((k) => !qt.test(k)) ? i.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : L(a.target) && Q(a.target.ids) && a.ids.length > a.target.ids.length && i.push(`${d} has more ids than notes to copy.`)), Q(a.ids) && a.ids.forEach((k) => h.add(k));
        return;
      }
      case "connect_nodes": {
        const g = ht(a.from, `${d} from`);
        if (i.push(...g), g.length || p(a.from, d), L(a.to) && a.to.point !== void 0) {
          Object.keys(a.to).length !== 1 && i.push(`${d} to must be a note selector or {point}, not both.`);
          const I = D({ type: "point" }, a.to.point, `${d} to.point`);
          I && i.push(I);
        } else {
          const I = ht(a.to, `${d} to`);
          i.push(...I), I.length || p(a.to, d);
        }
        a.ids !== void 0 && (!Q(a.ids) || new Set(a.ids).size !== a.ids.length ? i.push(`${d} ids must be a list of different connector ids.`) : a.ids.some((I) => I.length > fe) && i.push(`${d} connector ids can be at most ${fe} characters.`)), i.push(...$t(a.style, ae, d, "connection style", ke(d), { required: !1 })), Q(a.ids) && a.ids.forEach((I) => y.add(I));
        const k = a.from?.ids, $ = a.to?.ids;
        Q(k) && Q($) && k.forEach((I) => $.forEach((E) => y.add(`${I}->${E}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const g = a.connectionIds !== void 0, k = a.from !== void 0 || a.to !== void 0;
        if (g && k && i.push(`${d} names connectors by connectionIds or by from and to, not both.`), !g && !k && i.push(`${d} requires connectionIds or both from and to note selectors.`), g && (Q(a.connectionIds) ? m && a.connectionIds.some(($) => !y.has($)) && i.push(`${d} references connectors that are not in the slate.`) : i.push(`${d} connectionIds must be a list of connector ids.`)), k)
          for (const $ of ["from", "to"]) {
            const I = ht(a[$], `${d} ${$}`);
            i.push(...I), I.length || p(a[$], d);
          }
        if (a.kind === "update_connections") {
          i.push(...$t(a.changes, Object.keys(dt), d, "connection change", ke(d)));
          const $ = L(a.changes) ? a.changes : {};
          $.toNote !== void 0 && $.toPoint !== void 0 && i.push(`${d} moves the far end with toNote or toPoint, not both.`), $.fromNote !== void 0 && $.fromPoint !== void 0 && i.push(`${d} moves the starting end with fromNote or fromPoint, not both.`), $.ends !== void 0 && ($.fromEnd !== void 0 || $.toEnd !== void 0) && i.push(`${d} sets ends, or fromEnd and toEnd, not both.`), $.toPoint !== void 0 && $.toEnd !== void 0 && i.push(`${d} cannot pin a far end it leaves free (toPoint with toEnd).`), $.fromPoint !== void 0 && ($.toPoint !== void 0 || $.fromEnd !== void 0) && i.push(`${d} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        i.push(
          ...$t(a.changes, Object.keys(gt), d, "slate change", (g, k, $) => {
            if (g === "background") {
              $.push(...Ce(k, `${d} background`));
              return;
            }
            if (g === "style") {
              $.push(...Yn(k, `${d} style`, n.fonts));
              return;
            }
            const I = D(gt[g].spec, k, `${d} ${g}`);
            I && $.push(I);
          })
        ), L(a.changes) && a.changes.background !== void 0 && !_o.test(s) && i.push(`${d} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: i.length === 0, errors: i };
}
const v = (t) => t.options.id, W = (t, e) => C[e].read(t.options), V = (t) => ({
  x: W(t, "x"),
  y: W(t, "y"),
  width: Number(t.options.width ?? 120),
  height: Number(t.options.height ?? 80)
}), ct = (t) => !!t.targetPoint || `${t.childId || ""}`.startsWith(It), St = (t, e) => `${t}->${e}`;
function jt(t) {
  return JSON.parse(JSON.stringify(t ?? null));
}
function Bt(t) {
  const e = t?.nodes && !Array.isArray(t.nodes), n = e ? t.v2 ?? t : null, o = e ? {
    options: jt(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => Oo(s?.v2 ?? s))
  } : jt(t || {});
  return o.options || (o.options = {}), o.nodes = (Array.isArray(o.nodes) ? o.nodes : []).map((s) => {
    const i = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return i.options.relationships && delete i.options.relationships, i.relationships = { ...i.relationships || {}, associations: [...i.relationships?.associations || []] }, i.relationships.associations.forEach((r) => {
      r.parentId || (r.parentId = i.options.id), r.id || (r.id = St(r.parentId, r.childId));
    }), i;
  }), o;
}
function Oo(t) {
  const e = jt(t.options || {});
  e.x !== void 0 && (e.xPos = e.x, delete e.x), e.y !== void 0 && (e.yPos = e.y, delete e.y), e.fontColor !== void 0 && e.foregroundColor === void 0 && (e.foregroundColor = e.fontColor);
  const n = typeof t.getRotation == "function" ? t.getRotation() : void 0;
  typeof n == "number" && (e.rotate = { ...e.rotate || {}, rotationAngle: n });
  const o = t.relationships, s = typeof o?.getAssociations == "function" ? o.getAssociations() : Array.from(o?.associations || []);
  return {
    options: e,
    relationships: {
      associations: s.map(({ parent: i, child: r, ...h }) => jt(h))
    }
  };
}
function rt(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const o of t.nodes)
    for (const s of o.relationships.associations)
      e.has(s.id) || (e.add(s.id), n.push({ node: o, association: s }));
  return n;
}
const Gt = (t) => `${t ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function nt(t, e, n) {
  const o = t.nodes;
  if (e.ids)
    return e.ids.map((s) => o.find((i) => v(i) === s)).filter(Boolean);
  if (e.text !== void 0) {
    const s = Gt(e.text), i = o.filter(
      (r) => e.match === "contains" ? Gt(r.options.text).includes(s) : Gt(r.options.text) === s
    );
    if (i.length > 1 && e.all !== !0)
      throw new Y(
        "ambiguous_selector",
        400,
        `${n} "${e.text}" matches ${i.length} notes (${i.map(v).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: i.map((r) => ({ id: v(r), text: r.options.text ?? "" })) }
      );
    return i;
  }
  if (e.within) {
    const s = e.within;
    return o.filter((i) => {
      const r = V(i);
      return r.x >= s.x && r.y >= s.y && r.x + r.width <= s.x + s.width && r.y + r.height <= s.y + s.height;
    });
  }
  return e.groupId !== void 0 ? o.filter((s) => s.options.groupId === e.groupId) : e.all === !0 ? [...o] : [];
}
const mt = (t) => Math.round(t * 1e4) / 1e4, $e = (t) => Math.max(0, Math.min(1, t));
function Eo(t) {
  const e = $e(t.x), n = $e(t.y), o = [e, 1 - e, n, 1 - n], s = Math.min(...o);
  return s === o[0] ? { x: 0, y: mt(n) } : s === o[1] ? { x: 1, y: mt(n) } : s === o[2] ? { x: mt(e), y: 0 } : { x: mt(e), y: 1 };
}
function Mo(t) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[t];
}
function Ze(t, e, n) {
  if (!n) return { ...t };
  const o = n * Math.PI / 180, s = t.x - e.x, i = t.y - e.y;
  return { x: e.x + s * Math.cos(o) - i * Math.sin(o), y: e.y + s * Math.sin(o) + i * Math.cos(o) };
}
function Ao(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, o = Ze(e, n, -(t.rotation || 0));
  return { x: (o.x - t.x) / (t.width || 1), y: (o.y - t.y) / (t.height || 1) };
}
function No(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, o = Ze({ x: t.x + e.x * t.width, y: t.y + e.y * t.height }, n, t.rotation || 0);
  return { x: mt(o.x), y: mt(o.y) };
}
function To(t, e) {
  const n = Ao(t, e), o = (n.x - 0.5) * (t.width || 1), s = (n.y - 0.5) * (t.height || 1);
  if (Math.abs(o) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const i = o !== 0 ? t.width / 2 / Math.abs(o) : 1 / 0, r = s !== 0 ? t.height / 2 / Math.abs(s) : 1 / 0, h = Math.min(i, r);
  return Eo({ x: 0.5 + o * h / (t.width || 1), y: 0.5 + s * h / (t.height || 1) });
}
function Po(t) {
  const e = { ...t };
  return e.showParentArrow = t.showChildArrow !== !1, e.showChildArrow = !!t.showParentArrow, e.sourceAnchor = t.targetAnchor ?? null, e.targetAnchor = null, e;
}
const Wt = (t) => ({ ...V(t), rotation: Number(W(t, "rotationAngle")) || 0 }), Co = (t) => ({ x: t.x + t.width / 2, y: t.y + t.height / 2 });
function Lo(t, e, n, o, s, i) {
  const r = (d) => t.nodes.find((w) => v(w) === d), h = (d) => {
    throw new Y("invalid_operation_plan", 400, `${s} ${d}`);
  }, m = (d) => {
    throw new Y("no_match", 409, `${s} names no note ${JSON.stringify(d)} on the slate.`);
  }, y = (d, w) => {
    d !== w && (d.relationships.associations = d.relationships.associations.filter((x) => x !== n), w.relationships.associations.push(n));
  };
  let p = e;
  if (o.toNote !== void 0) {
    const d = r(o.toNote) ?? m(o.toNote);
    n.childId = v(d), delete n.targetPoint, n.targetAnchor = null;
  } else o.toPoint !== void 0 && (ct(n) || (n.childId = `${It}${i()}`), n.targetPoint = { x: o.toPoint.x, y: o.toPoint.y }, n.targetAnchor = null);
  if (o.fromNote !== void 0) {
    const d = r(o.fromNote) ?? m(o.fromNote);
    n.parentId = v(d), n.sourceAnchor = null, y(p, d), p = d;
  } else if (o.fromPoint !== void 0) {
    ct(n) && h(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const d = r(n.childId) ?? m(n.childId), w = Po(n);
    for (const x of Object.keys(n)) delete n[x];
    Object.assign(n, w, {
      parentId: v(d),
      childId: `${It}${i()}`,
      targetPoint: { x: o.fromPoint.x, y: o.fromPoint.y }
    }), y(p, d), p = d;
  }
  n.parentId === n.childId && h(`cannot connect ${n.id} from a note to itself.`);
  const a = (d) => {
    if (d === "target" && ct(n)) return n.targetPoint;
    const w = r(d === "source" ? n.parentId : n.childId);
    if (!w) return null;
    const x = d === "source" ? n.sourceAnchor : n.targetAnchor;
    return x ? No(Wt(w), x) : Co(Wt(w));
  }, c = (d, w, x) => {
    if (d === "target" && ct(n)) {
      x && h(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const g = d === "source" ? "sourceAnchor" : "targetAnchor";
    if (w === "follow") n[g] = null;
    else if (w !== "pinned") n[g] = Mo(w);
    else if (!n[g]) {
      const k = r(d === "source" ? n.parentId : n.childId), $ = a(d === "source" ? "target" : "source");
      k && $ && (n[g] = To(Wt(k), $));
    }
  };
  return o.ends !== void 0 && (c("source", o.ends, !1), c("target", o.ends, !1)), o.fromEnd !== void 0 && c("source", o.fromEnd, !0), o.toEnd !== void 0 && c("target", o.toEnd, !0), p;
}
function jo(t) {
  return {
    fromEnd: t.sourceAnchor ? "pinned" : "follow",
    toEnd: ct(t) ? "free" : t.targetAnchor ? "pinned" : "follow"
  };
}
function Qe(t) {
  const { x: e, y: n, width: o, height: s } = t, i = t.rotationAngle || 0;
  if (!i) return { minX: e, minY: n, maxX: e + o, maxY: n + s };
  const r = e + o / 2, h = n + s / 2, m = i * Math.PI / 180, y = Math.cos(m), p = Math.sin(m);
  let a = 1 / 0, c = 1 / 0, d = -1 / 0, w = -1 / 0;
  for (const [g, k] of [[e, n], [e + o, n], [e + o, n + s], [e, n + s]]) {
    const $ = g - r, I = k - h, E = r + $ * y - I * p, l = h + $ * p + I * y;
    a = Math.min(a, E), c = Math.min(c, l), d = Math.max(d, E), w = Math.max(w, l);
  }
  const x = (g) => Math.round(g * 1e6) / 1e6;
  return { minX: x(a), minY: x(c), maxX: x(d), maxY: x(w) };
}
function zo(t, e) {
  if (e.length < 2) return [];
  const n = e.map(Qe), o = Math.min(...n.map((y) => y.minX)), s = Math.max(...n.map((y) => y.maxX)), i = Math.min(...n.map((y) => y.minY)), r = Math.max(...n.map((y) => y.maxY)), h = (o + s) / 2, m = (i + r) / 2;
  return e.map((y, p) => {
    const a = n[p];
    let { x: c, y: d } = y;
    return t === "left" ? c += o - a.minX : t === "right" ? c += s - a.maxX : t === "centerH" ? c += h - (a.minX + a.maxX) / 2 : t === "top" ? d += i - a.minY : t === "bottom" ? d += r - a.maxY : t === "middle" && (d += m - (a.minY + a.maxY) / 2), { id: y.id, x: c, y: d };
  });
}
function Ro(t, e) {
  if (e.length < 3) return [];
  const n = e.map((c, d) => ({ box: c, index: d, b: Qe(c) })), o = t === "horizontal", s = (c) => o ? c.b.minX : c.b.minY, i = (c) => o ? c.b.maxX - c.b.minX : c.b.maxY - c.b.minY, r = [...n].sort((c, d) => s(c) - s(d) || c.index - d.index), h = s(r[0]), y = (r.reduce((c, d) => Math.max(c, s(d) + i(d)), -1 / 0) - h - r.reduce((c, d) => c + i(d), 0)) / (r.length - 1), p = /* @__PURE__ */ new Map();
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
function zt(t, e, n) {
  const o = Math.min(t.x + t.width + n - e.x, e.x + e.width + n - t.x), s = Math.min(t.y + t.height + n - e.y, e.y + e.height + n - t.y);
  return o > 0 && s > 0 ? { x: o, y: s } : null;
}
const Do = 4e6;
function Yo(t, e, { gap: n = 20 } = {}) {
  const o = t.map((p) => ({ ...p })), s = e.map((p) => ({ ...p })), i = (p, a, c, d, w) => {
    const x = p.x + p.width / 2 - (a.x + a.width / 2), g = p.y + p.height / 2 - (a.y + a.height / 2);
    c.y <= c.x ? p.y += (g > 0 || g === 0 && w > 0 ? 1 : -1) * c.y * d : p.x += (x > 0 || x === 0 && w > 0 ? 1 : -1) * c.x * d;
  }, r = Math.max(1, o.length * (s.length + o.length / 2)), h = Math.max(1, Math.min(1e3, Math.floor(Do / r)));
  let m = !1;
  for (let p = 0; p < h; p += 1) {
    let a = !1;
    for (let c = 0; c < o.length; c += 1) {
      for (const d of s) {
        const w = zt(o[c], d, n);
        w && (i(o[c], d, w, 1, 1), a = !0);
      }
      for (let d = c + 1; d < o.length; d += 1) {
        const w = zt(o[c], o[d], n);
        w && (i(o[c], o[d], w, 0.5, -1), i(o[d], o[c], w, 0.5, 1), a = !0);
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
  return m || Xo(o, s, n), o.map(({ id: p, x: a, y: c }) => ({ id: p, x: a, y: c }));
}
function Xo(t, e, n) {
  const o = [...e], s = [];
  for (const d of t)
    o.some((w) => zt(d, w, n)) ? s.push(d) : o.push(d);
  if (!s.length) return;
  const i = Math.min(...t.map((d) => d.x)), r = o.length ? Math.max(...o.map((d) => d.y + d.height)) + n : Math.min(...t.map((d) => d.y)), h = o.length ? Math.max(...o.map((d) => d.x + d.width)) : i, m = s.reduce((d, w) => d + (w.width + n) * (w.height + n), 0), y = Math.max(h - i, Math.sqrt(m) * 1.5, ...s.map((d) => d.width));
  let p = i, a = r, c = 0;
  for (const d of s)
    p > i && p + d.width > i + y && (p = i, a += c + n, c = 0), d.x = p, d.y = a, p += d.width + n, c = Math.max(c, d.height);
}
function Bo(t, e, { gap: n = 48, obstacles: o = [] } = {}) {
  if (!t.length) return [];
  const s = new Map(t.map((l) => [l.id, l])), i = new Map(t.map((l) => [l.id, []])), r = new Map(t.map((l) => [l.id, 0]));
  for (const [l, u] of e)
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
  for (const l of t) r.get(l.id) === 0 && !m.has(l.id) && p(l.id);
  for (const l of t) m.has(l.id) || p(l.id);
  const a = [];
  for (const l of t) {
    const u = m.get(l.id);
    a[u] = Math.max(a[u] ?? 0, l.height);
  }
  const c = Math.min(...t.map((l) => l.x)), d = Math.min(...t.map((l) => l.y)), w = [];
  a.forEach((l, u) => {
    w[u] = u === 0 ? d : w[u - 1] + a[u - 1] + n;
  });
  const x = /* @__PURE__ */ new Map(), g = (l) => {
    const u = h.get(l), f = u.reduce((S, O) => S + g(O), 0) + n * Math.max(0, u.length - 1), b = Math.max(s.get(l).width, f);
    return x.set(l, b), b;
  }, k = /* @__PURE__ */ new Map(), $ = (l, u) => {
    const f = s.get(l), b = h.get(l), S = x.get(l), O = w[m.get(l)];
    if (!b.length) {
      k.set(l, { id: l, x: u + (S - f.width) / 2, y: O });
      return;
    }
    const M = b.reduce((N, R) => N + x.get(R), 0) + n * (b.length - 1);
    let A = u + (S - M) / 2;
    for (const N of b)
      $(N, A), A += x.get(N) + n;
    const z = k.get(b[0]), P = k.get(b[b.length - 1]), T = (z.x + s.get(b[0]).width / 2 + P.x + s.get(b[b.length - 1]).width / 2) / 2, _ = Math.min(Math.max(T - f.width / 2, u), u + S - f.width);
    k.set(l, { id: l, x: _, y: O });
  };
  let I = c;
  for (const l of y) {
    const u = g(l);
    $(l, I), I += u + n;
  }
  const E = t.map((l) => k.get(l.id));
  return Fo(t, E, o, n);
}
function Fo(t, e, n, o) {
  if (!n.length) return e;
  let s = 0;
  for (let i = 0; i <= n.length; i += 1) {
    let r = 0;
    if (e.forEach((h, m) => {
      const y = { ...t[m], x: h.x, y: h.y + s };
      for (const p of n)
        zt(y, p, o) && (r = Math.max(r, p.y + p.height + o - y.y));
    }), !r) break;
    s += r;
  }
  return s ? e.map((i) => ({ ...i, y: i.y + s })) : e;
}
function Uo() {
  const t = "abcdefghijklmnopqrstuvwxyz0123456789";
  let e = "";
  for (let n = 0; n < 12; n += 1) e += t[Math.floor(Math.random() * t.length)];
  return e;
}
function qo(t) {
  const e = (i) => {
    const r = (parseInt(i, 16) || 0) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  }, n = (i) => 0.2126 * e(i.substr(1, 2)) + 0.7152 * e(i.substr(3, 2)) + 0.0722 * e(i.substr(-2)), o = (i, r) => {
    const [h, m] = [n(i), n(r)];
    return (Math.max(h, m) + 0.05) / (Math.min(h, m) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(t) ? t : "#7aa2c8";
  return o(s, "#ffffff") > o(s, "#000000") ? "#ffffff" : "#000000";
}
function Ho(t, e, n) {
  return t.x < e.x + e.width + n && t.x + t.width + n > e.x && t.y < e.y + e.height + n && t.y + t.height + n > e.y;
}
function Go(t, e, n, o, s, i) {
  let r = t;
  for (let h = 0; h <= e.length; h += 1) {
    const m = e.filter((a) => r.some((c) => Ho({ ...c, width: n, height: o }, a, i)));
    if (!m.length) return r;
    let y = 0, p = 0;
    s === "left" ? y = Math.min(...m.map((a) => a.x - i)) - Math.max(...r.map((a) => a.x + n)) : s === "above" ? p = Math.min(...m.map((a) => a.y - i)) - Math.max(...r.map((a) => a.y + o)) : s === "below" || s === "center" ? p = Math.max(...m.map((a) => a.y + a.height + i)) - Math.min(...r.map((a) => a.y)) : y = Math.max(...m.map((a) => a.x + a.width + i)) - Math.min(...r.map((a) => a.x)), r = r.map((a) => ({ x: a.x + y, y: a.y + p }));
  }
  return r;
}
function tn(t, e) {
  if (e) {
    const n = t.nodes.find((s) => v(s) === e);
    if (n) return n;
    const o = t.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === e.trim().toLowerCase());
    if (o.length === 1) return o[0];
  }
  return [...t.nodes].sort((n, o) => V(o).x + V(o).width - (V(n).x + V(n).width))[0];
}
function ee(t, e) {
  const n = e === "grid" ? Math.ceil(Math.sqrt(t)) : t;
  return Array.from({ length: t }, (o, s) => ({
    row: e === "column" ? s : e === "grid" ? Math.floor(s / n) : 0,
    column: e === "column" ? 0 : e === "grid" ? s % n : s
  }));
}
function Wo(t, e, n, o) {
  const s = e.count, i = e.placement || {}, r = i.gap ?? (i.connect ? En : 48);
  if (e.x !== void 0 && e.y !== void 0) {
    const c = i.arrangement || "row";
    return { points: ee(s, c).map(({ row: w, column: x }) => ({
      x: e.x + x * (n + r),
      y: e.y + w * (o + r)
    })), arrangement: c, gap: r };
  }
  const h = tn(t, i.relativeTo), m = h ? V(h) : { x: 0, y: 0, width: 160, height: 100 }, y = i.direction || "right", p = i.arrangement || (["left", "right"].includes(y) ? "column" : "row"), a = ee(s, p).map(({ row: c, column: d }) => {
    let w = m.x + d * (n + r), x = m.y + c * (o + r);
    return y === "right" && (w += m.width + r), y === "left" && (w -= n + r), y === "below" && (x += m.height + r), y === "above" && (x -= o + r), { x: w, y: x };
  });
  return { points: Go(a, t.nodes.map(V), n, o, y, r), arrangement: p, gap: r };
}
function Ko(t, e) {
  if (!t) return { childId: `${It}${e()}` };
  const n = t.match(/->(__free_.+)$/);
  return { id: t, childId: n ? n[1] : `${It}${t.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function Kt(t, e) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}~${n}`); ) n += 1;
  return `${e}~${n}`;
}
const Vt = (t, e) => JSON.stringify([t, e]);
function vt(t, e, n) {
  return new Y(
    "id_taken",
    409,
    `${t} names ${e} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${e}s in a later operation.`,
    { ids: n }
  );
}
const ve = (t, e) => JSON.stringify(t) === JSON.stringify(e), Vo = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], Jt = (t) => JSON.parse(JSON.stringify(t)), Tt = 1e6, Se = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, ft = (t) => ({ id: v(t), ...V(t), rotationAngle: W(t, "rotationAngle") });
function vs(t, e, n = {}) {
  const o = Dt(n), s = Yt(n), i = n.idFactory || Uo, r = Bt(t), h = Io(e, {
    ...n,
    existingNodeIds: r.nodes.map(v),
    existingConnectionIds: rt(r).map(({ association: c }) => c.id)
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
  if (e.operations.forEach((c, d) => {
    const w = d + 1, x = `Operation ${w}`, g = { operation: w, kind: c.kind, matched: [], changed: [] };
    a.operations.push(g);
    const k = () => a.warnings.push(`${x} matched no notes.`), $ = (l) => {
      a.skipped.push({ operation: w, id: v(l), reason: "locked" });
    }, I = (l) => {
      const u = r.nodes.length + l;
      if (l > 0 && u > s.notesPerSlate && u > y)
        throw new Y(
          "note_limit",
          422,
          `${x} would leave ${u} notes; a slate can hold at most ${s.notesPerSlate} notes.`,
          { limit: s.notesPerSlate, operation: w }
        );
    }, E = (l, u) => {
      if (u > 0 && l > s.connectorsPerSlate)
        throw new Y(
          "connector_limit",
          422,
          `${x} would leave ${l} connectors; a slate can hold at most ${s.connectorsPerSlate} connectors.`,
          { limit: s.connectorsPerSlate, operation: w }
        );
    };
    switch (c.kind) {
      case "add_nodes": {
        if (c.ink !== void 0) {
          const X = We(c.ink);
          if (!X.ok) throw new Y("invalid_operation_plan", 400, `${x} ink ${X.message}`, { operation: w });
          const kt = new Set(r.nodes.map(v)), Z = c.ids?.[0] || i();
          if (g.matched.push(Z), kt.has(Z)) {
            if (!n.replay) throw vt(x, "note", [Z]);
          } else {
            I(1);
            const F = Ke(X.ink), pt = { ...F.options, id: Z, name: Z };
            C.x.store(pt, F.x, o), C.y.store(pt, F.y, o), r.nodes.push({ options: pt, relationships: { associations: [] } }), g.changed.push(Z), a.created.push(Z);
          }
          p.push({ ...c, ids: [Z] });
          return;
        }
        const l = c.preset ? hn[c.preset] : void 0, u = c.placement?.connect === !0, f = u ? r.nodes.find((X) => v(X) === c.placement.relativeTo) : void 0;
        if (u && !f)
          throw new Y("no_match", 409, `${x} placement.relativeTo names no note on the slate to connect from.`, { operation: w });
        if (f && f.options.isLocked === !0) {
          $(f);
          return;
        }
        const b = c.shape ?? l?.shape, S = f ? V(f) : void 0, O = typeof b == "string" && b.toLowerCase() === "triangle", M = b && typeof b == "object" ? en(b) : 0, A = c.media !== void 0 ? qe(c.media) : null;
        if (A && !A.ok) throw new Y("invalid_operation_plan", 400, `${x} media ${A.message}`, { operation: w });
        const z = c.photo !== void 0 ? He(c.photo) : null;
        if (z && !z.ok) throw new Y("invalid_operation_plan", 400, `${x} photo ${z.message}`, { operation: w });
        const P = A?.ok ? Zn(A.media.provider) : z?.ok ? mo(z.photo.width, z.photo.height) : void 0, T = c.width ?? P?.width ?? l?.width ?? S?.width ?? (O ? 150 : M ? Math.round(M >= 1 ? 180 : 180 * M) : 180), _ = c.height ?? P?.height ?? l?.height ?? S?.height ?? (O ? 130 : M ? Math.round(M >= 1 ? 180 / M : 180) : 110), N = f ?? tn(r, c.placement?.relativeTo), R = c.style?.backgroundColor || l?.style?.backgroundColor || N?.options.backgroundColor || "#7aa2c8", { points: j, arrangement: J, gap: et } = Wo(r, c, T, _), B = new Set(rt(r).map(({ association: X }) => X.id)), at = new Set(r.nodes.map(v)), q = (c.ids || []).filter((X) => at.has(X));
        if (q.length && !n.replay) throw vt(x, "note", q);
        const xt = j.map((X, kt) => c.ids?.[kt] || i());
        I(xt.filter((X) => !at.has(X)).length), f && E(B.size + xt.filter((X) => !at.has(X)).length, xt.length), j.forEach(({ x: X, y: kt }, Z) => {
          const F = xt[Z];
          if (g.matched.push(F), at.has(F)) return;
          const pt = c.text ? c.count > 1 ? c.text.replace(/\{n\}/g, `${Z + 1}`) : c.text : "", Mt = f ? Jt(f.options) : void 0;
          if (Mt) for (const it of Vo) delete Mt[it];
          const st = Mt ? { ...Mt, id: F, name: F, text: pt, width: T, height: _ } : {
            id: F,
            name: F,
            text: pt,
            defaultShaped: !0,
            width: T,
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
          b && C.shape.store(st, b, o), C.x.store(st, X, o), C.y.store(st, kt, o), f || C.foregroundColor.store(st, qo(R), o);
          for (const [it, Ft] of Object.entries(l?.style || {})) C[it].store(st, Ft, o);
          for (const [it, Ft] of Object.entries(c.style || {})) C[it].store(st, Ft, o);
          if (A?.ok && lo(st, A.media), z?.ok && go(st, z.photo), r.nodes.push({ options: st, relationships: { associations: [] } }), g.changed.push(F), a.created.push(F), f) {
            const it = Kt(B, St(v(f), F));
            B.add(it), f.relationships.associations.push({ id: it, parentId: v(f), childId: F, ...Ht }), a.connected.push(it);
          }
        });
        const { placement: ms, ...an } = c;
        p.push({
          ...an,
          ids: xt,
          x: j[0].x,
          y: j[0].y,
          placement: { arrangement: J, gap: et, ...f ? { relativeTo: v(f), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const l = nt(r, c.target, `${x} target`);
        g.matched = l.map(v), l.length || k();
        const u = [];
        for (const f of l) {
          if (f.options.isLocked === !0 && c.changes.locked !== !1) {
            $(f);
            continue;
          }
          const b = JSON.stringify(f.options);
          for (const [S, O] of Object.entries(c.changes))
            Et[S] || C[S].store(f.options, O, o);
          Jo(f.options, c.changes), u.push(v(f)), JSON.stringify(f.options) !== b && g.changed.push(v(f));
        }
        if (c.changes.order && u.length) {
          const f = new Set(u), b = r.nodes.map(v), S = r.nodes.filter((M) => f.has(v(M))), O = r.nodes.filter((M) => !f.has(v(M)));
          r.nodes = c.changes.order === "front" ? [...O, ...S] : [...S, ...O], r.nodes.forEach((M, A) => {
            const z = v(M);
            f.has(z) && b[A] !== z && !g.changed.includes(z) && g.changed.push(z);
          });
        }
        a.updated.push(...u), u.length && p.push({ kind: "update_nodes", target: { ids: u }, changes: c.changes });
        return;
      }
      case "delete_nodes": {
        const l = nt(r, c.target, `${x} target`);
        if (g.matched = l.map(v), l.length || k(), !c.target.ids && r.nodes.length > 1 && l.length === r.nodes.length && !Je.test(n.userMessage || ""))
          throw new Y("invalid_operation_plan", 400, `${x} cannot delete every note without an explicit request.`);
        const f = /* @__PURE__ */ new Set();
        for (const b of l)
          b.options.isLocked === !0 ? $(b) : f.add(v(b));
        r.nodes = r.nodes.filter((b) => !f.has(v(b)));
        for (const b of r.nodes)
          b.relationships.associations = b.relationships.associations.filter(
            (S) => !f.has(S.parentId) && !f.has(S.childId)
          );
        g.changed = [...f], a.deleted.push(...f), f.size && p.push({ kind: "delete_nodes", target: { ids: [...f] } });
        return;
      }
      case "tidy_ink": {
        const l = nt(r, c.target, `${x} target`).filter((S) => he(S.options));
        g.matched = l.map(v), l.length || k();
        const u = new Set(r.nodes.map(v)), f = [], b = [];
        for (const S of l) {
          if (S.options.isLocked === !0) {
            $(S);
            continue;
          }
          const O = So(S.options);
          if (!O) continue;
          const M = v(S), A = c.ids?.[b.length] || i();
          if (u.has(A)) throw vt(x, "note", [A]);
          u.add(A);
          const z = r.nodes.indexOf(S), P = { ...O, id: A, name: A };
          C.x.store(P, O.x, o), C.y.store(P, O.y, o), r.nodes[z] = { options: P, relationships: S.relationships };
          for (const T of r.nodes)
            for (const _ of T.relationships.associations)
              _.parentId === M && (_.parentId = A), _.childId === M && (_.childId = A);
          f.push(M), b.push(A);
        }
        g.changed = b, a.deleted.push(...f), a.created.push(...b), l.length && !b.length && a.warnings.push(`${x} found no stroke that looks like a shape or a straight line.`), b.length && p.push({ kind: "tidy_ink", target: { ids: f }, ids: b });
        return;
      }
      case "duplicate_nodes": {
        const l = nt(r, c.target, `${x} target`);
        g.matched = l.map(v), l.length || k();
        const u = c.offset ?? Mn, f = new Set(r.nodes.map(v)), b = (c.ids || []).filter((P) => f.has(P));
        if (b.length && !n.replay) throw vt(x, "note", b);
        const S = l.map((P, T) => c.ids?.[T] || i());
        I(S.filter((P) => !f.has(P)).length);
        for (const P of l) {
          const T = W(P, "x") + u.x, _ = W(P, "y") + u.y;
          if (Math.abs(T) > Tt || Math.abs(_) > Tt)
            throw new Y(
              "invalid_operation_plan",
              400,
              `${x} would put the copy of ${v(P)} at ${T}, ${_}; a note's position must be from -${Tt} to ${Tt}.`
            );
        }
        const O = new Map(l.map((P, T) => [v(P), S[T]])), M = /* @__PURE__ */ new Map();
        l.forEach((P, T) => {
          const _ = S[T];
          if (f.has(_)) return;
          const N = { options: { ...Jt(P.options), id: _, name: _ }, relationships: { associations: [] } };
          C.x.store(N.options, W(P, "x") + u.x, o), C.y.store(N.options, W(P, "y") + u.y, o), r.nodes.push(N), M.set(_, N), g.changed.push(_), a.created.push(_);
        });
        const A = new Set(rt(r).map(({ association: P }) => P.id));
        let z = 0;
        for (const P of l) {
          const T = M.get(O.get(v(P)));
          if (T)
            for (const _ of P.relationships.associations) {
              const N = O.get(_.childId);
              if (!N || ct(_)) continue;
              const R = Kt(A, St(v(T), N));
              A.add(R), T.relationships.associations.push({ ...Jt(_), id: R, parentId: v(T), childId: N }), a.connected.push(R), z += 1;
            }
        }
        E(A.size, z), l.length && p.push({ kind: "duplicate_nodes", target: { ids: l.map(v) }, ids: S, offset: { ...u } });
        return;
      }
      case "connect_nodes": {
        const l = nt(r, c.from, `${x} from`), u = c.to?.point, f = u ? [] : nt(r, c.to, `${x} to`);
        (!l.length || !u && !f.length) && k();
        const b = l.length * (u ? 1 : f.length);
        if (b > s.connectorsPerOperation)
          throw new Y(
            "connector_limit",
            422,
            `${x} would join ${b} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const S = /* @__PURE__ */ new Set(), O = /* @__PURE__ */ new Map();
        for (const { association: T } of rt(r)) {
          S.add(T.id);
          const _ = Vt(T.parentId, T.childId);
          O.has(_) || O.set(_, T.id);
        }
        const M = [], A = [], z = [];
        let P = 0;
        for (const T of l) {
          const _ = v(T), N = u ? [null] : f.filter((R) => v(R) !== _);
          if (T.options.isLocked === !0) {
            N.length && $(T), P += N.length;
            continue;
          }
          N.length && z.push(_);
          for (const R of N) {
            const j = c.ids?.[P];
            if (P += 1, !R) {
              const at = Ko(j, i), q = at.id ?? St(_, at.childId);
              if (S.has(q)) {
                n.replay || M.push(q), A.push(q), g.matched.push(q);
                continue;
              }
              T.relationships.associations.push({ id: q, parentId: _, childId: at.childId, targetPoint: { ...u }, ...Ht, ...c.style || {} }), S.add(q), A.push(q), g.matched.push(q), g.changed.push(q), a.connected.push(q);
              continue;
            }
            const J = v(R), et = O.get(Vt(_, J));
            if (et) {
              A.push(et), g.matched.push(et);
              continue;
            }
            if (j && S.has(j)) {
              n.replay || M.push(j), A.push(j), g.matched.push(j);
              continue;
            }
            const B = j || Kt(S, St(_, J));
            T.relationships.associations.push({ id: B, parentId: _, childId: J, ...Ht, ...c.style || {} }), S.add(B), O.set(Vt(_, J), B), A.push(B), g.matched.push(B), g.changed.push(B), a.connected.push(B);
          }
        }
        if (M.length) throw vt(x, "connector", M);
        if (S.size > s.connectorsPerSlate && g.changed.length)
          throw new Y(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${S.size}.`,
            { limit: s.connectorsPerSlate }
          );
        g.changed.length && p.push({
          kind: "connect_nodes",
          from: { ids: z },
          to: u ? { point: { ...u } } : { ids: f.map(v) },
          ids: A,
          ...c.style ? { style: c.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let l;
        if (c.connectionIds) {
          const u = new Set(c.connectionIds);
          l = rt(r).filter(({ association: f }) => u.has(f.id));
        } else {
          const u = new Set(nt(r, c.from, `${x} from`).map(v)), f = new Set(nt(r, c.to, `${x} to`).map(v));
          l = rt(r).filter(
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
          const b = JSON.stringify([v(u), f]), S = Object.entries(c.changes).filter(([M]) => !re.includes(M));
          for (const [M, A] of S) f[dt[M].field || M] = A;
          const O = Lo(r, u, f, c.changes, x, i);
          JSON.stringify([v(O), f]) !== b && g.changed.push(f.id);
        }
        a.connectionsUpdated.push(...g.matched), l.length && p.push({ kind: "update_connections", connectionIds: g.matched, changes: c.changes });
        return;
      }
      case "arrange_nodes": {
        const l = nt(r, c.target, `${x} target`);
        g.matched = l.map(v), l.length || k();
        const u = l.filter((_) => _.options.isLocked !== !0 ? !0 : ($(_), !1));
        if (!u.length) return;
        const f = c.layout;
        let b;
        if (Se[f]) b = zo(Se[f], u.map(ft));
        else if (f === "distribute-horizontal" || f === "distribute-vertical")
          b = Ro(f === "distribute-horizontal" ? "horizontal" : "vertical", u.map(ft));
        else if (f === "tidy") {
          const _ = new Set(u.map(v)), N = r.nodes.filter((R) => !_.has(v(R))).map(ft);
          b = Yo(u.map(ft), N, { gap: c.gap ?? 20 });
        } else if (f === "tree") {
          const _ = rt(r).filter(({ association: j }) => !ct(j)).map(({ association: j }) => [j.parentId, j.childId]), N = new Set(u.map(v)), R = r.nodes.filter((j) => !N.has(v(j))).map(ft);
          b = Bo(u.map(ft), _, { gap: c.gap ?? 48, obstacles: R });
        }
        if (b) {
          const _ = new Map(u.map((N) => [v(N), N]));
          for (const N of b) {
            const R = _.get(N.id), j = [W(R, "x"), W(R, "y")];
            C.x.store(R.options, N.x, o), C.y.store(R.options, N.y, o), ve(j, [N.x, N.y]) || g.changed.push(N.id);
          }
          a.updated.push(...u.map(v)), p.push({ kind: "arrange_nodes", target: { ids: u.map(v) }, layout: c.layout, ...c.gap !== void 0 ? { gap: c.gap } : {} });
          return;
        }
        const S = u.map(V), O = c.gap ?? 48, M = Math.min(...S.map((_) => _.x)), A = Math.min(...S.map((_) => _.y)), z = Math.max(...S.map((_) => _.width), 120), P = Math.max(...S.map((_) => _.height), 80), T = ee(u.length, c.layout === "circle" ? "row" : c.layout);
        u.forEach((_, N) => {
          const R = [W(_, "x"), W(_, "y")];
          let j, J;
          if (c.layout === "circle") {
            const et = Math.max(180, u.length * 35), B = Math.PI * 2 * N / u.length;
            j = M + et + Math.cos(B) * et, J = A + et + Math.sin(B) * et;
          } else
            j = M + T[N].column * (z + O), J = A + T[N].row * (P + O);
          C.x.store(_.options, j, o), C.y.store(_.options, J, o), ve(R, [j, J]) || g.changed.push(v(_));
        }), a.updated.push(...u.map(v)), p.push({ kind: "arrange_nodes", target: { ids: u.map(v) }, layout: c.layout, ...c.gap !== void 0 ? { gap: O } : {} });
        return;
      }
      case "update_slate": {
        const l = c.changes, u = JSON.stringify(r);
        for (const [f, b] of Object.entries(gt))
          l[f] !== void 0 && b.store(r, l[f]);
        JSON.stringify(r) !== u && g.changed.push("slate"), p.push({ kind: "update_slate", changes: l });
        return;
      }
    }
  }), n.requireMatches && a.warnings.length) {
    const c = a.warnings[0];
    throw new Y("no_match", 409, c, { operation: Number(c.match(/^Operation (\d+)/)?.[1]) });
  }
  return a.unchanged = JSON.stringify(r) === m, { slate: r, materializedPlan: { message: e.message.trim(), operations: p }, report: a };
}
function Jo(t, e) {
  const n = e.shape;
  if (!n || typeof n != "object" || t.shape !== "custom" || e.width !== void 0 && e.height !== void 0) return;
  const o = en(n);
  if (!o) return;
  const s = (i) => Math.round(Math.min(5e3, Math.max(20, i)));
  e.height !== void 0 ? t.width = s(Number(t.height) * o) : t.height = s(Number(t.width || 180) / o);
}
function en(t) {
  const e = ne(t);
  return e.ok && e.shape.aspect > 0 ? Math.min(10, Math.max(0.1, e.shape.aspect)) : 0;
}
const _e = ["id", ...Object.keys(C), "image", "media", "photo", "ink", "styleRole"], Pt = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), Ot = (t) => t.options.isComment === !0;
function nn(t, e) {
  const n = t.options, o = (i) => !e || e.includes(i), s = { id: v(t) };
  for (const [i, r] of Object.entries(C)) {
    if (!o(i)) continue;
    const h = r.read(n);
    s[i] = h === void 0 ? null : h;
  }
  return o("image") && (s.image = n.image || null), o("media") && (s.media = ho(n)), o("photo") && (s.photo = yo(n)), o("ink") && (s.ink = Ve(n)), o("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function on(t) {
  const e = ct(t), n = { id: t.id, from: t.parentId, to: e ? null : t.childId };
  for (const [s, i] of Object.entries(dt)) {
    if (re.includes(s)) continue;
    const r = t[i.field ?? s];
    n[s] = r === void 0 ? null : r;
  }
  e && (n.toPoint = t.targetPoint ?? null);
  const o = jo(t);
  return (o.fromEnd !== "follow" || o.toEnd !== "follow") && Object.assign(n, o), n;
}
const bt = (t) => new Y("invalid_selection", 400, t);
function Zo(t) {
  const e = {};
  if (t.ids !== void 0 && (e.ids = t.ids), t.within !== void 0 && (e.within = t.within), t.groupId !== void 0 && (e.groupId = t.groupId), t.q !== void 0)
    e.text = t.q, e.all = !0, t.match !== void 0 && (e.match = t.match);
  else if (t.match !== void 0)
    throw bt("match goes with q.");
  if (!Object.keys(e).length) return null;
  const n = ht(e, "selection").map(
    (o) => o.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw bt(n.join(" "));
  return e;
}
const Qo = (t) => btoa(encodeURIComponent(JSON.stringify(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function ts(t) {
  try {
    const { after: e, at: n } = JSON.parse(decodeURIComponent(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof e == "string" && e && Number.isSafeInteger(n) && n >= 0) return { after: e, at: n };
  } catch {
  }
  throw bt("cursor is not one this slate gave. Read again from the first page.");
}
function es(t, { after: e, at: n }) {
  let o = -1;
  if (t.forEach((s, i) => {
    v(s) === e && (o < 0 || Math.abs(i - n) < Math.abs(o - n)) && (o = i);
  }), o < 0) throw bt("The note this cursor continues from is gone. Read again from the first page.");
  return o + 1;
}
function ns(t) {
  if (!t.length) return null;
  const e = t.map(V), n = Math.min(...e.map((r) => r.x)), o = Math.min(...e.map((r) => r.y)), s = Math.max(...e.map((r) => r.x + r.width)), i = Math.max(...e.map((r) => r.y + r.height));
  return { x: n, y: o, width: s - n, height: i - o };
}
function Ss(t, e = {}) {
  const n = Bt(t), o = n.nodes.filter((k) => !Ot(k)), s = e.fields;
  if (s !== void 0) {
    const k = s.filter(($) => !_e.includes($));
    if (k.length) throw bt(`Unknown note field: ${k.join(", ")}. Choose from ${_e.join(", ")}.`);
  }
  const i = e.limit ?? Pt.notes;
  if (!Number.isInteger(i) || i < 1 || i > Pt.maxNotes)
    throw bt(`limit must be a whole number from 1 to ${Pt.maxNotes}.`);
  const r = e.maxChars ?? Pt.maxChars, h = Zo(e), m = h ? nt({ ...n, nodes: o }, h, "selection") : o;
  let y = 0;
  e.cursor !== void 0 && (y = es(m, ts(e.cursor)));
  const p = new Set(n.nodes.filter(Ot).map(v)), a = /* @__PURE__ */ new Map();
  for (const { association: k } of rt(n)) {
    if (p.has(k.parentId) || p.has(k.childId)) continue;
    const $ = a.get(k.parentId) ?? [];
    $.push(k), a.set(k.parentId, $);
  }
  const c = [], d = [];
  let w = 0, x = y;
  for (; x < m.length && c.length < i; x += 1) {
    const k = m[x], $ = nn(k, s), I = (a.get(v(k)) ?? []).map(on), E = JSON.stringify($).length + JSON.stringify(I).length;
    if (c.length && w + E > r) break;
    w += E, c.push($), d.push(...I);
  }
  const g = c[c.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: Un(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: ns(o),
    nodeCount: m.length,
    nodes: c,
    connections: d,
    nextCursor: x < m.length && g ? Qo({ after: g.id, at: x - 1 }) : null
  };
}
const os = [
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
function _s(t) {
  const e = Bt(t), n = new Set(e.nodes.filter(Ot).map(v)), o = {};
  for (const i of os) e.options[i] !== void 0 && (o[i] = e.options[i]);
  const s = e.nodes.filter((i) => !n.has(v(i))).map((i) => ({
    options: i.options,
    relationships: {
      ...i.relationships,
      associations: i.relationships.associations.filter((r) => !n.has(r.childId))
    }
  }));
  return { options: o, nodes: s, shareId: `${t?.shareId ?? e.options.shareId ?? ""}` };
}
const ss = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], is = [
  "lineColor",
  "lineWidth",
  "lineOpacity",
  "lineType",
  "lineCurveType",
  "lineCurviness",
  "showParentArrow",
  "showChildArrow"
];
function Is(t) {
  const e = Bt(t), n = e.nodes.filter((r) => !Ot(r)), o = new Set(e.nodes.filter(Ot).map((r) => r.options.id)), s = n.slice(0, 150).map((r) => {
    const h = nn(r, ss);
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
      ...h.hiddenControls?.length ? { hiddenControls: h.hiddenControls } : {},
      ...he(r.options) ? { ink: r.options.ink.tool } : {}
    };
  }), i = rt(e).filter(({ association: r }) => !o.has(r.parentId) && !o.has(r.childId)).slice(0, 250).map(({ association: r }) => {
    const h = on(r);
    return {
      id: h.id,
      from: h.from,
      to: h.to,
      ..."toPoint" in h ? { toPoint: h.toPoint } : {},
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in h ? { fromEnd: h.fromEnd, toEnd: h.toEnd } : {},
      label: h.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
      ...Object.fromEntries(is.map((m) => [m, h[m] ?? void 0]))
    };
  });
  return {
    name: e.options.name || "",
    description: e.options.description || "",
    nodeCount: n.length,
    nodes: s,
    connections: i
  };
}
const rs = /^Operation (\d+) (.+)$/s, as = {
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
function Ie(t) {
  const e = [...new Set(t)].sort((o, s) => o - s), n = [];
  for (let o = 0; o < e.length; o += 1) {
    let s = o;
    for (; s + 1 < e.length && e[s + 1] === e[s] + 1; ) s += 1;
    n.push(s > o ? `${e[o]}–${e[s]}` : String(e[o])), o = s;
  }
  return n.join(", ");
}
function Os(t) {
  return String(t ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((e) => e.trim()).filter(Boolean);
}
function sn(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const o = String(n ?? "").trim();
    if (!o) continue;
    const s = rs.exec(o), i = s ? s[2] : o, r = s ? `op:${i}` : `plan:${o}`, h = e.get(r) ?? { problem: i, operations: [], message: "" };
    s && h.operations.push(Number(s[1])), e.set(r, h);
  }
  for (const n of e.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [o, ...s] = n.problem.split(" "), i = as[o];
      n.message = i ? `Operations ${Ie(n.operations)} ${[i, ...s].join(" ")}` : `Operations ${Ie(n.operations)}: ${n.problem}`;
    }
  return [...e.values()];
}
const cs = (t) => wt.filter((e) => Rt[e].includes(t));
function ds(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { problem: n } of sn(t)) {
    if (/^count must be an integer/.test(n)) {
      e.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const o = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (o) {
      const s = o[1], i = cs(s);
      s === "connectionIds" ? e.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : i.length ? e.add(`${s} belongs to ${i.join(", ")} only.`) : e.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && e.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && e.add(`kind is one of ${wt.join(", ")}.`);
  }
  return [...e];
}
function Es(t = {}) {
  const e = Dt(t), n = (o, s) => Object.fromEntries(Object.entries(o).map(([i, r]) => [i, { ...tt(s(r)), description: r.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(wt.map((o) => [o, { fields: Rt[o].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(C, (o) => o.spec(e)), ...n(Et, (o) => o.spec) },
    noteStyleKeys: [...oe],
    connectorKeys: n(dt, (o) => o.spec),
    connectorStyleKeys: [...ae],
    slateKeys: Object.fromEntries(
      Object.entries(gt).map(([o, s]) => [
        o,
        { ...o === "background" ? Re() : o === "style" ? Le() : tt(s.spec), description: s.description }
      ])
    ),
    selector: De(),
    layouts: [...se],
    presets: [...ie],
    limits: Yt(t),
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
function ls(t = {}, e = {}) {
  const n = Dt(t), o = Yt(t), s = (a) => {
    const c = tt(C[a].spec(n));
    return e.modelTool ? yn(c) : c;
  }, i = (a) => Object.fromEntries(a.map((c) => [c, s(c)])), r = (a) => Object.fromEntries(a.map((c) => [c, { ...s(c), description: C[c].description }])), h = (a) => Object.fromEntries(a.map((c) => [c, tt(dt[c].spec)])), m = De(), y = { type: "array", items: { type: "string" } }, p = rn();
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
        description: hs(o.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${p}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...wt], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: o.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${o.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...i(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...ie],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...y, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. tidy_ink: ids for the notes its strokes become. An id already in use is refused." },
            connectionIds: {
              ...y,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...tt({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...Ee] },
                arrangement: { type: "string", enum: [...Me] },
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
                url: { type: "string", maxLength: K.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: K.titleLength },
                author: { type: "string", maxLength: K.authorLength },
                start: { type: "integer", minimum: 1, maximum: K.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: K.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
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
                url: { type: "string", maxLength: ot.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: ot.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: ot.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: ot.altLength, description: "What the photo shows, for a screen reader." }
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
                  maxItems: G.points,
                  items: { type: "array", minItems: 2, maxItems: 3, items: { type: "number" } },
                  description: "[x, y] or [x, y, pressure 0 to 1] in canvas units, in drawing order."
                },
                tool: { type: "string", enum: ["pen", "highlighter"], description: "pen (the default) or highlighter (wide, see-through)." },
                color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
                size: { type: "number", minimum: G.minSize, maximum: G.maxSize, description: "Width in canvas units: 4 for a pen, 18 for a highlighter when left out." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...i(oe), ...h(ae) }
            },
            target: m,
            from: m,
            to: {
              ...m,
              description: `${m.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...m.properties, point: tt({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...se],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(gt).join(", ")}.`,
              properties: {
                ...r(Object.keys(C)),
                ...Object.fromEntries(Object.entries(Et).map(([a, c]) => [a, tt(c.spec)])),
                ...h(Object.keys(dt)),
                ...Object.fromEntries(
                  Object.entries(gt).map(([a, c]) => [a, a === "background" ? Re() : a === "style" ? Le() : tt(c.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function rn() {
  return wt.map((t) => `${t}: ${Rt[t].filter((e) => e !== "kind").join(", ")}`).join("; ");
}
function hs(t = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${rn()}.`,
    `add_nodes requires count (1 to ${t}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const Ms = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: ls({}, { modelTool: !0 })
});
function As(t) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...sn(t).map((n) => n.message), ...ds(t)].join(" ")}`;
}
function Ns(t) {
  if (typeof t?.message == "string" && t.message.trim()) return t.message.trim();
  const e = (t?.operations || []).reduce(
    (n, o) => n + (o.kind === "add_nodes" ? o.count || 0 : 1),
    0
  );
  return `Done — I applied ${e} ${e === 1 ? "change" : "changes"} to the slate.`;
}
const us = /^\s*-?\d+(?:\.\d+)?\s*$/, ps = /^\s*\d+\s*$/, fs = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
};
function Ts(t) {
  if (!L(t) || !Array.isArray(t.operations)) return { plan: t, changes: [] };
  const e = [], n = t.operations.map((o, s) => {
    if (!L(o) || typeof o.kind != "string") return o;
    const i = `Operation ${s + 1}`, r = fs[o.kind];
    if (!r) return o;
    const h = { ...o };
    for (const [m, y] of Object.entries(r)) {
      const p = h[m];
      typeof p == "string" && (y === "integer" ? ps : us).test(p) && (h[m] = Number(p), e.push(`${i} ${m} ${JSON.stringify(p)} read as ${h[m]}.`));
    }
    return o.kind === "add_nodes" && h.count === void 0 && Array.isArray(h.ids) && h.ids.length > 0 && h.ids.every((m) => typeof m == "string" && m.length > 0) && (h.count = h.ids.length, e.push(`${i} count read as ${h.count}, one note per id.`)), h;
  });
  return e.length ? { plan: { ...t, operations: n }, changes: e } : { plan: t, changes: e };
}
export {
  bn as BORDER_STYLES,
  dt as CONNECTOR_KEYS,
  ae as CONNECTOR_STYLE_KEYS,
  Nn as DEFAULT_FONTS,
  os as DOCUMENT_OPTION_KEYS,
  wn as EFFECTS,
  _t as INK_DEFAULTS,
  G as INK_LIMITS,
  Ge as INK_TOOLS,
  se as LAYOUTS,
  An as LIMITS,
  ws as MEDIA_FRAME_ORIGINS,
  Gn as MEDIA_HOST_NAMES,
  K as MEDIA_LIMITS,
  Vn as MEDIA_NOTE_SIZE,
  Ye as MEDIA_PROVIDERS,
  Et as NODE_INTENT_KEYS,
  C as NODE_KEYS,
  oe as NODE_STYLE_KEYS,
  _e as NOTE_READ_KEYS,
  Rt as OPERATION_FIELDS,
  Y as OperationPlanError,
  Jn as PAGE_NOTE_SIZE,
  ot as PHOTO_LIMITS,
  uo as PHOTO_NOTE_LONG_SIDE,
  ie as PRESETS,
  Pt as READ_LIMITS,
  gt as SLATE_KEYS,
  wt as SLATE_OPERATION_KINDS,
  Ms as SLATE_OPERATION_TOOL,
  Wn as VIDEO_PROVIDERS,
  zo as alignPositions,
  vs as applyPlanToJSON,
  Un as backgroundOf,
  Yt as contractLimits,
  Dt as contractLists,
  Es as describeOperations,
  Ro as distributePositions,
  sn as groupPlanErrors,
  Ke as inkNote,
  xo as inkOutline,
  he as isInkNote,
  xs as isMediaUrl,
  Kn as isVideoProvider,
  ks as mediaEmbedUrl,
  $s as mediaLabel,
  Zn as mediaNoteSize,
  Ns as naturalOperationFallback,
  Ts as normalizePlan,
  rn as operationFieldsByKind,
  As as operationPlanRetryPrompt,
  Ie as operationRanges,
  hs as operationsDescription,
  Ue as parseMediaUrl,
  de as parseStart,
  mo as photoNoteSize,
  ds as planErrorHints,
  Os as planErrorsOf,
  on as readConnector,
  Ve as readInk,
  We as readInkValue,
  ho as readMedia,
  qe as readMediaValue,
  nn as readNote,
  yo as readPhoto,
  He as readPhotoValue,
  Ss as readSlate,
  vo as recognizeInk,
  Qe as rotatedBounds,
  ls as slateOperationPlanSchema,
  $o as storeInk,
  go as storePhoto,
  Is as summarizeSlate,
  So as tidyInkOptions,
  Yo as tidyPositions,
  _s as toSlateDocument,
  Bt as toStoredSlate,
  Bo as treePositions,
  Io as validatePlan
};
