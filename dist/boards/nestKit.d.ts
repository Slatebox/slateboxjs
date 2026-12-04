import { type PartPlace, type Workshop, type WorkshopBoardKit, type WorkshopBoardLayout, type WorkshopEdit } from '../workshops/model';
import { type LayerShape } from '../workshops/boardLayer';
/** Where every note of a nest board goes, in board coordinates. */
export declare function nestLayout(board: Workshop, layout?: WorkshopBoardLayout): {
    parts: PartPlace[];
    width: number;
    height: number;
};
/**
 * The expert tree, for one learner once graded (Workshop.truth, learnBoards.ts; never on the board): a ghost connector
 * from each card's right parent, and for a card that is not under it a dashed hint from the card to that parent, with
 * an arrowhead at the parent. Nothing at all without the truth.
 */
export declare function truthShapes(board: Workshop, at: Map<string, PartPlace>): LayerShape[];
type TrayDrop = {
    board: Workshop;
} | {
    refused: string;
    override?: {
        edit: WorkshopEdit;
        to: string;
    };
};
/**
 * A card from the tray let go on the board but on no card. The empty-drop rule says first (a new pile); otherwise it
 * goes to the top of the board, last, when the rules let it stand there, and an empty board always takes such a card
 * (owner, 2026-12-04: an incident review with every card in the tray took none of them back, silently). When the
 * rules refuse, the refusal says what to put there first; a board whose empty-drop rule sends far drops to the tray
 * says to let go on a card instead. Never silent: a board, or a sentence.
 */
export declare function nestTrayDrop(board: Workshop, cardId: string): TrayDrop | null;
/**
 * The edits that turn one nest board into another: what a drag, a far drop, a key, a rename or a kept chat
 * change made. The server makes a whole save again from these, by the reducer, so they say everything an
 * edit can change: merges (by the alias they leave), removals, new fields, the layout, new cards (a parent
 * before what goes under it), moves (shallowest first; siblings last to first, each before its neighbour, so
 * the order comes out the same whatever keys were made), roles, sources and numbers. Moves and roles are
 * said in whichever order the rules let through (a pile moved under the outcome, then made an opportunity).
 */
export declare function nestEditsBetween(before: Workshop, after: Workshop): WorkshopEdit[];
export declare const nestKit: WorkshopBoardKit;
export {};
