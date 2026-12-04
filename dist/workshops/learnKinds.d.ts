import type { QuizPlacement, Workshop } from './model';
import type { WorkshopEdit } from './edits';
import { type WorkshopTruth } from './learnBoards';
/** A ranking's answer: the ranked column's cards, first to last. */
export declare function rankResponse(board: Workshop): {
    t: 'order';
    order: string[];
};
/**
 * The class's tally of a ranking, aggregates only: each answer gives an item (m - place) Borda points (the first gets
 * m, m being the number of places that count: `top`, else every item) and an item it leaves out 0. `n` is how many
 * answered. Never who: the orders are dropped once summed.
 */
export declare function rankTally(orders: readonly (readonly string[])[], items: readonly string[], top?: number): {
    as: 'rank';
    points: Record<string, number>;
    n: number;
};
/** Order items by Borda points, most first; ties keep `items` order. */
export declare function bordaOrder(points: Record<string, number>, items: readonly string[]): string[];
/** Yours beside the class's, per card: your place, the class's, and by how many places the class moves it (+ up). */
export declare function rankCompare(yours: readonly string[], classOrder: readonly string[]): {
    cardId: string;
    you: number;
    class: number;
    up: number;
    same: boolean;
}[];
export interface RankDelight {
    /** A soft tick: the order changed (a swap, a card into the ranking). */
    tick: boolean;
    /** On reveal: the cards where you and the class agree, to glow. */
    glow: string[];
    /** Your top pick is the class's top pick: a small burst, and the sentence beside it. */
    burst: 'small' | null;
    say: string | null;
}
/** What a ranking's moment earns: a tick when the order changed, and once the class order is in, glows and a burst. */
export declare function rankDelight(before: Workshop | null, after: Workshop, classOrder?: readonly string[]): RankDelight;
export interface RankOutlineRow {
    cardId: string;
    label: string;
    place: number | null;
    up: WorkshopEdit | null;
    down: WorkshopEdit | null;
    add: WorkshopEdit | null;
    remove: WorkshopEdit | null;
}
/**
 * The phone's ranking: each ranked card with Up and Down (move_card with index), then the cards still to rank with
 * Add (to the end, while the column has room). The same edits the drag makes.
 */
export declare function rankOutline(board: Workshop): RankOutlineRow[];
/**
 * A ranking, as add_component makes it: { title, items, top?, graded? }. Its items start in the tray ("To rank"), the
 * ranked column takes them in order, a top n is the column's limit (a capacity rule), and the class's order shows once
 * you have ranked (tally after-answer). Graded, an answer rule grades it as a ranking, its key the items in the order
 * given (kept apart from the board): { board, key }.
 */
export declare function rankBoard(spec: {
    title: string;
    items: string[];
    top?: number;
    graded?: boolean;
    prompt?: string;
}): {
    board: Workshop;
    key?: Record<string, {
        order: string[];
    }>;
};
/** A tree's answer: each card to place, under the card it sits under (null while it is in the tray). */
export declare function treeResponse(board: Workshop): {
    t: 'parents';
    parent: Record<string, string | null>;
};
export interface TreeDelight {
    /** A ripple on the card just dropped. */
    ripple: string | null;
    /** Each right branch, root to tip, for a sweep up it (a branch: every card on it is right). */
    sweep: string[][];
    /** The whole tree is right: a medium burst. */
    burst: 'medium' | null;
}
/**
 * What a tree's moment earns. While answering: a ripple on the card dropped. Once graded (marks: right or not per card
 * placed, from the grader): each branch whose cards are all right sweeps from the root to its tip, and a whole tree
 * right earns a medium burst. Never a word about right or wrong before the grade.
 */
export declare function treeDelight(board: Workshop, dropped: string | null, marks?: Record<string, boolean>): TreeDelight;
export interface TreeOutlineRow {
    cardId: string;
    label: string;
    depth: number;
    fixed: boolean;
    indent: WorkshopEdit | null;
    outdent: WorkshopEdit | null;
    /** Put it under…: every card on the tree it may sit under by the board's rules (a card waiting in the tray included). */
    under: {
        cardId: string;
        label: string;
        edit: WorkshopEdit;
    }[];
}
/**
 * The phone's tree: an outline, each card with Indent (under the card above it at its depth) and Outdent (beside its
 * parent, under its grandparent), and a Put it under… list, as nest_card edits. A card still in the tray has only the
 * list (it is how a phone, or a screen reader, places it). Fixed cards (the root, the given parents) have none. Only
 * what the board's rules let a card of its kind sit under is offered (nests rules), never a card in its own branch.
 */
export declare function treeOutline(board: Workshop): TreeOutlineRow[];
/**
 * The expert tree in words, for a screen reader and the grade's caption (the ghost lines and dashed hints are drawn
 * only): "Smishing (texts) belongs under Phishing." for each card not under its right parent. Empty without the truth.
 */
export declare function treeTruthSpoken(board: Workshop): string[];
/** Whether a move kept a card's subtree with it: every card under it before is under it after (Lists in Lists). */
export declare function treeKeptSubtree(before: Workshop, after: Workshop, cardId: string): boolean;
/**
 * A tree, as add_component makes it: { title, root, parents, cards, graded? }. The root is fixed; each parent names the
 * card it sits under (the root by default) and is given (fixed, already placed) unless `place` is true, when it waits in
 * the tray with the cards; each card names its parent (its key). Rules: a given group sits under the root, a group to place under the root or a given group (with its cards), a card under any of them, four deep,
 * a far drop goes back to the tray. Graded, an answer rule grades it as a tree: { board, key }.
 */
export declare function treeBoard(spec: {
    title: string;
    root: string;
    parents: {
        label: string;
        under?: string;
        place?: boolean;
    }[];
    cards: {
        label: string;
        under: string;
    }[];
    graded?: boolean;
    prompt?: string;
}): {
    board: Workshop;
    key?: Record<string, {
        parent: Record<string, string>;
    }>;
};
/** A pipeline's answer: where each piece is (a slot, or the tray), as placements. */
export declare function pipelineResponse(board: Workshop): {
    t: 'placements';
    placements: QuizPlacement[];
};
/**
 * The run along the arrows: the slots from the first (the one no arrow leads to) along station.next, once each (a loop
 * comes back to its start, so the last step returns to the first). What the travel packet follows.
 */
export declare function pipelineRun(board: Workshop): string[];
export interface PipelineDelight {
    /** A ripple on the piece just dropped. */
    ripple: string | null;
    /** Complete and right: the pieces to pass a packet through, in flow order, then a medium burst. */
    travel: string[];
    burst: 'medium' | null;
    /** Once graded, each piece in a wrong slot: a gentle shake (reduced motion: nothing). */
    shake: string[];
}
/** What a pipeline's moment earns. Nothing says right or wrong before the grade (marks, from the grader). */
export declare function pipelineDelight(board: Workshop, dropped: string | null, marks?: Record<string, boolean>): PipelineDelight;
export interface PipelineOutlineRow {
    cardId: string;
    label: string;
    at: string | null;
    choices: {
        laneId: string;
        label: string;
        edit: WorkshopEdit;
        taken: boolean;
    }[];
}
/** The phone's pipeline: each piece with a pick-a-slot list (move_card), a taken slot marked; the tray to take it back. */
export declare function pipelineOutline(board: Workshop): PipelineOutlineRow[];
/**
 * A pipeline, as add_component makes it: { title, stations: [{ label, caption? }], pieces, decoys?, loop?, graded? }.
 * The stations are slots left to right (a loop's last arrow goes back to the first), each holds one piece (one rule,
 * capacity '*slots'), and the pieces wait in the tray, decoys among them. Piece i belongs in station i: that is the
 * key, with each station's caption, both kept apart from the board (the captions show only after grading).
 */
export declare function pipelineBoard(spec: {
    title: string;
    stations: {
        label: string;
        caption?: string;
    }[];
    pieces: string[];
    decoys?: string[];
    loop?: boolean;
    graded?: boolean;
    prompt?: string;
}): {
    board: Workshop;
    key: Record<string, {
        slot: Record<string, string>;
        captions?: Record<string, string>;
    }>;
};
/** The truth reveal draws from a key entry (the host hands it in as Workshop.truth once graded). */
export declare function truthFromKey(kind: 'rank' | 'tree' | 'slot', entry: {
    order?: string[];
    parent?: Record<string, string>;
    slot?: Record<string, string>;
    captions?: Record<string, string>;
}): WorkshopTruth;
/** add_component's kinds for these three: the fields each takes, for chat, MCP and exec schemas. */
export declare const learnComponentKinds: Readonly<{
    rank: {
        catalog: string;
        fields: {
            title: string;
            items: string;
            top: string;
            graded: string;
            prompt: string;
        };
    };
    tree: {
        catalog: string;
        fields: {
            title: string;
            root: string;
            parents: string;
            cards: string;
            graded: string;
            prompt: string;
        };
    };
    pipeline: {
        catalog: string;
        fields: {
            title: string;
            stations: string;
            pieces: string;
            decoys: string;
            loop: string;
            graded: string;
            prompt: string;
        };
    };
}>;
/** Build one of these components from its add_component spec: the board, and its key when it is graded. */
export declare function buildLearnComponent(kind: 'rank' | 'tree' | 'pipeline', spec: Record<string, unknown>): {
    board: Workshop;
    key?: Record<string, unknown>;
};
