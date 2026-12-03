/**
 * typePackage.ts (owner: engine builder Y): the onNodeTypeChanged package, apart from Typography.ts so the canvas
 * entry fetches it with the rest of the infographic note code (noteExtras.ts), not in its first load.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { FONT_STYLES, FONT_WEIGHTS, NUMERIC_STYLES, TEXT_TRANSFORMS, TYPE_LIMITS } from "../operations/infographic";
import { inRange } from "./Typography";

const TYPE_OPTION_CHECKS: Record<string, (value: unknown) => boolean> = {
  fontWeight: (value) => typeof value === "number" && (FONT_WEIGHTS as readonly number[]).includes(value),
  fontStyle: (value) => (FONT_STYLES as readonly unknown[]).includes(value),
  letterSpacing: (value) => inRange(value, TYPE_LIMITS.letterSpacingMin, TYPE_LIMITS.letterSpacingMax),
  lineHeight: (value) => inRange(value, TYPE_LIMITS.lineHeightMin, TYPE_LIMITS.lineHeightMax),
  textTransform: (value) => (TEXT_TRANSFORMS as readonly unknown[]).includes(value),
  numeric: (value) => (NUMERIC_STYLES as readonly unknown[]).includes(value),
};

/**
 * onNodeTypeChanged {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}:
 * store each value the package carries (null takes it off; a value of the wrong kind is skipped),
 * then redraw and refit the text.
 */
export function applyTypePackage(slate: Slate, pkg: SlatePackage): void {
  const data = (pkg?.data || {}) as Record<string, any>;
  const node: any = (slate as any)?.nodes?.one?.(data.id);
  if (!node) return;
  for (const [key, valid] of Object.entries(TYPE_OPTION_CHECKS)) {
    if (!(key in data)) continue;
    const value = data[key];
    if (value === null || value === undefined) delete node.options[key];
    else if (valid(value)) node.options[key] = value;
  }
  node.applyTextStyle?.();
}
