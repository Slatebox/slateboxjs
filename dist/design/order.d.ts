/**
 * What is in front of what on a page. Notes that share a page keep the order they were stacked in, so a headline stays
 * under the leaves put over it although it holds them; the page itself is behind them all. The rule is in
 * core/frameLayer.ts, which every slate has; this is the rest: a note dragged off its page is seen over the others on its way, and
 * goes back to its place in the list if it stays.
 */
/** Draw a note over everything while it is on its way. The list, which is what is saved, stays as it is. */
export declare function raise(node: any): void;
/** Put a note's drawing back where the list has it: before the next one of the list that is drawn. */
export declare function putBack(node: any): void;
