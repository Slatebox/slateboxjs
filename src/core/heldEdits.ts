/**
 * heldEdits.ts: what a person changes while their page does not have the room yet, or may only read it.
 *
 * A slate can be edited as soon as it is drawn. The room is there a moment later, on a slow connection much later, and it
 * often holds a whole slate (someone's undo, or access given back) that the page is drawn from again. Collab.send keeps
 * those changes (heldForRoom), and here they go back on top of what the room brings, and into the room, once.
 *
 * These are methods of a page's Collab, put on it as the room is joined (collabRoom.joinRoom).
 */
import type { SlatePackage } from "./SlatePackage";
import { restoredAt } from "./collabRoom";
import { REPLACED, VIEW_ONLY, withoutNote, Z_ORDER_PACKAGES, type RoomEntry } from "./collabShared";

export const heldMethods = {
  /**
   * The role in hand has settled after a renewal. Turned write: the packages held while it was read go to the
   * room in the order they were made, each under the key it was given when held, and a key the room already
   * has is not written again (a second settle, or a flush racing a reconnect, writes nothing twice). The
   * host's save already has them, and a note the room adds that a screen already has is not drawn twice.
   * Also called once the page has the room, for what was held until then (send, layHeld).
   * `dropIfRead`: the answer to a join (accessChanged) came back without write, so what was held is let go.
   */
  settleHeld(this: any, dropIfRead = false): void {
    if (this.canWriteRoom() && this.collabMap) {
      const held = this.foldHeld();
      this.letGoOfHeld();
      for (const { key, pkg } of held) {
        if (this.collabMap.has(key)) continue;
        this.writeToRoom(pkg, key);
      }
      return;
    }
    if (dropIfRead || !this.collabMap) this.letGoOfHeld();
    // (in the room, to read: what is held waits for the right to write)
    else if (this.joined) this.holding = false;
  },

  /** Nothing waits for the room any more. */
  letGoOfHeld(this: any): void {
    this.heldForRoom = [];
    this.holding = false;
    this.loadedAs = undefined;
  },

  /**
   * What is held, less what later held changes made of no use: the earlier of two values of the same thing, whatever was
   * done to a note deleted since, and all of it once an undo or redo before the room was there put back the whole slate
   * (that one stays between this page and its host, as the page was before it had the room). So a page that waits long for
   * its room holds about as much as it changed, not every step on the way.
   */
  foldHeld(this: any): RoomEntry[] {
    const last = new Map<string, RoomEntry>();
    const add = (name: string, one: RoomEntry) => {
      last.delete(name);
      last.set(name, one);
    };
    for (const one of this.heldForRoom as RoomEntry[]) {
      const { type } = one.pkg, data: any = one.pkg.data ?? {};
      if (type === REPLACED) last.clear();
      else if (type === "onNodeDeleted") {
        for (const [name, { key, pkg }] of last) {
          const rest = withoutNote(pkg, data.id);
          if (rest) last.set(name, { key, pkg: rest });
          else last.delete(name);
        }
        add(one.key, one);
      } else if (Z_ORDER_PACKAGES.has(type)) add("order", one);
      // (where this page looks is no change of the slate, and nobody follows a page that is not there yet)
      else if (!VIEW_ONLY.has(type) || /Me|Huddle/.test(type)) {
        const list = [data, data.nodes].find(Array.isArray);
        const about = list ? list.map((item: any) => item?.id) : data.id;
        // (without a name for what it is about, or for a new note, each counts)
        const same = about !== undefined && type !== "onNodeAdded";
        add(same ? JSON.stringify([type, about, data.associationId, data.prop, Object.keys(list?.[0] ?? data).sort()]) : one.key, one);
      }
    }
    return (this.heldForRoom = [...last.values()]);
  },

  /**
   * The room's changes have just been drawn over what this person changed before the page had the room: theirs goes back on
   * top, for this page, its host and (settleHeld) everyone else. But not over a teammate:
   *
   * - a note someone deleted stays deleted;
   * - words someone else put on a note stay, also where this person deleted that note, unless this person had seen them: they
   *   are what the note said in the slate this page loaded. Told by the words, never by comparing two machines' clocks.
   *
   * Nothing is handed to the host again for what it already has; it is told once when a teammate's change won.
   */
  async layHeld(this: any, rebuilt = false): Promise<void> {
    const nodes = this.slate?.nodes;
    if (!this.foldHeld().length || !nodes?.one) return;
    const loaded: any[] = this.loadedAs?.nodes ?? [];
    const was = new Map<string, any>(loaded.map((note) => [note?.options?.id, note]));
    const own = new Set((this.heldForRoom as RoomEntry[]).map(({ pkg }) => pkg.type === "onNodeTextChanged" && (pkg.data as any).id + " " + (pkg.data as any).text));
    const gone = new Set<string>(), words = new Map<string, string>();
    const since = restoredAt(this.slate.options); // (what is from before it was not drawn: see applyRemoteChanges)
    this.collabMap.forEach(({ type, data, timestamp }: SlatePackage) => {
      if ((timestamp ?? 0) < since) return;
      if (type === "onNodeDeleted") gone.add((data as any)?.id);
      else if (type === "onNodeTextChanged" && typeof data?.text === "string") words.set(data.id, data.text);
    });
    // A teammate's words on the note that this person never saw, if any. (Rebuilt: the page has the room's words, else its own.)
    const unseen = (id: string): string | undefined => {
      const before = was.get(id)?.options.text ?? "", now = words.get(id) ?? (rebuilt ? nodes.one(id)?.options.text : undefined) ?? before;
      return was.has(id) && now !== before && !own.has(id + " " + now) ? now : undefined;
    };
    const back: SlatePackage[] = [], stays = new Set<string>();
    let theirs = false;
    this.heldForRoom = (this.heldForRoom as RoomEntry[]).flatMap(({ key, pkg }) => {
      const { type } = pkg, data = pkg.data as any;
      if (type === "onNodeDeleted") {
        const text = unseen(data.id);
        if (text === undefined || gone.has(data.id)) return [{ key, pkg }];
        theirs = true;
        stays.add(data.id);
        if (!nodes.one(data.id)) {
          const { textLines, ...options } = was.get(data.id).options;
          back.push({ type: "onNodeAdded", data: { id: data.id, nodeOptions: [{ ...options, text }] } });
          for (const { relationships } of loaded) for (const line of relationships?.associations ?? [])
            if (line.parentId === data.id || line.childId === data.id) back.push({ type: "addRelationship", data: { ...line } });
        }
        return [];
      }
      let left: SlatePackage | null = pkg;
      for (const id of gone) if (left && !nodes.one(id)) left = withoutNote(left, id);
      if (left && type === "onNodeTextChanged" && data.text !== undefined && unseen(data.id) !== undefined) {
        const { text, textLines, ...style } = data;
        left = Object.keys(style).length > 1 ? { ...pkg, data: style } : null;
      }
      if (left !== pkg) theirs = true;
      return left ? [{ key, pkg: left }] : [];
    }).filter(({ pkg: { type, data } }: any) => type !== "removeRelationship" || !(stays.has(data.parentId) || stays.has(data.childId))); // (its lines went with it)
    for (const pkg of [...back, ...(this.heldForRoom as RoomEntry[]).map((one) => one.pkg)]) {
      await this.slate?.whenBuilt?.();
      if (!this.slate) return;
      // (this person's own change: the host is not told of it as someone else's)
      this.slate.beginRemoteApply?.();
      try {
        this.slate.invoker?.[pkg.type]?.(pkg);
      } catch (error) {
        console.warn("COLLAB_DEBUG: not drawn again:", pkg.type, error);
      } finally {
        this.slate.endRemoteApply?.();
      }
    }
    await this.slate?.whenBuilt?.();
    if (theirs) this.slate?.emitSlateChange?.(REPLACED, { action: "superseded" });
  },
};
