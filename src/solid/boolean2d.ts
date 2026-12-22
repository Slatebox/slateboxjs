import { arrange, boundary, regionsOf, settled } from "./arrange";
import type { Region } from "./types";

type Kind = "union" | "difference" | "intersection";
const KEEPS: Record<Kind, (cover: number[]) => boolean> = {
  union: ([a, b]) => a > 0 || b > 0,
  difference: ([a, b]) => a > 0 && b === 0,
  intersection: ([a, b]) => a > 0 && b > 0,
};

/**
 * What `a` and `b` cover together, what is left of `a` without `b`, or what both cover, with exact lines and circular
 * arcs. Each list may hold regions that overlap. The answer holds regions that do not, collinear lines and arcs of one
 * circle joined; loops may touch at a point, never cross. It is empty when nothing is left. null: no exact answer (an
 * oval or a Bezier curve where outlines cross, or a case the code cannot settle, such as edges a millionth of a unit
 * apart), and the caller keeps the outlines as they are. It never guesses.
 */
export function boolean2d(kind: Kind, a: Region[], b: Region[]): Region[] | null {
  const laid = arrange([a, b]);
  return laid && settled(() => regionsOf(boundary(laid.edges, KEEPS[kind])));
}
