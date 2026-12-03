import { Node, NodeOptions } from './Node';
import type { Slate } from './Slate';
export declare class NodesManager {
    private slate;
    private nodes;
    /** Notes added but not yet drawn (a note is built a moment after it is added). */
    private unbuilt;
    constructor(slate: Slate);
    add(options?: Partial<NodeOptions>): Node;
    /** The notes still being drawn, as promises that settle when each is ready. */
    building(): Promise<void>[];
    /** Give up on notes that never finished drawing (see Slate.whenBuilt). */
    stopWaitingFor(stuck: Promise<void>[]): void;
    remove(id: string): boolean;
    one(id: string): Node | undefined;
    get allNodes(): Node[];
    /**
     * Move a note to the front (the end of the list, drawn last) or the back
     * (the start). The list is the order notes are saved and loaded in, so a
     * reload keeps the z-order a person or an agent chose.
     */
    reorder(id: string, place: "front" | "back"): void;
    /**
     * Put the list in `order` (note ids, back first) without touching the drawing; a note it does not
     * name keeps its place after the ones it names. Used to keep frames behind what they hold
     * (Slate.keepFramesBehind), which puts the drawing right itself.
     */
    setOrder(order: string[]): void;
    /**
     * Take a z-order result from the room: the notes `order` names go, in that
     * order, into the places those notes hold now; a note it does not name (one
     * added after the order was sent) keeps its place. Then the drawing follows
     * the list, the last note on top.
     */
    applyOrder(order: string[]): void;
    /**
     * Take every note off the slate (a whole-slate replace: load, undo/redo, a style worn,
     * switched, removed or reverted, a replace from the room; or the slate going away). Each note
     * leaves as remove() lets one go, less the per-line bookkeeping (every note is going): its lines
     * are taken down with everything they drew outside the note, the end handles and arrowheads in
     * the slate's shared markers layer too (removing the note's group alone left those behind, one
     * more set of orphan end dots per replace), and a selected note puts its outline, plug and cog
     * away, so none stays round empty canvas (it leaves the selection itself when the replace is
     * told, notifyNotesReplaced). Nothing is broadcast or recorded: the replace is the change.
     */
    clear(): void;
    /** Destroy the nodes manager, clearing all nodes */
    destroy(): void;
    /**
     * Move nodes from a collab package. Accepts BOTH shapes:
     *  - v2: `data.nodes: [{id, x, y}]`
     *  - v1: `data.nodeOptions: [{id, xPos, yPos, groupId, isLocked}]`
     *    (drag, arrangement, grouping, and group-lock broadcasts)
     */
    moveNodes(packageData: any, options?: {
        animate?: boolean;
    }): void;
    /** Create an association from a collab package: `{parentId, childId, ...opts}` */
    addRelationship(relationshipData: any, waited?: boolean): void;
    /** Remove an association from a collab package: `{parentId, childId, id?}` */
    removeRelationship(relationshipData: any): void;
    private generateId;
    count(): number;
    forEach(callback: (node: Node, id: string) => void): void;
    filter(predicate: (node: Node) => boolean): Node[];
    find(predicate: (node: Node) => boolean): Node | undefined;
}
