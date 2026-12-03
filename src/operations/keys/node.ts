/**
 * Note keys: what an operation may set on a note, how each value is checked,
 * and where it is stored in the saved JSON so the engine's loader reads it
 * back (Serialization.deserialize -> compat.v1NodeToV2 -> Node).
 */
import { canonical, type Lists, type ValueSpec } from "./values";
import { prepareShape, storeCustomShape } from "../../shapes";
import { PAINT_KEYS } from "./paint";
import { TYPE_KEYS } from "./type";
import { ARTWORK_KEYS } from "./artwork";

export interface NodeKey {
  spec: (lists: Lists) => ValueSpec;
  description: string;
  /** Write the (already valid) value into stored note options. */
  store: (options: Record<string, any>, value: any, lists: Lists) => void;
  /** Read the value back from stored note options. */
  read: (options: Record<string, any>) => any;
}

const plain = (key: string) => ({
  store: (options: Record<string, any>, value: any) => {
    options[key] = value;
  },
  read: (options: Record<string, any>) => options[key],
});

export const BORDER_STYLES = ["solid", "dashed", "dotted", "combo"] as const;
/**
 * The note effects the canvas offers: the engine's filters (core/Filters.ts,
 * kept equal by a test). Listed here so this module loads without the DOM.
 */
export const EFFECTS: readonly string[] = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]);
export const ORDERS = ["front", "back"] as const;
export const TEXT_X_ALIGN = ["left", "middle", "right"] as const;
export const TEXT_Y_ALIGN = ["top", "middle", "bottom"] as const;
/** The most paragraphs a note's textLines styles. */
export const TEXT_LINES_MAX = 50;

/**
 * The style-bar controls a note can leave off, each stored as the flag the bar
 * reads (note-style barControls): false hides it, true (or no flag) shows it.
 * Templates use them, e.g. the theme generator's instruction notes.
 */
export const NOTE_CONTROLS = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab",
} as const);
export const NOTE_CONTROL_NAMES = Object.keys(NOTE_CONTROLS) as Array<keyof typeof NOTE_CONTROLS>;

export const NODE_KEYS: Record<string, NodeKey> = {
  text: { spec: () => ({ type: "string", maxLength: 10000 }), description: "The note's text.", ...plain("text") },
  shape: {
    spec: (lists) => ({ type: "shape", values: lists.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (options, value, lists) => {
      // A new shape makes an ink stroke a plain note: its points no longer describe it.
      delete options.ink;
      if (value && typeof value === "object") {
        const prepared = prepareShape(value);
        if (prepared.ok) storeCustomShape(options, prepared.shape);
        return;
      }
      const name = canonical(lists.shapes, value)!;
      options.shape = name;
      options.vectorPath = name;
      options.shapeHint = name;
      delete options.fillRule;
      delete options.textBox;
      delete options.shapeRef;
    },
    // A custom outline reads as its name, never its (long) path.
    // A named shape (or a shapeHint like "rect") reads as itself, even when
    // the note also stores its drawn path.
    read: (options) => {
      const raw = String(options.shape || options.shapeHint || options.vectorPath || "rectangle");
      if (raw === "custom" || /^[Mm]/.test(raw.trim())) {
        const name = options.shapeRef?.name;
        return typeof name === "string" && name ? `custom:${name}` : "custom";
      }
      return raw;
    },
  },
  x: {
    spec: () => ({ type: "number", min: -1000000, max: 1000000 }),
    description: "Left edge on the canvas.",
    store: (options, value) => {
      options.xPos = value;
      delete options.x;
    },
    read: (options) => Number(options.xPos ?? options.x ?? 0),
  },
  y: {
    spec: () => ({ type: "number", min: -1000000, max: 1000000 }),
    description: "Top edge on the canvas.",
    store: (options, value) => {
      options.yPos = value;
      delete options.y;
    },
    read: (options) => Number(options.yPos ?? options.y ?? 0),
  },
  width: { spec: () => ({ type: "number", min: 20, max: 5000 }), description: "Width in canvas units.", ...plain("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5000 }), description: "Height in canvas units.", ...plain("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (options, value) => {
      options.rotate = { ...(options.rotate || {}), rotationAngle: value };
      delete options.rotationAngle;
    },
    read: (options) => Number(options.rotate?.rotationAngle ?? 0),
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...plain("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (options, value) => {
      // The loader prefers fontColor when both are stored; keep them equal.
      options.foregroundColor = value;
      options.fontColor = value;
    },
    read: (options) => options.fontColor ?? options.foregroundColor,
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...plain("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...plain("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...plain("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: BORDER_STYLES }),
    description: "Border line style.",
    ...plain("borderStyle"),
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...plain("opacity") },
  fontFamily: {
    spec: (lists) => ({ type: "enum", values: lists.fonts, caseless: true }),
    description: "A font this instance offers.",
    store: (options, value, lists) => {
      options.fontFamily = canonical(lists.fonts, value);
    },
    read: (options) => options.fontFamily,
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...plain("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: TEXT_X_ALIGN }), description: "Horizontal text alignment.", ...plain("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: TEXT_Y_ALIGN }), description: "Vertical text alignment.", ...plain("textYAlign") },
  textOffset: {
    spec: () => ({ type: "point" }),
    description: "Moves the words from where their alignment puts them, in canvas units: {x: 0, y: 24} lowers them 24 (room for an icon above centred words). {x: 0, y: 0} for none.",
    store: (options, value) => {
      if (!value.x && !value.y) delete options.textOffset;
      else options.textOffset = { x: value.x, y: value.y };
    },
    read: (options) => ({ x: Number(options.textOffset?.x) || 0, y: Number(options.textOffset?.y) || 0 }),
  },
  textLines: {
    spec: () => ({ type: "lineStyles", max: TEXT_LINES_MAX }),
    description:
      "A style per paragraph of the words (the text split at line breaks), in order: null keeps the note's own, or {fontSize, color, weight} (a title above smaller lines in one note). An empty list styles every paragraph alike.",
    store: (options, value: any[]) => {
      if (!value.length) delete options.textLines;
      else options.textLines = value.map((item) => (item ? { ...item } : null));
    },
    read: (options) => (Array.isArray(options.textLines) ? options.textLines : []),
  },
  animation: {
    spec: (lists) => ({ type: "enum", values: lists.animations, nullable: true }),
    description: "An entrance or looping animation, or null for none.",
    store: (options, value) => {
      options.animations = { ...(options.animations || {}), vect: value ?? null };
    },
    read: (options) => options.animations?.vect ?? null,
  },
  textOpacity: {
    spec: () => ({ type: "number", min: 0, max: 1 }),
    description: "Text opacity from 0 to 1.",
    store: (options, value) => {
      options.textOpacity = value;
    },
    // A note with none stored draws its text fully opaque (Node's default).
    read: (options) => options.textOpacity ?? 1,
  },
  link: {
    spec: () => ({ type: "url", nullable: true }),
    description: "A web address the note opens (http or https), or null to remove it.",
    store: (options, value) => {
      // The shape the link dialog stores (Links.set): {show, type: "url", data}.
      if (value === null) delete options.link;
      else options.link = { show: true, type: "url", data: `${value}`.trim() };
    },
    read: (options) => (options.link?.show && options.link.type === "url" ? options.link.data : null),
  },
  effect: {
    spec: (lists) => ({ type: "enum", values: lists.effects, nullable: true }),
    description: "A note effect such as dropShadow or postItNote, or null for none.",
    store: (options, value) => {
      options.filters = { ...(options.filters || {}), vect: value ?? null };
    },
    read: (options) => options.filters?.vect ?? null,
  },
  groupId: {
    spec: () => ({ type: "id", nullable: true }),
    description: "Notes sharing a groupId select and move as one group; null takes the note out of its group.",
    store: (options, value) => {
      if (value === null) delete options.groupId;
      else options.groupId = value;
    },
    read: (options) => options.groupId ?? null,
  },
  templateCategory: {
    spec: () => ({ type: "string", minLength: 1, maxLength: 200, nullable: true }),
    description:
      "Only when asked to make a note a template's category heading: names the bucket the template's AI conversation files notes under, and presentations skip the note. Not for grouping or labelling notes by theme (use groupId or text). null makes it an ordinary note.",
    store: (options, value) => {
      if (value === null) {
        options.isCategory = false;
        delete options.categoryName;
      } else {
        options.isCategory = true;
        options.categoryName = `${value}`.trim();
      }
    },
    // Read the way the template conversation reads it: a category has a name.
    read: (options) => (options.isCategory === true && options.categoryName ? options.categoryName : null),
  },
  hiddenControls: {
    spec: () => ({ type: "list", values: NOTE_CONTROL_NAMES }),
    description:
      "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (options, value: string[]) => {
      for (const [name, flag] of Object.entries(NOTE_CONTROLS)) options[flag] = !value.includes(name);
    },
    read: (options) => NOTE_CONTROL_NAMES.filter((name) => options[NOTE_CONTROLS[name]] === false),
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (options, value) => {
      options.isLocked = value;
    },
    read: (options) => options.isLocked === true,
  },
  // Infographic keys (docs/infographics-engine-contract.md): paint is builder X's, type and
  // artwork builder Y's. Each lives in its own file so the two never edit this table.
  ...PAINT_KEYS,
  ...TYPE_KEYS,
  ...ARTWORK_KEYS,
};

/**
 * A change that is not stored on the note: order moves the note to the front
 * (the end of the slate's note list, drawn last) or the back (the start). The
 * engine saves and loads notes in that order, so the list is the z-order.
 */
export const NODE_INTENT_KEYS: Record<string, { spec: ValueSpec; description: string }> = {
  order: {
    spec: { type: "enum", values: ORDERS },
    description: "Bring the note to the front or send it to the back.",
  },
};

/** Every key update_nodes accepts in changes. */
export const NODE_CHANGE_KEYS = [...Object.keys(NODE_KEYS), ...Object.keys(NODE_INTENT_KEYS)];

/** Keys set on add_nodes at the top level of the operation, not in style. */
export const ADD_LEVEL_KEYS = new Set(["text", "shape", "x", "y", "width", "height"]);
export const NODE_STYLE_KEYS = Object.keys(NODE_KEYS).filter((key) => !ADD_LEVEL_KEYS.has(key));
