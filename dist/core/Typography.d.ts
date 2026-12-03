/**
 * Typography.ts (owner: engine builder Y): weight, style, letter spacing, line height, text
 * transform and tabular figures on a note's text. See docs/infographics-engine-contract.md.
 *
 * Stub from the contract commit: Invoker.onNodeTypeChanged calls applyTypePackage.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
export declare function applyTypePackage(_slate: Slate, _pkg: SlatePackage): void;
