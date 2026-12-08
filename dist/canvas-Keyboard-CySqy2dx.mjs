import { v as f, k as u } from "./canvas-canvas-Djr8ioO8.mjs";
const c = class c {
  constructor(e, t = {}) {
    this.boundHandler = null, this.clipboard = [], this.clipboardEdges = [], this.pasteCount = 0, this.nudgeFrom = null, this.nudgeTimer = null, this.slate = e, this.options = {
      enabled: !0,
      nudgeDistance: 5,
      ...t
    };
  }
  /** Bind global keyboard shortcuts */
  bindGlobal() {
    this.boundHandler || (this.boundHandler = (e) => this.handleKeyDown(e), document.addEventListener("keydown", this.boundHandler));
  }
  /** Unbind global keyboard shortcuts */
  unbindGlobal() {
    this.boundHandler && (document.removeEventListener("keydown", this.boundHandler), this.boundHandler = null);
  }
  /** Enable keyboard shortcuts */
  enable() {
    this.options.enabled = !0;
  }
  /** Disable keyboard shortcuts (keeps bindings, ignores events) */
  disable() {
    this.options.enabled = !1;
  }
  // ─── Private ─────────────────────────────────────────────────────
  handleKeyDown(e) {
    if (!this.options.enabled) return;
    const t = e.target;
    if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)
      return;
    const s = c.isTypingKey(e), n = e.ctrlKey || e.metaKey;
    if (!(t instanceof Element && t !== document.body && t !== document.documentElement && !this.slate.element.contains(t) && (!n || t.closest(c.MODAL_SURFACES))) && !this.offerKeyToPolicy(e) && !(s && e.key !== "?" && this.typeIntoSelected(e))) {
      if (n && !e.altKey) {
        const i = /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() : e.code === "KeyZ" ? "z" : e.code === "KeyY" ? "y" : "";
        if (i === "z") {
          e.shiftKey ? this.redo(e) : this.undo(e);
          return;
        }
        if (i === "y" && !e.shiftKey) {
          this.redo(e);
          return;
        }
      }
      switch (e.key) {
        case "Delete":
        case "Backspace":
          this.deleteSelected(e);
          break;
        case "a":
          n && this.selectAll(e);
          break;
        case "c":
          n && this.copySelected(e);
          break;
        case "v":
          n && this.pasteClipboard(e);
          break;
        case "d":
          n && this.duplicateSelected(e);
          break;
        case "g":
        case "G":
          n && (e.preventDefault(), e.shiftKey ? this.slate.ungroupNodes?.() : this.slate.groupNodes?.());
          break;
        case "]":
          n && this.bringToFront(e);
          break;
        case "[":
          n && this.sendToBack(e);
          break;
        case "Escape":
          if (this.stopPlayingMedia()) {
            e.preventDefault();
            break;
          }
          this.deselect(e);
          break;
        case "?":
          this.slate.announce?.("Keyboard shortcuts reference logged to console");
          break;
        case "F2":
          this.startInlineEditSelected(e);
          break;
        case "Enter":
          if (e.repeat && t.matches("[data-node-id]") || this.enterSelectedGroup(e) || this.startInlineEditSelected(e)) break;
          this.selectFocused(e);
          break;
        case " ":
          this.selectFocused(e);
          break;
        case "Tab":
          if (!e.shiftKey) {
            const i = this.slate.getSelectedNodes()[0];
            i?.svgGroup.node === t && i.focusFirstConnectionHandle() && e.preventDefault();
          }
          break;
        case "ArrowUp":
        case "ArrowDown":
        case "ArrowLeft":
        case "ArrowRight":
          if (this.offerArrowToHost(e)) break;
          this.handleArrowKey(e);
          break;
      }
    }
  }
  /** A host that took the arrows over (slate.claimArrowKeys) gets them first; true means it kept the key. */
  offerArrowToHost(e) {
    const t = this.slate.arrowKeysClaim?.();
    if (typeof t != "function") return !1;
    try {
      return t(e) === !0;
    } catch (s) {
      return console.warn("KEYBOARD: the host's arrow-key handler failed", s), !0;
    }
  }
  deleteSelected(e) {
    const t = this.slate.getSelectedNodes();
    if (t.length === 0 || this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    e.preventDefault();
    const s = [...t].filter((n) => this.slate.mayDelete?.(n) ?? this.caps(n).canDelete !== !1);
    if (s.length !== 0) {
      for (const n of s)
        n.options?.isComment && !this.slate.canRemoveComments?.() || this.slate.removeNode(n.id);
      this.slate.clearSelection();
    }
  }
  /** What may be done to `node` (everything, unless a host policy governs it). */
  caps(e) {
    return this.slate.capabilitiesOf?.(e) ?? {};
  }
  /** Whether a host policy governs `node`. */
  governed(e) {
    return !!this.slate.governanceOf?.(e);
  }
  /** Give a key to the policy of the single selected governed note. True when it handled the key. */
  offerKeyToPolicy(e) {
    const t = this.slate.getSelectedNodes?.() ?? [];
    if (t.length !== 1) return !1;
    const s = t[0], n = this.slate.governanceOf?.(s);
    if (!n?.policy?.onKeyDown || s.editor?.isInlineEditing?.()) return !1;
    const o = this.slate;
    if (o.options?.enabled === !1 || o.isReadOnly?.() || o.isCommentOnly?.()) return !1;
    try {
      return n.policy.onKeyDown(s, e) === !0;
    } catch (i) {
      return console.warn("DRAG_POLICY: onKeyDown threw", i), !1;
    }
  }
  undo(e) {
    e.preventDefault(), typeof this.slate.undo == "function" ? this.slate.undo() : this.slate.undoRedo?.undo();
  }
  redo(e) {
    e.preventDefault(), typeof this.slate.redo == "function" ? this.slate.redo() : this.slate.undoRedo?.redo();
  }
  selectAll(e) {
    e.preventDefault();
    const t = this.slate.nodes.allNodes;
    t.length > 0 && this.slate.selectNodes(t, !1);
  }
  /** Stop every video playing on the slate; true when one was. */
  stopPlayingMedia() {
    let e = !1;
    for (const t of this.slate.nodes?.allNodes ?? [])
      t?.media?.isPlaying?.() && (t.media.stop(), e = !0);
    return e;
  }
  deselect(e) {
    if (e.preventDefault(), this.slate.getEnteredGroupId?.()) {
      this.slate.exitGroup?.();
      return;
    }
    this.slate.clearSelection();
  }
  /**
   * A serializable snapshot of a node's paintable options — enough to recreate
   * it, minus identity (id) and relationship arrays (which reference the OLD node
   * ids and would create dangling connections on a copy).
   */
  snapshotNode(e) {
    let t = {};
    try {
      t = JSON.parse(JSON.stringify(e.options || {}));
    } catch {
      t = { ...e.options || {} };
    }
    const s = t.id;
    return delete t.id, delete t.parentArrowForChildren, delete t.noChildArrowForChildren, delete t.associations, delete t.relationships, s && (t.__srcId = s), t;
  }
  /**
   * Capture the connectors whose BOTH endpoints are within `nodes` — the internal
   * edges of a selection. Duplicating/pasting a connected group must recreate these
   * between the copies (Miro parity), or the copies come out disconnected.
   */
  internalEdges(e) {
    const t = new Set(e.map((n) => n.id)), s = [];
    for (const n of e) {
      const o = n.relationships?.assocMap;
      if (o) {
        for (const i of o.values())
          if (t.has(i.childId)) {
            let r = {};
            try {
              r = JSON.parse(JSON.stringify(i));
            } catch {
              r = { ...i };
            }
            delete r.id, delete r.childId, delete r.parentId, s.push({ parentSrcId: n.id, childSrcId: i.childId, data: r });
          }
      }
    }
    return s;
  }
  /** Ctrl/Cmd+C — copy the selected nodes to the internal clipboard. */
  copySelected(e) {
    const t = (this.slate.getSelectedNodes?.() || []).filter(
      (s) => this.caps(s).canDuplicate !== !1
    );
    t.length !== 0 && (e.preventDefault(), this.clipboard = t.map((s) => this.snapshotNode(s)), this.clipboardEdges = this.internalEdges(t), this.pasteCount = 0, this.slate.announce?.(`Copied ${this.clipboard.length} node(s)`));
  }
  /** Ctrl/Cmd+V — paste the clipboard nodes (offset), then select the copies. */
  pasteClipboard(e) {
    this.clipboard.length !== 0 && (e.preventDefault(), this.pasteCount++, this.createCopies(this.clipboard, 20 * this.pasteCount, this.clipboardEdges));
  }
  /** Ctrl/Cmd+] — bring the selected node(s) to the front of the z-order. */
  bringToFront(e) {
    const t = (this.slate.getSelectedNodes?.() || []).filter((s) => !this.governed(s));
    if (t.length !== 0) {
      e.preventDefault();
      for (const s of t) s.toFront?.();
    }
  }
  /** Ctrl/Cmd+[ — send the selected node(s) to the back of the z-order. */
  sendToBack(e) {
    const t = (this.slate.getSelectedNodes?.() || []).filter((s) => !this.governed(s));
    if (t.length !== 0) {
      e.preventDefault();
      for (const s of t) s.toBack?.();
    }
  }
  /** Ctrl/Cmd+D — duplicate the current selection in place (offset). */
  duplicateSelected(e) {
    const t = (this.slate.getSelectedNodes?.() || []).filter(
      (n) => this.caps(n).canDuplicate !== !1
    );
    if (t.length === 0) return;
    e.preventDefault();
    const s = t.map((n) => this.snapshotNode(n));
    this.createCopies(s, 20, this.internalEdges(t));
  }
  /**
   * Create fresh nodes from option snapshots, offset by (offset,offset) and each
   * given a new id, then select the new nodes. addNode() broadcasts onNodeAdded,
   * so copies persist + sync to collab peers like any other added node.
   */
  createCopies(e, t, s = []) {
    if (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    const n = [], o = /* @__PURE__ */ new Map();
    for (const i of e) {
      const r = { ...i }, a = r.__srcId;
      delete r.__srcId, r.id = u(), r.x = (r.x || 0) + t, r.y = (r.y || 0) + t;
      try {
        const l = this.slate.addNode(r);
        l && (n.push(l), a && o.set(a, l));
      } catch {
      }
    }
    if (n.length > 0) {
      const i = () => {
        this.slate.selectNodes?.(n, !1);
        for (const a of s) {
          const l = o.get(a.parentSrcId), d = o.get(a.childSrcId);
          if (l && d)
            try {
              l.relationships?.addAssociation?.(d, a.data);
            } catch {
            }
        }
      }, r = n.map((a) => a?.ready).filter(Boolean);
      r.length ? Promise.all(r).then(i).catch(i) : setTimeout(i, 120), this.slate.announce?.(`Pasted ${n.length} node(s)`);
    }
  }
  nudge(e, t, s) {
    const n = this.slate.getSelectedNodes().filter((o) => !this.governed(o) && this.slate.mayMove?.(o) !== !1);
    if (n.length === 0) {
      s.preventDefault();
      return;
    }
    s.preventDefault(), this.nudgeTimer || (this.nudgeFrom = new Map(n.map((o) => [o, { x: o.options.x || 0, y: o.options.y || 0 }])));
    for (const o of n) {
      const i = (o.options.x || 0) + e, r = (o.options.y || 0) + t;
      o.position(i, r);
    }
    this.nudgeTimer && clearTimeout(this.nudgeTimer), this.nudgeTimer = setTimeout(() => {
      this.nudgeTimer = null;
      const o = (this.slate.getSelectedNodes?.() || []).filter((a) => !this.governed(a)), i = this.nudgeFrom;
      this.nudgeFrom = null;
      const r = o.length === 1 ? i?.get(o[0]) : void 0;
      if (r) {
        const a = o[0], l = { x: (a.options.x || 0) + (a.options.width || 0) / 2, y: (a.options.y || 0) + (a.options.height || 0) / 2 }, d = this.slate.offerFreeDrop?.(a, l, r);
        if (d === "refused" && a.position(r.x, r.y, () => this.slate.updateSelectionResizeRotate?.()), d) return;
      }
      o.length > 0 && this.slate.broadcast?.("onNodesMove", {
        nodeOptions: o.map((a) => f(a.options))
      });
    }, 250);
  }
  handleArrowKey(e) {
    if (this.slate.getSelectedNodes().length > 0) {
      const s = this.options.nudgeDistance, n = e.shiftKey ? s * 4 : s;
      switch (e.key) {
        case "ArrowUp":
          this.nudge(0, -n, e);
          break;
        case "ArrowDown":
          this.nudge(0, n, e);
          break;
        case "ArrowLeft":
          this.nudge(-n, 0, e);
          break;
        case "ArrowRight":
          this.nudge(n, 0, e);
          break;
      }
    } else {
      const s = this.slate.getAllNodes().filter((r) => this.caps(r).canSelect !== !1);
      if (s.length === 0) return;
      const n = document.activeElement, o = s.findIndex((r) => r.svgGroup?.node === n);
      let i = o;
      e.key === "ArrowRight" || e.key === "ArrowDown" ? i = o < 0 ? 0 : Math.min(o + 1, s.length - 1) : i = o < 0 ? s.length - 1 : Math.max(o - 1, 0), i >= 0 && i < s.length && (e.preventDefault(), s[i].svgGroup?.node?.focus());
    }
  }
  selectFocused(e) {
    const t = document.activeElement, n = this.slate.getAllNodes().find((o) => o.svgGroup?.node === t);
    n && (e.preventDefault(), this.slate.selectNodes([n], !1));
  }
  /** A key press that produces one character of text, with no Ctrl/Cmd/Alt chord. */
  static isTypingKey(e) {
    return e.ctrlKey || e.metaKey || e.altKey || e.isComposing ? !1 : typeof e.key == "string" && Array.from(e.key).length === 1;
  }
  /**
   * Type-to-edit: with exactly one editable note selected and no editor open, a
   * character key opens the note's editor with the caret after its existing text and
   * types that character there. It appends; it never replaces what the note says.
   *
   * Returns false (leaving the key to its existing meaning) for read-only and
   * comment-only viewers, locked notes, comments, artwork and multi-selections, and
   * whenever keyboard focus is on some other control of the canvas.
   */
  typeIntoSelected(e) {
    if (e.defaultPrevented) return !1;
    const t = this.slate.getSelectedNodes?.() ?? this.slate.selectedNodes ?? [];
    if (t.length !== 1) return !1;
    const s = t[0];
    if (!s?.canEditTextInline?.() || s.editor?.isInlineEditing?.()) return !1;
    const n = e.target, o = s.svgGroup?.node, i = !!o && o.contains(n), r = n === document.body || n === document.documentElement || n === this.slate.element || n === this.slate.canvas?.node;
    return !i && !r || e.key === " " && !r ? !1 : (e.preventDefault(), s.editor.startInline({ caret: "end", insert: e.key, heldKey: e.key }) === !0);
  }
  /**
   * Enter on a selected group (all its members, not yet entered) goes into it, selecting the member last under
   * the pointer, else its first note with words to edit; Enter again then edits that note, Escape steps back out.
   */
  enterSelectedGroup(e) {
    const t = this.slate, s = t.selectedNodes || [], n = s[0]?.options?.groupId;
    if (s.length < 2 || !n || t.getEnteredGroupId?.() === n || t.isReadOnly?.() || s.some((i) => i.options?.groupId !== n)) return !1;
    e.preventDefault();
    const o = t._hoverNode;
    return t.enterGroup(
      n,
      s.includes(o) ? o : s.find((i) => String(i.options?.text ?? "").trim() && i.canEditTextInline?.())
    ), !0;
  }
  /**
   * If exactly one node is selected, begin inline text editing on it.
   * Returns true when it started an edit (so callers can stop falling through).
   * Skips SVG-content nodes (they have no editable text).
   */
  startInlineEditSelected(e) {
    const t = this.slate.selectedNodes || [];
    if (t.length !== 1) return !1;
    const s = t[0];
    if (s?.media?.hasMedia?.())
      return e.preventDefault(), s.media.play(), !0;
    if (!s?.editor?.startInline || s.nestedSvg) return !1;
    const n = this.slate;
    return s.options?.isLocked || n?.capabilitiesOf?.(s).canEditText === !1 || n?.options?.enabled === !1 || n?.isReadOnly?.() && !n?.editsWhileViewOnly?.(s) || n?.isCommentOnly?.() && !s.options?.isComment ? !1 : (e.preventDefault(), s.editor.startInline(), !0);
  }
};
c.MODAL_SURFACES = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"]';
let h = c;
export {
  h as Keyboard
};
