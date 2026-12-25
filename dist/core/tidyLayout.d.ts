/**
 * Optimize Layout: move the slate's notes apart until none overlaps another,
 * with the shared tidy layout that arrange_nodes "tidy" uses, then save the
 * move with one onNodesMove. Locked notes and notes a host draws stay where
 * they are and the others go round them.
 *
 * @param slate - The Slate instance
 * @param gap - The space to leave between notes
 */
export declare function removeLayoutOverlaps(slate: any, gap?: number): void;
