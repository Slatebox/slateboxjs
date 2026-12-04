import { type NodeEffectKind, type NodeEffectOptions } from "./effects";
/** Each path effect's color when none is given. */
export declare const PATH_EFFECT_COLORS: Readonly<Record<string, string>>;
/** What playPathEffect needs of a slate: its notes by id (with their place on the canvas). */
export interface PathEffectSlate {
    nodes?: {
        one?: (id: string) => any;
        allNodes?: any[];
    } | null;
}
/**
 * Play an effect across several notes: flow along a connector (`id` is its connection id, or a note's with `to`),
 * travel along `[id, ...path]` or a sweep over them. Answers whether anything was drawn. With less motion asked for,
 * the end note shows one still glow instead. Never saved; every element carries EFFECT_ATTR and goes on its own.
 */
export declare function playPathEffect(slate: PathEffectSlate | null | undefined, id: string, kind: NodeEffectKind, opts?: NodeEffectOptions): boolean;
