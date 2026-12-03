/**
 * typePackage.ts (owner: engine builder Y): the onNodeTypeChanged package, apart from Typography.ts so the canvas
 * entry fetches it with the rest of the infographic note code (noteExtras.ts), not in its first load.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
/**
 * onNodeTypeChanged {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}:
 * store each value the package carries (null takes it off; a value of the wrong kind is skipped),
 * then redraw and refit the text.
 */
export declare function applyTypePackage(slate: Slate, pkg: SlatePackage): void;
