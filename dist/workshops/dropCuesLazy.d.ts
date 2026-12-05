import type { CardCuesHost } from './dropCues';
type DropCuesModule = typeof import('./dropCues');
/** Fetch the drop cues now (once per page), so the first pick draws without waiting. */
export declare function preloadDropCues(): Promise<DropCuesModule>;
/** A board's drop cues behind the lazy chunk: now() once it has arrived (null before), whenReady() to run then. */
export declare function lazyCardCues(host: CardCuesHost): {
    now: () => {
        targets: (cardId: string, board: import("./model").Workshop, layout: import("./model").WorkshopBoardLayout) => import("./dropCues").DropTarget[];
        at: (list: import("./dropCues").DropTarget[], point: import("..").WorldPoint) => import("./dropCues").DropTarget | null;
        paint: (now: import("./dropCues").CardCuesNow) => void;
        clear: () => void;
        destroy: () => void;
    } | null;
    /** Run `then` once the chunk has arrived (the latest asked for only; never after the board went). */
    whenReady(then: () => void): void;
    clear(): void;
    destroy(): void;
};
export {};
