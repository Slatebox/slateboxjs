/**
 * The looks of a stage: light and floor, never another style. In all of them a lit note's top keeps exactly the color it
 * has in 2D. The light's shadow takes its share away, the room's dark multiplies what is not the subject, and a pool of
 * light lies on the floor round it. As linear light. Pure.
 */
import type { V3 } from "../camera";

export interface StageLook {
  /** The part of the light that comes from one side, so what its shadow takes away; and how dark a thing is at its foot. */
  share: number;
  contact: number;
  /** What is left of a note out of the light, and how much more of its words, so that they can still be read. */
  dim: V3;
  words: number;
  /** The floor out of the pool of light, and in it, times its own color. */
  floor: V3;
  pool: V3;
  /** A wall turned from the light and one turned to it; at its foot; the floor of a pocket. */
  wall: [number, number];
  foot: number;
  pocket: number;
  /** The light from behind on an edge, and how much of it; the shine on an edge that faces the light. */
  rim: V3;
  back: number;
  shine: number;
  /** Edges drawn as lines in this color: 0 none, 1 whole. */
  line: V3;
  drawn: number;
  /** The light that runs along a link; 1 where it is added to a dark floor, 0 where it is laid over a light one. */
  fire: V3;
  added: number;
  glow: number;
}

const FIRE: V3 = [1, 0.144, 0.0070], AMBER: V3 = [1, 0.33, 0.0103], NONE: V3 = [1, 1, 1];
const DAY: StageLook = { share: 0.5, contact: 0.5, dim: NONE, words: 0, floor: NONE, pool: NONE, wall: [0.4, 0.8], foot: 0.84, pocket: 0.84, rim: [0.28, 0.46, 1], back: 0, shine: 0.6, line: NONE, drawn: 0, fire: FIRE, added: 0, glow: 0.5 };
const DUSK: StageLook = { ...DAY, share: 0.66, contact: 0.72, dim: [0.45, 0.44, 0.52], words: 0.3, floor: [0.27, 0.28, 0.37], pool: [0.95, 0.955, 0.99], wall: [0.42, 0.78], foot: 0.78, pocket: 0.74, back: 0.45, glow: 0.7 };
const NIGHT: StageLook = { ...DUSK, dim: [0.25, 0.245, 0.35], words: 0.32, floor: [0.0075, 0.0095, 0.028], pool: [0.72, 0.73, 0.84], wall: [0.4, 0.76], rim: [0.34, 0.48, 1], back: 0.8, added: 0.35, glow: 1.1 };
const PAPER: StageLook = { ...DAY, dim: [0.6, 0.58, 0.56], words: 0.25, floor: [0.86, 0.855, 0.84], pool: [1.03, 1.025, 1.01], wall: [0.46, 0.82] };
const DRAFTING: StageLook = { ...DAY, contact: 0.3, dim: [0.55, 0.58, 0.7], words: 0.3, floor: [0.72, 0.75, 0.84], pool: [1.12, 1.1, 1.06], line: [0.72, 0.84, 1], drawn: 0.9, added: 1, glow: 0.7 };

/** By name, for a slate with a light and with a dark background. */
export const LOOKS: Record<string, { light: StageLook; dark: StageLook }> = {
  day: { light: DAY, dark: { ...DAY, wall: [0.3, 0.7], added: 1 } },
  dusk: { light: DUSK, dark: { ...DUSK, dim: [0.38, 0.38, 0.46], floor: [0.6, 0.6, 0.72], pool: [4, 3.7, 2.8], added: 1 } },
  night: { light: NIGHT, dark: { ...NIGHT, share: 0.6, dim: [0.2, 0.2, 0.29], floor: [0.35, 0.35, 0.5], pool: [9, 8, 5.4], added: 1 } },
  paper: { light: PAPER, dark: { ...PAPER, pool: [1.6, 1.5, 1.3], added: 1 } },
  drafting: { light: { ...DRAFTING, line: [0.1, 0.16, 0.34], added: 0 }, dark: DRAFTING },
};
/** One note held up: a harder, warmer light on it. */
const HELD: Partial<StageLook> = { share: 0.74, dim: [0.12, 0.12, 0.17], floor: [0.0085, 0.0085, 0.015], pool: [0.93, 0.87, 0.78], rim: [1, 0.69, 0.43], fire: AMBER };

/** The one a shot asks for; a name nobody knows is `day`. With none asked for: `day` when nothing is singled out, then by the slate's own color. */
export function lookFor(name: string | undefined, dark: boolean, { singled, held }: { singled: boolean; held: boolean }): StageLook {
  const known = name ?? (held ? "night" : !singled ? "day" : dark ? "night" : "dusk"), look = (Object.prototype.hasOwnProperty.call(LOOKS, known) ? LOOKS[known] : LOOKS.day)[dark ? "dark" : "light"];
  return held && known === "night" ? { ...look, ...HELD, ...(dark && { floor: look.floor, pool: [7, 6.2, 5] as V3 }) } : look;
}

const ORDER = ["share", "contact", "dim", "words", "floor", "pool", "wall", "foot", "pocket", "rim", "back", "shine", "line", "drawn", "fire", "added", "glow"] as const;
/** A look as a list of numbers, so that one can turn into another, and where each of them is in it. */
export const numbersOf = (look: StageLook): number[] => ORDER.flatMap((name) => look[name]);
export const LOOK_AT = {} as Record<(typeof ORDER)[number], number>;
export const LOOK_SIZE = ORDER.reduce((at, name) => { LOOK_AT[name] = at; return at + [DAY[name]].flat().length; }, 0);
