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

import { serialize, deserialize, type SlateJSON } from "./Serialization";
import type { SlateChanges } from "./ownSteps";
import { applyDelta, diffSlates, type SlateDelta } from "./SlateDelta";

export interface UndoRedoOptions {
  enabled?: boolean;
  maxHistory?: number;
  debounceMs?: number;
}

/**
 * What a host step's undo or redo did: true (done), false (nothing done), or with a sentence for the person. One that did
 * nothing leaves the history; `keep`: it was refused for now and stays, and the next undo (or redo) takes the step before it.
 */
export type HostStepOutcome = boolean | { ok: boolean; message?: string; keep?: boolean } | void;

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
export const OVERWRITTEN_SENTENCE = "Someone else changed that since, so there was nothing of yours to take back there.";

export class UndoRedo {
  private slate: any;
  private options: UndoRedoOptions;
  private undoStack: SlateJSON[] = [];
  private redoStack: SlateJSON[] = [];
  /**
   * What the slate's host policies kept with each record (see DragPolicy.undoState),
   * index for index with undoStack and redoStack.
   */
  private undoHost: unknown[] = [];
  private redoHost: unknown[] = [];
  // (what starts as off, here and below, is left unset: this file is at its ceiling)
  private debounceTimer?: any;
  /** The debounceTimer that {@link endOwnStep} started: a change by hand meanwhile starts another. */
  private ownTimer?: any;
  /** What it was to record waits for the rest of its step, being drawn now (an undo meanwhile records it first). */
  private ownHeld?: boolean;
  private isRestoring?: boolean;
  private restoreQueue: Promise<void> = Promise.resolve();
  private pendingRestores: number = 0;
  /**
   * While undos and redos wait or are drawn: the slate as it was when the first of them was asked for (then: as the last one
   * left it), and what each one still to come goes back or forward to. Others' changes are carried into all of them
   * (absorbRemote), so what differs from the first is what this person has changed since: newer than their undo.
   */
  private live: SlateJSON[] = [];
  /** The slate as the undo or redo under way has drawn it, with others' changes since. */
  private drawn?: SlateJSON | null;
  /** This person changed something meanwhile: a step of its own once all is drawn. */
  private meanwhile?: boolean;
  /** Under way while an undo or a redo draws the slate: what others change waits for it (Slate.othersChange). */
  public drawing?: Promise<void> | null;
  /** A record is due as soon as the current gesture has made all its changes (see snapAfterGesture). */
  private gestureRecordDue?: boolean;
  /**
   * The host step that leads to each record (see recordHostStep), index for index with
   * undoStack and redoStack. Null for a step of the drawing.
   */
  private undoSteps: (HostStep | null)[] = [];
  private redoSteps: (HostStep | null)[] = [];
  /** Host steps refused for now (HostStepOutcome keep), and what was refused: the next one passes over them to one that was not. */
  public refused = new Map<HostStep, "undo" | "redo">();
  /**
   * Each record's number, index for index with undoStack and redoStack: how many were taken before it. It keeps its own when
   * others' changes are carried into it.
   */
  private undoNo: number[] = [];
  private redoNo: number[] = [];
  /** How many records were taken: a change made now is part of the one that gets this number (Collab.send). */
  private taken: number = 0;
  /**
   * Other people's changes reached the records below this number after they were taken (absorbRemote): a later step of this
   * person's, that nobody else changed, is always undone as it is.
   */
  private touched?: number;
  /** Pointer gestures under way (see beginGesture): their changes become one step when the last ends. */
  private gestureDepth: number = 0;
  private gestureChanged?: boolean;
  private listeners = new Set<UndoRedoListener>();
  private lastState: string = "";
  private carried = new WeakMap<SlateJSON, Set<string>>();

  constructor(slate: any, options: UndoRedoOptions = {}) {
    this.slate = slate;
    this.options = {
      enabled: true,
      maxHistory: 50,
      // Coalesce a burst of edits into one undo step, but land the snapshot soon
      // after activity stops so undo is responsive.
      debounceMs: 500,
      ...options,
    };
  }

  /**
   * Take a snapshot of the current state.
   * Debounced to avoid excessive snapshots during rapid changes.
   *
   * @param init - If true, take immediately without debounce (initial state)
   */
  public snap(init: boolean = false): void {
    if (this.isRestoring) this.meanwhile = true;
    if (!this.options.enabled || this.isRestoring) return;

    if (init) {
      this.takeSnapshot();
      return;
    }

    // A delete in this same gesture is about to be recorded: that record holds
    // this change too, and must not be put off by it.
    if (this.gestureRecordDue) return;

    this.stopWaiting();
    // A drag, resize or rotation is one step: recorded when the pointer is let go.
    if (this.gestureDepth) {
      this.gestureChanged = true;
      return;
    }

    // Debounce
    this.debounceTimer = setTimeout(() => {
      // Null the handle BEFORE snapshotting so undo()'s "flush pending" check
      // (if (this.debounceTimer) forceSnapshot()) doesn't then push a duplicate
      // of a state we just captured — which made undo() a no-op.
      this.debounceTimer = null;
      this.takeSnapshot();
    }, this.options.debounceMs);
  }

  /**
   * Record a step as soon as the current gesture has made all its changes,
   * without the pause that groups a burst of edits into one step.
   *
   * Deleting is one deliberate act: two notes deleted one after the other are
   * two steps, and undo brings back the last one only. (Several selected notes
   * deleted by one key press are still one step: their packages are all sent
   * before this record is taken.)
   */
  public snapAfterGesture(): void {
    if (this.isRestoring) this.meanwhile = true;
    if (!this.options.enabled || this.isRestoring) return;
    this.stopWaiting();
    // Under a pointer gesture the step is recorded when the pointer is let go.
    if (this.gestureDepth) {
      this.gestureChanged = true;
      return;
    }
    this.recordSoon();
  }

  private recordSoon(): void {
    this.gestureRecordDue = true;
    // A microtask, not a timer: it runs when the handler of this key press or
    // click has finished, before the browser delivers the next one. A timer can
    // be overtaken by the next key press, which would merge the two steps.
    queueMicrotask(() => {
      if (!this.gestureRecordDue) return; // recorded already (undo flushed it) or history was cleared
      this.gestureRecordDue = false;
      if (!this.isRestoring) this.takeSnapshot();
    });
  }

  /**
   * Take an immediate snapshot, bypassing the debounce timer.
   * Useful for programmatic undo/redo sequences where you need
   * guaranteed snapshot state right now (e.g., tests, scripts).
   */
  public forceSnapshot(): void {
    if (!this.options.enabled || this.isRestoring) return;

    // Clear any pending debounced snapshot
    this.stopWaiting();

    this.takeSnapshot();
  }

  private stopWaiting(): void {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = null;
    this.gestureRecordDue = this.gestureChanged = false;
  }

  /** True while a change of this person's own waits to be recorded. */
  private hasPending(): boolean {
    return Boolean(this.debounceTimer || this.gestureRecordDue || this.gestureChanged || this.ownHeld);
  }

  /**
   * Record a change still waiting for its pause (or its gesture) now, as a step of
   * its own. Nothing happens when nothing is waiting.
   */
  public flushPending(): void {
    if (this.hasPending()) this.forceSnapshot();
  }

  /**
   * A change this person made elsewhere is about to be drawn (Slate.ownStep). One drawn just before it and still
   * waiting to be recorded is the same step (a Keep all arrives as several runs), and its notes may still be on their
   * way: it is recorded with this one. Any other waiting change is recorded now, as a step of its own.
   */
  public beginOwnStep(): void {
    if (this.debounceTimer && this.debounceTimer === this.ownTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = this.ownTimer = null;
      this.ownHeld = true;
    } else this.flushPending();
  }

  /** That change is drawn: it is recorded after the pause, unless more of the step follows. */
  public endOwnStep(): void {
    this.snap();
    this.ownTimer = this.debounceTimer;
  }

  /**
   * A pointer gesture began on the canvas (a drag, a resize, a rotation, a line drawn):
   * whatever it changes is one step, recorded by {@link endGesture}. An edit already
   * waiting for its pause is recorded first, as a step of its own.
   */
  public beginGesture(): void {
    if (!this.options.enabled) return;
    if (!this.gestureDepth && this.debounceTimer) this.forceSnapshot();
    this.gestureDepth += 1;
  }

  /** True while a pointer gesture on the canvas is under way. */
  public inGesture(): boolean {
    return this.gestureDepth > 0;
  }

  /** The gesture begun with {@link beginGesture} is over: its changes, if any, are one step. */
  public endGesture(): void {
    if (!this.gestureDepth) return;
    this.gestureDepth -= 1;
    if (this.gestureDepth || !this.gestureChanged) return;
    this.gestureChanged = false;
    // Packages a gesture sends as it ends (a drop's final move) are sent by the same
    // pointerup: the record is taken once that handler has finished.
    this.recordSoon();
  }

  /**
   * Record a step a host made in its own state (see {@link HostStep}) as the next step
   * of this person's history. A change of the drawing still waiting to be recorded is
   * recorded first, as a step of its own. Redo history is cleared, as by any new step.
   */
  public recordHostStep(step: HostStep): void {
    if (typeof step?.undo !== "function" || typeof step.redo !== "function") return;
    this.flushPending();
    this.takeSnapshot(step);
  }

  /**
   * Fetch what undoing and redoing a host's steps needs, before it is needed: for a host to call once its page is idle, and
   * again when the connection is back (hostSteps.ts; a slate without a board never needs it). Null where it can't be fetched
   * now; once it is here it stays. An undo that needs it asks for it too.
   */
  public hostSteps(): Promise<typeof import("./hostSteps") | null> {
    return import("./hostSteps").catch(() => null);
  }

  /** Whether there is something to undo and to redo now. */
  public state(): UndoRedoState {
    const undoStep = this.canUndo() ? this.undoSteps[this.undoStack.length - 1] : null;
    const redoStep = this.redoSteps[this.redoStack.length - 1];
    return {
      canUndo: this.canUndo(),
      canRedo: this.canRedo(),
      undoLabel: undoStep?.label ?? null,
      redoLabel: redoStep?.label ?? null,
    };
  }

  /**
   * Hear whenever there comes to be something, or nothing, to undo or redo, and what each
   * undo or redo did. Called at once with the state as it is. Returns a function that stops it.
   */
  public subscribe(listener: UndoRedoListener): () => void {
    if (typeof listener !== "function") return () => {};
    this.listeners.add(listener);
    const state = this.state();
    this.lastState = JSON.stringify(state);
    UndoRedo.tell(listener, state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(outcome?: UndoRedoOutcome): void {
    const state = this.state();
    const key = JSON.stringify(state);
    if (!outcome && key === this.lastState) return;
    this.lastState = key;
    const events = this.slate?.options?.events;
    for (const listener of [...this.listeners, events?.onUndoRedoChanged?.bind(events)]) UndoRedo.tell(listener, state, outcome);
  }

  /** (A listener that fails is its own fault: the others still hear.) */
  private static tell(listener: UndoRedoListener | undefined, ...said: Parameters<UndoRedoListener>): void {
    try {
      listener?.(...said);
    } catch (e) {
      console.warn("UNDO: a listener threw", e);
    }
  }

  /** Bring what the host keeps with the current record up to date (see Slate.beginHostStep). */
  public refreshHostState(): void {
    if (this.undoStack.length) this.undoHost[this.undoStack.length - 1] = this.hostState();
  }


  /** Whether two records, and their host states (Map of policy to state), hold the same; not when either can't be compared. */
  private sameStep(was: SlateJSON, now: SlateJSON, wasHost: unknown, nowHost: unknown): boolean {
    const flat = (host: unknown) => JSON.stringify(host instanceof Map ? [...host.values()] : host ?? null);
    try {
      return !diffSlates(was, now) && flat(wasHost) === flat(nowHost);
    } catch (e) {
      return false;
    }
  }

  /**
   * Undo this person's last step. A step someone else has since changed so that going
   * back would change nothing is passed over (and listeners are told so); the step
   * before it is undone instead. Returns false when there was nothing to undo.
   */
  public undo(): boolean {
    // (Any pending (debounced) change is captured first, so an edit made moments ago
    // is on the stack and can be undone immediately.)
    return this.go("undo");
  }

  /**
   * Redo the last undone step. A step someone else has since changed so that redoing it
   * would change nothing is passed over. Returns false when there was nothing to redo.
   */
  public redo(): boolean {
    // (A change that still waits to be recorded is a newer step: there is nothing to redo after it.)
    return this.go("redo");
  }

  private go(action: "undo" | "redo"): boolean {
    this.flushPending();
    const undoing = action === "undo";
    let skipped = 0;
    while (undoing ? this.canUndo() : this.canRedo()) {
      const from = this.undoStack[this.undoStack.length - 1];
      const moved = this.lists(action).map((list) => list.pop());
      const [record, host, step, number] = moved;
      const now = this.undoStack.length - 1; // (where the slate goes on an undo, and stands on a redo)
      if (!step && number < this.touched! && this.sameStep(this.undoStack[now], record, this.undoHost[now], host)) {
        // Someone else changed everything this step changed: there is nothing of this
        // person's to take back (or to do again). The step goes, and is not offered the other way round either.
        skipped += 1;
        continue;
      }
      // The record goes over to the other side, and the slate to the one that is the newest of the undo side then.
      this.lists(undoing ? "redo" : "undo").forEach((list, i) => list.push(moved[i]));
      this.restore(this.undoStack[this.undoStack.length - 1], action, moved, skipped, from);
      this.notify();
      return true;
    }
    // Every step there was had been changed by someone else: that is said.
    if (skipped) this.notify({ action, done: false, skipped, message: OVERWRITTEN_SENTENCE });
    return false;
  }

  /**
   * The slate as it is now, taken just before other people's changes are
   * applied to it; pass it to {@link absorbRemote} once they have been. Null
   * when this slate keeps no history.
   */
  public beforeRemote(): SlateJSON | null {
    if (!this.options.enabled) return null;
    try {
      return UndoRedo.capture(this.slate);
    } catch (e) {
      return null; // (a slate not ready yet, or destroyed)
    }
  }

  /**
   * What changed on the slate since `before` ({@link beforeRemote}), by name (ownSteps.ts): a host that replaces the whole
   * slate as a step of its person's own says it with the replacement (`did`), as an undo does. Undefined where no room was
   * joined.
   */
  public changesSince(before: SlateJSON | null, now: SlateJSON | null = this.beforeRemote()): SlateChanges | undefined {
    return before && now ? (this.slate.collab as any)?.nameChanges?.(diffSlates(before, now), before, now) : undefined;
  }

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
  public absorbRemote(before?: SlateJSON | null): void {
    const now = this.beforeRemote();
    if (!now) return; /* no history here, or the slate cannot be serialized right now: keep the records as they are */
    if (before) {
      const delta = diffSlates(before, this.drawn ? this.absorbInto(before, this.live[0], now) : now);
      if (delta) {
        const carry = (record: SlateJSON) => this.absorbInto(record, before, now, delta);
        this.undoStack = this.undoStack.map(carry);
        this.redoStack = this.redoStack.map(carry);
        this.live = this.live.map(carry);
        this.drawn &&= carry(this.drawn);
        this.touched = this.taken;
      }
    }
    // A change of this person's own is waiting to be recorded: that record is
    // taken from the slate and holds the others' changes already.
    if (this.isRestoring || this.hasPending() || !this.undoStack.length) return;
    // The current record is the slate as it is now.
    this.undoStack[this.undoStack.length - 1] = now;
    this.refreshHostState();
  }

  private absorbInto(record: SlateJSON, before: SlateJSON, now: SlateJSON, delta: SlateDelta | null = diffSlates(before, now)): SlateJSON {
    if (!delta) return record;
    // `record` with someone else's change carried into it. A note this person's step made (or
    // took away) that the change edits, or draws a line to, is someone else's work too now:
    // a record without it gets it, so no undo or redo of this person's takes their edit away.
    // `carried` keeps, per record, the notes it holds only for that reason: an undo or redo to
    // it leaves them, and says so (leavesTheirs). (Comments inside a method: the canvas chunk
    // ships without them, and it is at its ceiling.)
    const touched = new Set<string>();
    for (const change of delta.changed) {
      touched.add(change.id);
      for (const link of change.links.set) if (typeof link.childId === "string") touched.add(link.childId);
    }
    for (const id of delta.removed) touched.delete(id);
    const have = UndoRedo.noteIds(record);
    const missing = (before.nodes ?? []).filter((node: any) => touched.has(node?.options?.id) && !have.has(node.options.id));
    const next = applyDelta({ ...record, nodes: [...(record.nodes ?? []), ...JSON.parse(JSON.stringify(missing))] }, delta);
    const kept = new Set([...(this.carried.get(record) ?? []), ...missing.map((node: any) => node.options.id as string)]);
    this.carried.set(next, kept);
    return next;
  }

  private leavesTheirs(from: SlateJSON | undefined, to: SlateJSON | undefined): boolean {
    // True when going from record `from` to record `to` leaves a note `from` made that someone else changed since.
    const kept = to && this.carried.get(to), own = from && this.carried.get(from);
    return [...(kept ?? [])].some((id) => !own?.has(id));
  }

  /** Check if undo is available */
  public canUndo(): boolean {
    return this.undoStack.length > 1;
  }

  /** Check if redo is available */
  public canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  /** Clear all history */
  public clear(): void {
    for (const list of [...this.lists("undo"), ...this.lists("redo")]) list.length = 0;
    this.stopWaiting();
    this.notify();
  }

  /** Destroy the undo/redo system, clearing all history and references */
  public destroy(): void {
    this.clear();
    this.listeners.clear();
    this.isRestoring = false;
    this.live = [];
    this.gestureDepth = 0;
    (this as any).slate = null;
  }

  // ─── Private ─────────────────────────────────────────────────────

  private takeSnapshot(step: HostStep | null = null): void {
    this.ownHeld = false;
    const snapshot = this.beforeRemote();
    if (!snapshot) return; // Slate not fully constructed / serializable yet — skip this snapshot.

    this.refused.clear();
    // Clear redo stack on new change
    for (const list of this.lists("redo")) list.length = 0;

    // Add to undo stack
    const lists = this.lists("undo");
    [snapshot, this.hostState(), step, this.taken++].forEach((value, i) => lists[i].push(value));

    // Trim if exceeds max
    if (this.undoStack.length > this.options.maxHistory!) {
      for (const list of lists) list.shift();
      // The oldest record is the starting point now: no step leads to it.
      this.undoSteps[0] = null;
    }

    this.notify();
  }

  /**
   * The slate as a record: plain data, copied all the way down. A serialized note can share
   * nested objects with the live note (its `rotate` while it is not rotated), and a later
   * change to the live note would otherwise change the record with it (undoing a first
   * rotation left the note rotated).
   */
  private static capture(slate: any): SlateJSON {
    return JSON.parse(JSON.stringify(serialize(slate)));
  }

  /** What the slate's host policies keep with a record taken now. */
  private hostState(): unknown {
    try {
      return this.slate?.undoHostState?.() ?? null;
    } catch (e) {
      return null;
    }
  }

  /** The ids of the ordinary notes a slate document holds. */
  private static noteIds(json: SlateJSON | null): Set<string> {
    return new Set((json?.nodes ?? []).map((node: any) => node?.options?.id).filter(Boolean));
  }

  /** The four lists of one side, index for index: records, host states, host steps, numbers. */
  public lists(side: "undo" | "redo"): any[][] {
    return side === "undo"
      ? [this.undoStack, this.undoHost, this.undoSteps, this.undoNo]
      : [this.redoStack, this.redoHost, this.redoSteps, this.redoNo];
  }

  /**
   * A host step refused for now, or that could not be asked for, goes back to the side it came from, beneath the next step that
   * was not refused, with any refused ones above that: the next undo (or redo) takes that step, and the refused ones come after
   * it. It keeps its number: Collab.send finds by it what an undo takes back.
   */
  public keepStep(moved: any[], action: "undo" | "redo"): void {
    // (Not once the history was cleared, or starts at this step or a later one. Another change may have emptied the redo side
    // meanwhile: an undone step comes back all the same.)
    const [, , step, number] = moved;
    if (!(this.undoNo[0] < number)) return;
    const first = action === "undo" ? 1 : 0; // (the first record of the undo side is where the history starts)
    const taken = this.lists(first ? "redo" : "undo");
    const at = taken[2].indexOf(step);
    const back = this.lists(action);
    this.refused.set(step, action);
    // (the opposite was pressed meanwhile: it stands on its own side again already)
    if (back[2].includes(step)) return;
    let beneath = back[2].length;
    while (beneath > first && this.refused.has(back[2][beneath - 1])) beneath--;
    const above = beneath > first ? 1 : 0; // (whether there is a step that was not refused)
    beneath -= above;
    back.forEach((list, i) => {
      if (at >= 0) taken[i].splice(at, 1);
      const next = list.splice(beneath, above, moved[i]);
      // A host step leaves the drawing as it is, so its record is the one of the step it now follows. (Steps may hold one
      // record: a record is replaced, never changed.)
      if (i < 2) list.fill(first ? list[beneath - 1] : above ? next[0] : taken[i][taken[i].length - 1], beneath);
      list.push(...next);
    });
  }

  /** `moved`: what went to the other side (record, host state, step, number); `from`: the record the slate stood at. */
  private restore(snapshot: SlateJSON, action: "undo" | "redo", moved: any[] = [], skipped = 0, from?: SlateJSON): void {
    const host = this.undoHost[this.undoStack.length - 1];
    // Restoring creates SVG nodes asynchronously. Serialize rapid undo/redo
    // requests so an older restore cannot finish after a newer one and win.
    if (!this.pendingRestores) {
      this.live = [this.beforeRemote() ?? snapshot];
      this.meanwhile = false;
    }
    this.live.push(snapshot);
    this.pendingRestores++;
    this.isRestoring = true;
    const step: HostStep | null = moved[2];
    let outcome: UndoRedoOutcome = {
      action,
      done: true,
      skipped,
      message: skipped || this.leavesTheirs(from, snapshot) ? OVERWRITTEN_SENTENCE : null,
    };
    this.restoreQueue = this.restoreQueue
      .then(async () => {
        // Packages from the room that are still being applied finish first: a
        // restore that starts in the middle of them would be overwritten by
        // the rest.
        await this.slate.collab?.whenLaid?.();
        const before = this.beforeRemote();
        this.keepLater(this.live[0], before);
        snapshot = this.live[1];
        // A host step leaves the drawing as it was: the slate is rebuilt (and the whole
        // of it sent to the room) only when the drawing itself goes back or forward.
        const drawingChanges = !step || !before || Boolean(diffSlates(before, snapshot));
        if (drawingChanges) {
          await this.draw(before);
          // The notes were drawn again: a view cull indexes them again (core/viewCull.ts).
          (this.slate as any).viewCull?.refresh?.();
          // A host keeps its own state beside the drawing (a workshop's cards): it hears
          // which notes this step brought back or took away, with what it kept then.
          const lacks = (a: SlateJSON | null, b: SlateJSON | null) => {
            const has = UndoRedo.noteIds(b);
            return [...UndoRedo.noteIds(a)].filter((id) => !has.has(id));
          };
          const { meanwhile } = this;
          this.slate.restoreUndoHostState?.(host, {
            added: lacks(snapshot, before),
            removed: lacks(before, snapshot),
          });
          this.meanwhile = meanwhile; // (what the host draws is no change of this person's)

          // What others changed while it was drawn is laid before the room is told: the message takes
          // the place of all the room holds.
          for (;;) {
            await this.slate.collab?.whenLaid?.();
            const now = this.beforeRemote();
            if (!now || !this.drawn) break;
            // What they laid may not know of this undo, drawn but not told yet: where it still says what stood before it, the
            // undone step stays; where they changed the very same since, theirs does (so also in absorbRemote).
            const whole = this.absorbInto(this.drawn, this.live[0], now);
            this.keepLater(this.drawn, whole);
            // (a whole slate from someone who has not heard of this undo took it off the canvas: it is drawn again)
            if (!diffSlates(this.drawn, now) || !diffSlates(now, whole)) break;
            await this.draw(now);
          }
          this.drawn = null;
          snapshot = this.live[1];
          // A local undo/redo is still a document mutation. Broadcast one
          // authoritative full-state baseline so remote peers restore the same
          // document and the host's onSlateChanged persistence path runs.
          const snapshotJSON = JSON.stringify(snapshot);
          // (One that did nothing tells nothing: a whole slate could only take away what this page has not heard of yet.)
          const did = this.changesSince(this.live[0], snapshot); // out of all the snapshot holds (ownSteps.ts)
          if (!did || Object.values(did).some((part: any) => part.length !== 0)) this.slate.broadcast?.("onSlateReplaced", {
            action,
            snapshot: snapshotJSON,
            removed: lacks(before, snapshot), // a page keeps a note this one never had (solidKeep.ts)
            did,
          });

          // The Meteor host persists named snapshots through this callback and
          // expects both fields (passing only `action` made the method unusable).
          this.slate.options.events?.onTakeSnapshot?.({
            action,
            slateId: this.slate.options.id,
            snapshot: snapshotJSON,
          });
        }
        outcome.done = drawingChanges; // (a host step's own answer: askHost)
        // (its undo was refused, and a redo pressed before that was known: there is nothing to do again, nor to ask)
        if (step && (this.refused.get(step) ?? action) === action) {
          const part = await this.hostSteps();
          if (part) outcome = await part.askHost(this, moved, outcome);
          else {
            // It could not be asked for: it stays, as a step refused for now does.
            this.keepStep(moved, action);
            outcome.reason = "not-loaded";
          }
        }
      })
      .catch((err: Error) =>
        console.error("UNDO: not drawn", err)
      )
      .finally(() => {
        this.live.shift();
        this.drawn = null;
        if (!--this.pendingRestores) {
          this.isRestoring = false;
          if (this.meanwhile && this.slate) this.snap();
          else if (this.undoStack.length) this.undoStack[this.undoStack.length - 1] = this.live[0];
          this.live = [];
        }
        if (outcome.done) this.slate?.announce?.(action === "undo" ? "Undone." : "Redone.");
        this.notify(outcome);
      });
  }

  /** Draw what the undo or redo under way leads to; what this person changes meanwhile goes on top of it. */
  private async draw(before: SlateJSON | null): Promise<void> {
    // Drawn from a copy: the notes built from it must not share objects with the record
    // (a rotation made afterwards would change the record with the note).
    const record = this.live[1];
    const work = deserialize(JSON.stringify(record), this.slate, false, true).then(() => {
      this.drawn = this.beforeRemote();
      // (Nothing was drawn where the slate is as before.)
      if (before && this.drawn && diffSlates(before, this.drawn)) this.keepLater(record, this.drawn);
    });
    // (the room waits for all of it: a slate it lays must not be taken for this person's own change)
    this.drawing = this.slate.holdUntilLoaded?.(work) ?? work;
    await this.drawing!.finally(() => { this.drawing = null; });
  }

  /** What this person changed from `was` to `now`, after they asked for an undo, stays on top of it and of those that still wait. */
  private keepLater(was: SlateJSON, now: SlateJSON | null): void {
    if (now) this.live = this.live.map((record, i) => (i ? this.absorbInto(record, was, now) : record));
  }

  /** Resolves once every undo and redo asked for so far has been carried out. */
  public whenRestored(): Promise<void> {
    return this.restoreQueue;
  }
}
