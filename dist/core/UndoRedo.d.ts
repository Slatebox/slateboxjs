/**
 * UndoRedo.ts - One person's undo and redo history on a slate.
 *
 * Records are whole slates, taken once each step of this person's own is done: a
 * gesture (a drag, a resize, a rotation) is one step however many packages it sends, a
 * burst of other edits is grouped by a short pause, and a delete or a text edit is a
 * step of its own. Other people's changes are carried into every record
 * (absorbRemote), so an undo takes back only this person's own steps.
 *
 * A host keeps state beside the drawing (a board's cards and rules on its server): it
 * records a step of its own with {@link UndoRedo.recordHostStep}, and that step is undone
 * and redone by the host, in the same history as the drawing's steps.
 */
import { type SlateJSON } from "./Serialization";
import type { SlateChanges } from "./ownSteps";
export interface UndoRedoOptions {
    enabled?: boolean;
    maxHistory?: number;
    debounceMs?: number;
}
/**
 * What a host step's undo or redo did: true (done), false (nothing done), or with a sentence for the person. One that did
 * nothing leaves the history; `keep`: it was refused for now and stays, and the next undo (or redo) takes the step before it.
 */
export type HostStepOutcome = boolean | {
    ok: boolean;
    message?: string;
    keep?: boolean;
} | void;
/**
 * A step a host made in its own state (for example a board's cards on its server), undone
 * and redone by the host. `label` names it ("Move Audit log to Doing").
 */
export interface HostStep {
    label?: string;
    undo(): HostStepOutcome | Promise<HostStepOutcome>;
    redo(): HostStepOutcome | Promise<HostStepOutcome>;
}
/** Whether there is something to undo and to redo, for a host's Undo and Redo controls. */
export interface UndoRedoState {
    canUndo: boolean;
    canRedo: boolean;
    /** The name of the step an undo takes back, when its host named it. */
    undoLabel: string | null;
    redoLabel: string | null;
}
/** What one undo or redo did, told to listeners once it has been carried out. */
export interface UndoRedoOutcome {
    action: "undo" | "redo";
    /** False when nothing was undone or redone. */
    done: boolean;
    /** Steps of this person's that someone else had changed since, passed over with nothing to take back. */
    skipped: number;
    /** A sentence for the person, when there is something to explain. */
    message: string | null;
    /** "not-loaded": a host's step could not be asked for, since the part that does it could not be fetched. It is still there. */
    reason?: "not-loaded";
}
export type UndoRedoListener = (state: UndoRedoState, outcome?: UndoRedoOutcome) => void;
/** Said when steps were passed over because someone else had changed what they changed. */
export declare const OVERWRITTEN_SENTENCE = "Someone else changed that since, so there was nothing of yours to take back there.";
export declare class UndoRedo {
    private slate;
    private options;
    private undoStack;
    private redoStack;
    /**
     * What the slate's host policies kept with each record (see DragPolicy.undoState),
     * index for index with undoStack and redoStack.
     */
    private undoHost;
    private redoHost;
    private debounceTimer?;
    /** The debounceTimer that {@link endOwnStep} started: a change by hand meanwhile starts another. */
    private ownTimer?;
    /** What it was to record waits for the rest of its step, being drawn now (an undo meanwhile records it first). */
    private ownHeld?;
    private isRestoring?;
    private restoreQueue;
    private pendingRestores;
    /**
     * While undos and redos wait or are drawn: the slate as it was when the first of them was asked for (then: as the last one
     * left it), and what each one still to come goes back or forward to. Others' changes are carried into all of them
     * (absorbRemote), so what differs from the first is what this person has changed since: newer than their undo.
     */
    private live;
    /** The slate as the undo or redo under way has drawn it, with others' changes since. */
    private drawn?;
    /** This person changed something meanwhile: a step of its own once all is drawn. */
    private meanwhile?;
    /** Under way while an undo or a redo draws the slate: what others change waits for it (Slate.othersChange). */
    drawing?: Promise<void> | null;
    /** A record is due as soon as the current gesture has made all its changes (see snapAfterGesture). */
    private gestureRecordDue?;
    /**
     * The host step that leads to each record (see recordHostStep), index for index with
     * undoStack and redoStack. Null for a step of the drawing.
     */
    private undoSteps;
    private redoSteps;
    /** Host steps refused for now (HostStepOutcome keep), and what was refused: the next one passes over them to one that was not. */
    refused: Map<HostStep, "redo" | "undo">;
    /**
     * Each record's number, index for index with undoStack and redoStack: how many were taken before it. It keeps its own when
     * others' changes are carried into it.
     */
    private undoNo;
    private redoNo;
    /** How many records were taken: a change made now is part of the one that gets this number (Collab.send). */
    private taken;
    /**
     * Other people's changes reached the records below this number after they were taken (absorbRemote): a later step of this
     * person's, that nobody else changed, is always undone as it is.
     */
    private touched?;
    /** Pointer gestures under way (see beginGesture): their changes become one step when the last ends. */
    private gestureDepth;
    private gestureChanged?;
    private listeners;
    private lastState;
    private carried;
    constructor(slate: any, options?: UndoRedoOptions);
    /**
     * Take a snapshot of the current state.
     * Debounced to avoid excessive snapshots during rapid changes.
     *
     * @param init - If true, take immediately without debounce (initial state)
     */
    snap(init?: boolean): void;
    /**
     * Record a step as soon as the current gesture has made all its changes,
     * without the pause that groups a burst of edits into one step.
     *
     * Deleting is one deliberate act: two notes deleted one after the other are
     * two steps, and undo brings back the last one only. (Several selected notes
     * deleted by one key press are still one step: their packages are all sent
     * before this record is taken.)
     */
    snapAfterGesture(): void;
    private recordSoon;
    /**
     * Take an immediate snapshot, bypassing the debounce timer.
     * Useful for programmatic undo/redo sequences where you need
     * guaranteed snapshot state right now (e.g., tests, scripts).
     */
    forceSnapshot(): void;
    private stopWaiting;
    /** True while a change of this person's own waits to be recorded. */
    private hasPending;
    /**
     * Record a change still waiting for its pause (or its gesture) now, as a step of
     * its own. Nothing happens when nothing is waiting.
     */
    flushPending(): void;
    /**
     * A change this person made elsewhere is about to be drawn (Slate.ownStep). One drawn just before it and still
     * waiting to be recorded is the same step (a Keep all arrives as several runs), and its notes may still be on their
     * way: it is recorded with this one. Any other waiting change is recorded now, as a step of its own.
     */
    beginOwnStep(): void;
    /** That change is drawn: it is recorded after the pause, unless more of the step follows. */
    endOwnStep(): void;
    /**
     * A pointer gesture began on the canvas (a drag, a resize, a rotation, a line drawn):
     * whatever it changes is one step, recorded by {@link endGesture}. An edit already
     * waiting for its pause is recorded first, as a step of its own.
     */
    beginGesture(): void;
    /** True while a pointer gesture on the canvas is under way. */
    inGesture(): boolean;
    /** The gesture begun with {@link beginGesture} is over: its changes, if any, are one step. */
    endGesture(): void;
    /**
     * Record a step a host made in its own state (see {@link HostStep}) as the next step
     * of this person's history. A change of the drawing still waiting to be recorded is
     * recorded first, as a step of its own. Redo history is cleared, as by any new step.
     */
    recordHostStep(step: HostStep): void;
    /**
     * Fetch what undoing and redoing a host's steps needs, before it is needed: for a host to call once its page is idle, and
     * again when the connection is back (hostSteps.ts; a slate without a board never needs it). Null where it can't be fetched
     * now; once it is here it stays. An undo that needs it asks for it too.
     */
    hostSteps(): Promise<typeof import("./hostSteps") | null>;
    /** Whether there is something to undo and to redo now. */
    state(): UndoRedoState;
    /**
     * Hear whenever there comes to be something, or nothing, to undo or redo, and what each
     * undo or redo did. Called at once with the state as it is. Returns a function that stops it.
     */
    subscribe(listener: UndoRedoListener): () => void;
    private notify;
    /** (A listener that fails is its own fault: the others still hear.) */
    private static tell;
    /** Bring what the host keeps with the current record up to date (see Slate.beginHostStep). */
    refreshHostState(): void;
    /** Whether two records, and their host states (Map of policy to state), hold the same; not when either can't be compared. */
    private sameStep;
    /**
     * Undo this person's last step. A step someone else has since changed so that going
     * back would change nothing is passed over (and listeners are told so); the step
     * before it is undone instead. Returns false when there was nothing to undo.
     */
    undo(): boolean;
    /**
     * Redo the last undone step. A step someone else has since changed so that redoing it
     * would change nothing is passed over. Returns false when there was nothing to redo.
     */
    redo(): boolean;
    private go;
    /**
     * The slate as it is now, taken just before other people's changes are
     * applied to it; pass it to {@link absorbRemote} once they have been. Null
     * when this slate keeps no history.
     */
    beforeRemote(): SlateJSON | null;
    /**
     * What changed on the slate since `before` ({@link beforeRemote}), by name (ownSteps.ts): a host that replaces the whole
     * slate as a step of its person's own says it with the replacement (`did`), as an undo does. Undefined where no room was
     * joined.
     */
    changesSince(before: SlateJSON | null, now?: SlateJSON | null): SlateChanges | undefined;
    /**
     * Other people's changes were applied to the slate (ordinary edits, or a
     * whole-slate replacement from their undo or redo). Records are whole slates,
     * so going back to one would put back the slate as this person recorded it and
     * take away everything the others did since, however long ago this person's
     * own step was. Their change is therefore carried into every record, undo and
     * redo alike: an undo then takes back only this person's own step.
     *
     * @param before - the slate just before those changes (see {@link beforeRemote})
     */
    absorbRemote(before?: SlateJSON | null): void;
    private absorbInto;
    private leavesTheirs;
    /** Check if undo is available */
    canUndo(): boolean;
    /** Check if redo is available */
    canRedo(): boolean;
    /** Clear all history */
    clear(): void;
    /** Destroy the undo/redo system, clearing all history and references */
    destroy(): void;
    private takeSnapshot;
    /**
     * The slate as a record: plain data, copied all the way down. A serialized note can share
     * nested objects with the live note (its `rotate` while it is not rotated), and a later
     * change to the live note would otherwise change the record with it (undoing a first
     * rotation left the note rotated).
     */
    private static capture;
    /** What the slate's host policies keep with a record taken now. */
    private hostState;
    /** The ids of the ordinary notes a slate document holds. */
    private static noteIds;
    /** The four lists of one side, index for index: records, host states, host steps, numbers. */
    lists(side: "undo" | "redo"): any[][];
    /**
     * A host step refused for now, or that could not be asked for, goes back to the side it came from, beneath the next step that
     * was not refused, with any refused ones above that: the next undo (or redo) takes that step, and the refused ones come after
     * it. It keeps its number: Collab.send finds by it what an undo takes back.
     */
    keepStep(moved: any[], action: "undo" | "redo"): void;
    /** `moved`: what went to the other side (record, host state, step, number); `from`: the record the slate stood at. */
    private restore;
    /** Draw what the undo or redo under way leads to; what this person changes meanwhile goes on top of it. */
    private draw;
    /** What this person changed from `was` to `now`, after they asked for an undo, stays on top of it and of those that still wait. */
    private keepLater;
    /** Resolves once every undo and redo asked for so far has been carried out. */
    whenRestored(): Promise<void>;
}
