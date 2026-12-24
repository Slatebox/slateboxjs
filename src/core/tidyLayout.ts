/** Optimize Layout. In a module of its own, so the canvas entry fetches it when it is first asked for (tidyLayoutLazy.ts). */
import { tidyPositions, type LayoutBox } from "../operations/layout";

/**
 * Optimize Layout: move the slate's notes apart until none overlaps another,
 * with the shared tidy layout that arrange_nodes "tidy" uses, then save the
 * move with one onNodesMove. Locked notes and notes a host draws stay where
 * they are and the others go round them.
 *
 * @param slate - The Slate instance
 * @param gap - The space to leave between notes
 */
export function removeLayoutOverlaps(slate: any, gap: number = 20): void {
  const all: any[] = slate.nodes.allNodes;
  const free: any[] = slate.freeNodes?.() ?? all;
  // A locked note, or one its host holds still (events.nodeCapabilities canMove false), stays put.
  const movable = free.filter((node) => !node.options.isLocked && slate.capabilitiesOf?.(node)?.canMove !== false);
  if (movable.length < 1 || all.length < 2) return;
  const toBox = (node: any): LayoutBox => ({
    id: node.id ?? node.options.id,
    x: node.options.x || 0,
    y: node.options.y || 0,
    width: node.options.width || 100,
    height: node.options.height || 60,
  });
  const moving = new Set(movable);
  const positions = tidyPositions(movable.map(toBox), all.filter((node) => !moving.has(node)).map(toBox), { gap });
  const moves = positions.filter((position, index) => {
    const node = movable[index];
    return position.x !== (node.options.x || 0) || position.y !== (node.options.y || 0);
  });
  if (!moves.length) return;
  moves.forEach((move) => {
    const node = movable.find((candidate) => (candidate.id ?? candidate.options.id) === move.id);
    node.position(move.x, move.y);
  });
  slate.broadcast?.("onNodesMove", { nodes: moves });
}
