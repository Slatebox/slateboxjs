/**
 * Note key `design`: what a note is on its page: the page it is on, what the part is called, whether it is meant to be
 * filled, which part of its picture shows, how its words fit, and which of the look's tokens it wears. It takes a change
 * as `page` does (keys/page.ts), and is part of the design chunk with it.
 */
import type { NodeKey } from "./node";
import { schemaFor, type ValueSpec } from "./values";
import { cropErrors, cropFields, field, NOTE_REF, orNull, PART_NAME, SLOT, TEXT_FIT, WEARS } from "../../design/fields";
import type { DesignChange, DesignFields } from "../../design/types";

/** The option each plan field is stored under. */
export const DESIGN_STORED = { page: "pageId", part: "partName", slot: "slot", crop: "imageCrop", fit: "textFit", wears: "styleRefs" } as const satisfies Record<keyof DesignChange, keyof DesignFields>;
const FIELDS = Object.entries(DESIGN_STORED) as Array<[keyof DesignChange, keyof DesignFields]>;

const maybe = (spec: ValueSpec, description: string): ValueSpec => ({ ...orNull(spec), description });
const CROP: ValueSpec = { type: "custom", check: cropErrors, schema: schemaFor({ type: "fields", fields: cropFields }) };

export const DESIGN_KEY: NodeKey = {
  description:
    "The note's part in a design: {page (the id of the page it is on), part (its name, such as Headline), slot (words, picture or logo: meant to be filled), crop (the part of its picture that shows, in fractions of the picture: {x, y, w, h, rotate?, flipX?, flipY?}), fit (its words: grow, shrink, fill or fixed), wears (tokens of its look: {fill?, text?, border?, font?})}. A token gives the note its color or font too. A field left out stays as it is; null takes the note out of the design.",
  spec: () => ({
    type: "fields",
    nullable: true,
    fields: {
      "page?": maybe(NOTE_REF, "The id of a page note on this slate."),
      "part?": maybe(PART_NAME, "Plain words, such as Headline."),
      "slot?": maybe(SLOT, "A part that waits to be filled with this."),
      "crop?": maybe(CROP, "Written whole, inside the picture: x + w and y + h at most 1."),
      "fit?": maybe(TEXT_FIT, "grow: the note grows. shrink: the words get smaller to fit. fill: they fill the box. fixed: neither."),
      "wears?": maybe({ type: "fields", fields: WEARS }, "Written whole. The note takes the token's value, and follows the look until someone changes it by hand."),
    },
  }),
  store: (options, change: DesignChange | null) => {
    for (const [name, key] of FIELDS) {
      const value = change && change[name];
      if (value === undefined) continue;
      const kept = typeof value === "string" ? value.trim() : value && { ...value };
      if (kept === null || (typeof kept === "object" && !Object.keys(kept).length)) delete options[key];
      else options[key] = kept;
    }
    // A part taken out of its design has no laid-out words to keep.
    if (change === null) delete options.textSet;
  },
  read: (options) => {
    const set = FIELDS.map(([name, key]) => [name, field(options, key)] as const).filter(([, value]) => value !== undefined);
    return set.length ? Object.fromEntries(set.map(([name, value]) => [name, typeof value === "object" ? { ...value } : value])) : null;
  },
};

/** The options a `design` change writes. */
export const designOptions = (change: DesignChange | null): string[] => (change ? FIELDS.filter(([name]) => change[name] !== undefined).map(([, key]) => key) : [...FIELDS.map(([, key]) => key), "textSet"]);
