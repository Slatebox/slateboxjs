/**
 * Layout.ts - Layout algorithms for node positioning
 *
 * Provides overlap removal and auto-layout capabilities.
 */

export interface LayoutMove {
  id: string;
  x: number;
  y: number;
}

export { removeLayoutOverlaps } from "./tidyLayout";

/**
 * Apply a set of pre-computed layout moves to nodes.
 *
 * @param slate - The Slate instance
 * @param moves - Array of { id, x, y } moves
 * @param callback - Called when animation completes
 * @param noAnimation - If true, move instantly
 */
export function applyLayout(
  slate: any,
  moves: LayoutMove[],
  callback?: () => void,
  noAnimation: boolean = false
): void {
  const duration = noAnimation ? 0 : 500;
  let completed = 0;

  for (const move of moves) {
    const node = slate.nodes.one(move.id);
    if (node && !slate.governanceOf?.(node)) {
      node.position(move.x, move.y, () => {
        completed++;
        if (completed >= moves.length && callback) {
          callback();
        }
      }, undefined, duration);
    } else {
      completed++;
    }
  }

  if (moves.length === 0 && callback) {
    callback();
  }
}

/**
 * Package the current layout positions for all nodes.
 * Can be transmitted via collab and applied elsewhere.
 */
export function packageLayout(slate: any): LayoutMove[] {
  return (slate.freeNodes?.() ?? slate.nodes.allNodes).map((node: any) => ({
    id: node.id,
    x: node.options.x || 0,
    y: node.options.y || 0,
  }));
}
