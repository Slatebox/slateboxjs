/**
 * 3D as plans carry it: note key `solid` and slate key `space3d` (the 3D plan's phase 0). Both take a change: a field left
 * out stays as it is, null puts it back to automatic, and null in place of the whole puts every field back. A read gives
 * the fields that are set, or null, so it can be sent back as it is. What is stored, and the limits: solidRules.ts.
 */
import type { SolidFields } from "../../solid/types";
import type { NodeKey } from "./node";
import type { SlateKey } from "./slate";
import { fits, inOrder, mergeSpace3d, SOLID_OPTIONS, SPACE3D } from "./solidRules";
import type { ValueSpec } from "./values";

type Rules = typeof SPACE3D;
/** A field of words from several lists: at most one of each. */
const words = (lists: ReadonlyArray<readonly string[]>): ValueSpec => ({
  type: "custom",
  check: (value, label) => (value === null || inOrder(lists, value) ? null : `${label} must be at most one word of each: ${lists.map((list) => list.join(", ")).join("; ")}; or null.`),
  schema: { type: ["string", "null"], description: `Shown when presenting only; at most one word of each: ${lists.map((list) => list.join(" ")).join("; ")}. As in "ball glass".` },
});
/** solidKind is `kind` in a plan. */
const planKey = (option: string) => option.slice(5).toLowerCase();

const spec = (rules: Rules, name = (key: string) => key): ValueSpec => ({
  type: "fields",
  nullable: true,
  fields: Object.fromEntries(
    Object.entries(rules).map(([key, rule]) => [
      name(key) + "?",
      Array.isArray(rule[0]) ? words(rule as string[][]) : typeof rule[0] === "string" ? { type: "enum", nullable: true, values: rule as string[] } : { type: "number", nullable: true, min: rule[0] as number, max: rule[1] as number },
    ]),
  ),
});

/** The fields `from` holds, each under its plan name; null when there is none. */
const readFields = (rules: Rules, from: any, name = (key: string) => key): Record<string, any> | null => {
  const set = Object.keys(rules).filter((key) => from && fits(rules[key], from[key]));
  return set.length ? Object.fromEntries(set.map((key) => [name(key), from[key]])) : null;
};
/** What a slate stores for 3D, as slate key `space3d` takes it back. */
export const readSpace3d = (options: Record<string, any>) => readFields(SPACE3D, options.space3d);

/** The options a `solid` change names, each with its new value: null takes it off. */
const solidOptions = (value: SolidFields | null): Record<string, any> =>
  Object.fromEntries(Object.entries(SOLID_OPTIONS).map(([option, rule]) => { const each = value && (value as any)[planKey(option)]; return [option, each && Array.isArray(rule[0]) ? inOrder(rule, each) : each]; }).filter(([, each]) => each !== undefined));

export const SOLID_KEY: NodeKey = {
  spec: () => spec(SOLID_OPTIONS, planKey),
  description:
    "The note in 3D: {kind: add (solid), cut (a hole in the note under it) or flat, thickness, depth (a hole's; none goes through), base (height of its underside), form (its body in a talk)}, lengths in canvas units. null is automatic.",
  store: (options, value) => {
    for (const [option, each] of Object.entries(solidOptions(value))) {
      if (each === null) delete options[option];
      else options[option] = each;
    }
  },
  read: (options) => readFields(SOLID_OPTIONS, options, planKey),
};

export const SPACE3D_KEY: SlateKey = {
  spec: spec(SPACE3D),
  description:
    "The slate's real size and 3D: {mmPerUnit (mm one canvas unit is), unit (sizes are shown in), thickness (canvas units, for notes with none)}. null is none.",
  store: (slate, value) => mergeSpace3d(slate.options, value),
};

/** The live package of a `solid` change: only the options it names. */
export const solidPackages = (id: string, changes: Record<string, any>): any[] =>
  changes.solid === undefined ? [] : [{ type: "onNodeOptionsChanged", data: { id, options: solidOptions(changes.solid) } }];

/**
 * The `solid` change that takes a note from one read of the key to another ({kind?, …} or null, as readNote gives them),
 * with null for a field that went away; null when nothing differs. Swap the two for the change that undoes it.
 */
export function solidDiff(before: SolidFields | null | undefined, after: SolidFields | null | undefined): SolidFields | null {
  const at = (value: any, key: string) => value?.[key] ?? null;
  const keys = Object.keys(SOLID_OPTIONS).map(planKey).filter((key) => at(before, key) !== at(after, key));
  return keys.length ? Object.fromEntries(keys.map((key) => [key, at(after, key)])) : null;
}
