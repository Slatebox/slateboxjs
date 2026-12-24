/**
 * What a slate stores for 3D, and which values it takes. In a module of its own, with no imports,
 * so the canvas's Invoker reads it without the note key table (as keys/controls.ts). Every length is in slate units.
 *
 * A field that is absent is automatic. The note's fields are flat options, because undo and other people's changes merge
 * one option at a time. solidDepth is apart from solidThickness so that a solid turned into a hole starts as a through hole.
 */
/** A number's least and most, the words a field takes, or what its text looks like. */
type Rule = readonly [least: number, most: number] | readonly string[] | RegExp;

const LENGTH: Rule = [0.01, 5000];
/** The note options. Plan key `solid` names them without their "solid": solidKind is kind. */
export const SOLID_OPTIONS: Record<string, Rule> = {
  solidKind: ["add", "cut", "flat"],
  solidThickness: LENGTH,
  solidDepth: LENGTH,
  solidBase: [-5000, 5000],
  // The note's body, what it is made of, and whether it gets up in a talk. A cylinder, a box and the flat outline are so in
  // files, checks and measures too; the rest is for showing only. One string, so that a choice arrives whole. A plan takes only the words
  // of keys/solid.ts; from the room any short words are kept, so a page that knows more of them loses none to one that does not.
  solidForm: /^[a-z ]{3,40}$/,
};
/** The fields of the slate option space3d (beside its v: 1), and of plan key `space3d`. */
export const SPACE3D: Record<string, Rule> = {
  mmPerUnit: [0.0001, 100000],
  unit: ["mm", "cm", "m", "in", "ft"],
  thickness: LENGTH,
};

/** Whether a field may hold this value. */
export const fits = (rule: any, value: any): boolean =>
  (typeof value === "string" && rule.test?.(value)) || rule.includes?.(value) || (typeof value === "number" && value >= rule[0] && value <= rule[1]);

/**
 * `changes` to space3d written into the slate's options: null takes a field off, null in place of the changes takes them
 * all, and a value a field cannot hold changes nothing (a package can come from anyone in the room).
 */
export function mergeSpace3d(options: Record<string, any>, changes: any): void {
  if (changes === undefined) return;
  const was = changes && options.space3d;
  const next: Record<string, any> = {};
  for (const key in SPACE3D) {
    const sent = changes?.[key];
    const value = sent === null || fits(SPACE3D[key], sent) ? sent : was?.[key];
    if (value != null) next[key] = value;
  }
  delete options.space3d;
  if (Object.keys(next).length) options.space3d = { v: 1, ...next };
}
