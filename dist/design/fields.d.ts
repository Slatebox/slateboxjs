import type { DesignFields, PageSize } from "./types";
import { type Fields, type ValueSpec } from "../operations/keys/values";
export declare const PAGE_UNITS: readonly ["px", "in", "mm"];
export declare const SLOTS: readonly ["words", "picture", "logo"];
export declare const TEXT_FITS: readonly ["grow", "shrink", "fill", "fixed"];
export declare const COLOR_TOKENS: readonly ["paper", "ink", "accent", "accent2", "soft"];
export declare const FONT_TOKENS: readonly ["headFont", "textFont"];
/** An object's own key, not one every object has ("constructor"). */
export declare const owns: (object: object, key: string) => boolean;
/** The same value, or null, which takes it off. */
export declare const orNull: (spec: ValueSpec) => ValueSpec;
/** A note's id, as connector keys take one. */
export declare const NOTE_REF: ValueSpec;
export declare const PAGE_NAME: ValueSpec;
export declare const PAGE_INDEX: ValueSpec;
export declare const PART_NAME: ValueSpec;
export declare const SLOT: ValueSpec;
export declare const TEXT_FIT: ValueSpec;
/** The size fields of `page`. `safe` names safe lines this version has; a saved one may be a later version's. */
export declare const SIZE: Fields;
export declare const PURPOSE: Fields;
/** A look, with the fonts this instance offers; without them, any font name (a stored look may come from another one). */
export declare const lookFields: (fonts?: readonly string[]) => Fields;
export declare const WEARS: Fields;
/** A crop, or what is wrong with it: also that the part shown lies in the picture. */
export declare function cropErrors(value: any, label: string, saved?: boolean): string[];
export declare const cropFields: Fields;
/** What is wrong with a whole page record beyond its fields: a size a note cannot have, or an edge that leaves no page. */
export declare function pageProblem(page: Omit<PageSize, "v">, label: string): string | null;
export declare const DESIGN_FIELDS: Array<keyof DesignFields>;
/**
 * Whether a field may hold this value. A field inside a record that this version does not know is no fault (a later
 * version wrote it, and it is kept); it is looked at in a copy, because the check takes such fields out.
 */
export declare function fieldTakes(key: string, value: unknown): boolean;
/** A note's field, or undefined when it has none or one that cannot be read. */
export declare function field<K extends keyof DesignFields>(options: Record<string, any>, key: K): DesignFields[K] | undefined;
/** The fields of a package that a note cannot hold (link.ts takeFields) go back to what was there. */
export declare function checkFields(options: Record<string, any>, sent: Record<string, any>, was: Record<string, any>): void;
/**
 * Pictures and words on a live slate (content.ts), a chunk fetched after this one. Named here, in a module a server's
 * build has too, so index.ts stays a list of names and the design part one file.
 */
export declare const loadContent: () => Promise<typeof import("./content")>;
