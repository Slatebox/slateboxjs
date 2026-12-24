/**
 * slateboxjs/operations as a server and a build tool get it: the contract (light.ts) with the words for each key
 * (words.ts) and the keys of a design (src/design). A bundler for the browser takes light.ts itself: a page fetches the
 * design part when it meets a page (loadDesign), and the words where it describes the keys (slateboxjs/operations/words).
 */
import { NODE_KEYS, NODE_INTENT_KEYS, CONNECTOR_KEYS, SLATE_KEYS } from "./light";
import { describeKeys } from "./words";
import {
  PAGE_KEY, DESIGN_KEY, settle, sizeOf, lookOf, designPackages, designDiff, WORN_IN, checkFields, DESIGN_FIELDS,
  field, fieldTakes, PAGE_UNITS, SLOTS, TEXT_FITS, COLOR_TOKENS, FONT_TOKENS, SAFE_LINES,
  pageBox, keepIn, toUnits, fromUnits, wordsKey, freshTextSet, wear, restyle, checkPage, pages,
} from "../design";
import { installDesign } from "../design/link";

describeKeys({ NODE_KEYS, NODE_INTENT_KEYS, CONNECTOR_KEYS, SLATE_KEYS });
// By name, not as a namespace, so dist/design.mjs gives these names to slateboxjs/design too. A name left out is a type error (but for the two link.ts Design names).
installDesign({
  PAGE_KEY, DESIGN_KEY, settle, sizeOf, lookOf, designPackages, designDiff, WORN_IN, checkFields, DESIGN_FIELDS,
  field, fieldTakes, PAGE_UNITS, SLOTS, TEXT_FITS, COLOR_TOKENS, FONT_TOKENS, SAFE_LINES,
  pageBox, keepIn, toUnits, fromUnits, wordsKey, freshTextSet, wear, restyle, checkPage, pages,
});

export * from "./light";
