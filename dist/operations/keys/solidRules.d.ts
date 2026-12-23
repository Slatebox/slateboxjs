/**
 * What a slate stores for 3D, and which values it takes. In a module of its own, with no imports,
 * so the canvas's Invoker reads it without the note key table (as keys/controls.ts). Every length is in slate units.
 *
 * A field that is absent is automatic. The note's fields are flat options, because undo and other people's changes merge
 * one option at a time. solidDepth is apart from solidThickness so that a solid turned into a hole starts as a through hole.
 */
/** A number's least and most, the words a field takes, or what its text looks like. */
type Rule = readonly [least: number, most: number] | readonly string[] | RegExp;
/** The note options. Plan key `solid` names them without their "solid": solidKind is kind. */
export declare const SOLID_OPTIONS: Record<string, Rule>;
/** The fields of the slate option space3d (beside its v: 1), and of plan key `space3d`. */
export declare const SPACE3D: Record<string, Rule>;
/** Whether a field may hold this value. */
export declare const fits: (rule: any, value: any) => boolean;
/**
 * `changes` to space3d written into the slate's options: null takes a field off, null in place of the changes takes them
 * all, and a value a field cannot hold changes nothing (a package can come from anyone in the room).
 */
export declare function mergeSpace3d(options: Record<string, any>, changes: any): void;
export {};
