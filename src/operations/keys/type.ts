/**
 * Typography keys (owner: engine builder Y; E3).
 * See docs/infographics-engine-contract.md for the keys, their values and their live package.
 *
 * NODE_KEYS (keys/node.ts) spreads TYPE_KEYS; SlateOperations.nodePackages calls typePackages.
 * The stored text never changes: textTransform changes only how the text is drawn.
 */
import type { NodeKey } from "./node";
import { FONT_STYLES, FONT_WEIGHTS, NUMERIC_STYLES, TEXT_TRANSFORMS, TYPE_LIMITS } from "../infographic";
import { readFontWeight } from "../fontWeight";
export { readFontWeight };

const plain = (key: string) => ({
  store: (options: Record<string, any>, value: any) => {
    options[key] = value;
  },
});

const between = (value: unknown, min: number, max: number) => typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;

/** fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric. */
export const TYPE_KEYS: Record<string, NodeKey> = {
  fontWeight: {
    spec: () => ({
      type: "custom",
      check: (value, label) =>
        typeof value === "number" && (FONT_WEIGHTS as readonly number[]).includes(value)
          ? null
          : `${label} must be a font weight from 100 to 900 in steps of 100 (400 is regular, 700 bold).`,
      schema: { type: "integer", enum: [...FONT_WEIGHTS] },
    }),
    ...plain("fontWeight"),
    read: (options) => readFontWeight(options.fontWeight),
  },
  fontStyle: {
    spec: () => ({ type: "enum", values: FONT_STYLES }),
    ...plain("fontStyle"),
    read: (options) => (options.fontStyle === "italic" ? "italic" : "normal"),
  },
  letterSpacing: {
    spec: () => ({ type: "number", min: TYPE_LIMITS.letterSpacingMin, max: TYPE_LIMITS.letterSpacingMax }),
    ...plain("letterSpacing"),
    read: (options) => (between(options.letterSpacing, TYPE_LIMITS.letterSpacingMin, TYPE_LIMITS.letterSpacingMax) ? options.letterSpacing : 0),
  },
  lineHeight: {
    spec: () => ({ type: "number", min: TYPE_LIMITS.lineHeightMin, max: TYPE_LIMITS.lineHeightMax }),
    ...plain("lineHeight"),
    read: (options) => (between(options.lineHeight, TYPE_LIMITS.lineHeightMin, TYPE_LIMITS.lineHeightMax) ? options.lineHeight : 1.3),
  },
  textTransform: {
    spec: () => ({ type: "enum", values: TEXT_TRANSFORMS }),
    ...plain("textTransform"),
    read: (options) => ((TEXT_TRANSFORMS as readonly string[]).includes(options.textTransform) ? options.textTransform : "none"),
  },
  numeric: {
    spec: () => ({ type: "enum", values: NUMERIC_STYLES }),
    ...plain("numeric"),
    read: (options) => (options.numeric === "tabular" ? "tabular" : "proportional"),
  },
};

const TYPE_KEY_NAMES = Object.keys(TYPE_KEYS);

/**
 * The live packages for a typography change: one onNodeTypeChanged
 * {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric} with the values
 * as stored (null when unset), only when a type key changed.
 */
export function typePackages(id: string, changes: Record<string, any>, options: Record<string, any>): any[] {
  if (!TYPE_KEY_NAMES.some((key) => changes[key] !== undefined)) return [];
  const data: Record<string, any> = { id };
  for (const key of TYPE_KEY_NAMES) data[key] = options[key] ?? null;
  return [{ type: "onNodeTypeChanged", data }];
}
