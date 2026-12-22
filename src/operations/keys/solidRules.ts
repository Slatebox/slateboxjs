/**
 * What a slate stores for 3D, and which values it takes. In a module of its own, with no imports,
 * so the canvas's Invoker reads it without the note key table (as keys/controls.ts). Every length is in slate units.
 *
 * A field that is absent is automatic. The note's fields are flat options, because undo and other people's changes merge
 * one option at a time. solidDepth is apart from solidThickness so that a solid turned into a hole starts as a through hole.
 */
/** A number's least and most, the words a field takes, or lists of words of which it takes at most one each, in one string. */
type Rule = readonly [least: number, most: number] | readonly string[] | ReadonlyArray<readonly string[]>;

const LENGTH: Rule = [0.01, 5000];
/** The note options. Plan key `solid` names them without their "solid": solidKind is kind. */
export const SOLID_OPTIONS: Record<string, Rule> = {
  solidKind: ["add", "cut", "flat"],
  solidThickness: LENGTH,
  solidDepth: LENGTH,
  solidBase: [-5000, 5000],
  // How the note stands up while it is presented: its body, what it is made of, and whether it gets up. For showing only:
  // no part file, no check and no measure reads it (SHAPES.md 6.4). One string, so that a choice arrives whole.
  solidForm: [["slab", "dome", "ball", "gem", "drum", "puff", "paper", "panel", "relief"], ["matte", "glossy", "glass", "metal", "glow"], ["stands", "lies"]],
};
/** The fields of the slate option space3d (beside its v: 1), and of plan key `space3d`. */
export const SPACE3D: Record<string, Rule> = {
  mmPerUnit: [0.0001, 100000],
  unit: ["mm", "cm", "m", "in", "ft"],
  thickness: LENGTH,
};

/** The words of `value` in the order of their lists; null when one is unknown, or two are from one list. */
export const inOrder = (lists: readonly any[], value: any): string | null => {
  const words = typeof value === "string" ? value.split(" ") : [];
  const known = lists.map((list) => words.find((word) => list.includes(word))).filter(Boolean);
  return known.length && known.length === words.length ? known.join(" ") : null;
};
/** Whether a field may hold this value. */
export const fits = (rule: readonly any[], value: any): boolean =>
  Array.isArray(rule[0]) ? inOrder(rule, value) !== null : rule.includes(value) || (typeof value === "number" && value >= rule[0] && value <= rule[1]);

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
