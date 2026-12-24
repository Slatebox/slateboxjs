/**
 * The pages of a slate on screen: fetched with the first note that is a page or on one (link.ts meetNote), and kept as
 * slate.pages. Every way a person moves, copies or deletes notes asks it what goes along; a slate with no page has none.
 *
 * What it draws (a cut edge, a page's label, the guides) is this screen's own. What it changes on a note (which page it is
 * on, a page's size) goes out as the ordinary package of that change, inside the same undo step as the move that led to it.
 */
import { cutPath, drawnIn, isCut, meets } from "./clip";
import { DECIMALS, withPages } from "./guides";
import { drawLabel, dropLabel, fitLabel } from "./label";
import { putBack, raise } from "./order";
import { homesOf, pageOf, pageUnder } from "./pages";
import { rules, useRules, type Rules } from "./rules";

const SVG_NS = "http://www.w3.org/2000/svg";
/** How much of a picked note's cut part shows. */
const FAINT = 0.28;
const FAINT_ID = "-faint";
type Cut = { node: any; clip: Element; mask?: Element };

export class SlatePages {
  private changed = new Set<any>();
  private cuts = new Map<string, Cut>();
  private picked: any[];
  private raised = new Set<any>();
  /** What a person is dragging: the note under the pointer, and those in tow. */
  private hand: any[] = [];
  private zoom = 0;
  private view = "";
  private editing = true;

  constructor(private slate: any) {
    this.picked = slate.getSelectedNodes?.() ?? [];
    slate.onSelectionChange?.((selected: any[]) => {
      for (const node of [...this.picked, ...selected]) this.moved(node);
      this.picked = selected;
    });
    // As core/viewCull.ts follows the view: the canvas's own viewBox, so every pan, flight and fit is seen before its frame.
    if (typeof MutationObserver === "function") new MutationObserver(() => this.viewed()).observe(slate.canvas.node, { attributes: true, attributeFilter: ["viewBox"] });
    this.changeWays();
  }

  /**
   * What a slate does another way once it has a page. It is put on the slate here, where only a slate with a page has it,
   * and not written into the slate's own methods, which every page on the web that shows a slate loads.
   */
  private changeWays(): void {
    const { slate } = this;
    const change = (on: any, name: string, how: (was: (...args: any[]) => any) => (...args: any[]) => any) => {
      if (typeof on[name] === "function") on[name] = how(on[name].bind(on));
    };
    change(slate, "nodeGeometryChanged", (was) => (node) => { this.moved(node); was(node); });
    change(slate.nodes, "remove", (was) => (id) => { this.moved(slate.nodes.one(id)); return was(id); });
    change(slate.nodes, "moveNodes", (was) => (sent, options) => was(this.takes(sent), options));
    change(slate, "addNode", (was) => (options = {}) => { this.place(options); return was(options); });
    change(slate, "addCopies", (was) => (sources, offset, edges) => {
      const by = rules.beside(sources, this.notes), own = rules.regroup(new Set(sources.map(({ id }: any) => id)), () => Math.random().toString(36).slice(2));
      return was(by ? sources.map((each: any) => own({ ...each, x: (each.x || 0) + by.x - offset, y: (each.y || 0) + by.y - offset })) : sources, offset, edges);
    });
    change(slate, "removeNode", (was) => (id) => {
      const node = slate.nodes.one(id);
      if (node && rules.pageIn(node.options) && slate.capabilitiesOf(node).canDelete) for (const part of this.withParts([node])) if (part !== node) was(part.id);
      return was(id);
    });
    // Align and Distribute: a note picked with its page goes with the page.
    change(slate, "moveToPositions", (was) => (nodes: any[], positions: any[]) => {
      const led = nodes.map((node) => !nodes.includes(this.on(node))), own = nodes.filter((_, at) => led[at]), rest = this.follow(own);
      was(own, positions.filter((_, at) => led[at]));
      this.dropped([...own, ...this.along(rest)]);
    });
    // Optimize Layout: a page and the notes on it are one block.
    change(slate, "removeLayoutOverlaps", () => (gap) => {
      const loose = this.notes.filter((node) => !this.on(node)), rest = this.follow(loose);
      Object.getPrototypeOf(slate).removeLayoutOverlaps.call({
        nodes: { allNodes: loose },
        freeNodes: () => slate.freeNodes(loose),
        capabilitiesOf: slate.capabilitiesOf,
        broadcast: (type: string, data: any) => { slate.broadcast(type, data); this.along(rest); },
      }, gap);
    });
    // A page, and what is on it, is not raised by a press: it keeps its place in the order.
    change(slate, "holdsNotes", (was) => (node) => Boolean(node && (rules.pageIn(node.options) || this.on(node))) || was(node));
    // A page is not turned: its selection has no knob.
    change(slate, "capabilitiesOf", (was) => (node) => (node && rules.pageIn(node.options) ? { ...was(node), canRotate: false } : was(node)));
    change(slate, "isHostNarrowed", (was) => (node) => Boolean(node && rules.pageIn(node.options)) || was(node));
    change(slate, "frameGestureStart", (was) => (key) => { if (key === "drag") this.take(); was(key); });
    change(slate, "frameGestureEnd", (was) => (key) => {
      if (key === "resize") for (const node of slate.getSelectedNodes()) this.resized(node);
      if (key === "drag") this.hand = [];
      was(key);
    });
  }

  private get notes(): any[] {
    return this.slate.nodes.allNodes;
  }
  /** The page a note is on. */
  private on(node: any): any {
    const page = this.slate.nodes.one(node.options.pageId);
    // A page is on no other, whatever it says.
    return page && page !== node && rules.pageIn(page.options) && !rules.pageIn(node.options) ? page : undefined;
  }

  // ─── Drawing ───────────────────────────────────────────────────────

  /** A note moved, changed, came or went: it and the notes on it are drawn again once the change is done, before the next frame. */
  moved(node: any): void {
    if (!node) return;
    if (!this.changed.size) queueMicrotask(() => this.flush());
    this.changed.add(node);
  }

  flush(): void {
    if (!this.changed.size || this.slate._destroyed) return;
    const changed = [...this.changed], parts = new Map<string, any[]>(), todo = new Set<any>(changed);
    this.changed.clear();
    for (const node of this.notes) {
      const { pageId } = node.options;
      if (pageId) parts.get(pageId)?.push(node) ?? parts.set(pageId, [node]);
    }
    this.gather(parts);
    for (const { id } of changed) for (const part of parts.get(id) ?? []) todo.add(part);
    for (const node of todo) {
      if (this.slate.nodes.one(node.id) !== node || !node.svgGroup?.node) continue;
      this.cut(node);
      if (!rules.pageIn(node.options) || !this.edits()) dropLabel(node);
      else drawLabel(node, (this.zoom ||= this.slate.getZoom()));
    }
    for (const [id, { node }] of this.cuts) if (this.slate.nodes.one(id) !== node) this.uncut(id);
  }

  private edits(): boolean {
    return !this.slate.isReadOnly() && !this.slate.presentation?.isPresenting?.();
  }

  private viewed(): void {
    if (this.slate._destroyed) return;
    // Panning changes neither: the size of the view is read from what was just written, never from a layout.
    const view = String(this.slate.canvas.node.getAttribute("viewBox")).split(/[\s,]+/).slice(2).join(), editing = this.edits();
    if (view === this.view && editing === this.editing) return;
    this.zoom = this.slate.getZoom();
    for (const node of this.notes) if (rules.pageIn(node.options)) { if (editing === this.editing) fitLabel(node, this.zoom); else this.moved(node); }
    Object.assign(this, { view, editing });
  }

  /** Clip a note where its page's edge cuts it; picked, its hidden part shows faintly instead. */
  private cut(node: any): void {
    const group: Element = node.svgGroup.node, own = this.on(node), selected: any[] = this.slate.getSelectedNodes(), picked = this.edits() && selected.includes(node);
    // One being dragged is drawn as it will be if it is let go here.
    const dragged = picked && !selected.includes(own) && this.slate._frameGestures?.has("drag");
    const page = dragged ? this.slate.nodes.one(pageUnder(node.options, this.notes)) ?? undefined : own;
    if (dragged && page !== own && !this.raised.has(node)) {
      this.raised.add(node);
      raise(node);
    }
    if (!picked && this.raised.delete(node)) putBack(node);
    if (!page || !isCut(node.options, page.options)) {
      group.removeAttribute("clip-path");
      group.removeAttribute("mask");
      return this.uncut(node.id);
    }
    const canvas: Element = this.slate.canvas.node, defs: Element = this.slate.canvas.defs().node, frame = drawnIn(group.getAttribute("transform")), path = cutPath(frame, page.options);
    const id = `sb-page-${canvas.getAttribute("data-sb-ids") ?? ""}-${String(node.id).replace(/[^\w-]/g, (letter) => `_${letter.charCodeAt(0).toString(36)}_`)}`;
    const make = (parent: Element, tag: string, attributes: Record<string, string | number>) => {
      const element = parent.appendChild(canvas.ownerDocument.createElementNS(SVG_NS, tag));
      for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
      return element;
    };
    let cut = this.cuts.get(node.id);
    if (!cut || !defs.contains(cut.clip)) {
      const clip = make(defs, "clipPath", { id, clipPathUnits: "userSpaceOnUse" });
      make(clip, "path", {});
      this.cuts.set(node.id, (cut = { node, clip }));
    }
    cut.node = node;
    if (cut.clip.firstElementChild!.getAttribute("d") !== path) cut.clip.firstElementChild!.setAttribute("d", path);
    if (!picked) {
      cut.mask?.remove();
      delete cut.mask;
      group.removeAttribute("mask");
      if (!group.hasAttribute("clip-path")) group.setAttribute("clip-path", `url(#${id})`);
      return;
    }
    if (!cut.mask || !defs.contains(cut.mask)) {
      cut.mask = make(defs, "mask", { id: id + FAINT_ID, maskUnits: "userSpaceOnUse" });
      make(cut.mask, "rect", { fill: "#ffffff", "fill-opacity": FAINT });
      make(cut.mask, "path", { fill: "#ffffff" });
    }
    // Far enough past the note for its shadow, and for the way its box shifts in its group while it is resized.
    const { width = 0, height = 0 } = node.options, by = Math.max(width, height) + 200, [rest, whole] = Array.from(cut.mask.children);
    for (const element of [cut.mask, rest]) for (const [key, value] of Object.entries({ x: -by, y: -by, width: width + 2 * by, height: height + 2 * by })) element.setAttribute(key, String(value));
    whole.setAttribute("d", path);
    group.removeAttribute("clip-path");
    group.setAttribute("mask", `url(#${id + FAINT_ID})`);
  }

  private uncut(id: string): void {
    const cut = this.cuts.get(id);
    cut?.clip.remove();
    cut?.mask?.remove();
    this.cuts.delete(id);
  }

  /**
   * For an export: call it before the canvas is copied, and what it returns with the copy, once the notes it leaves out
   * are gone. Notes are cut as anyone else sees them, also the ones picked here; one whose page is not in the picture is
   * whole. It gives the ids of the ones that are cut.
   */
  picture(): (copy: Element) => Set<string> {
    this.flush();
    return (copy) => {
      const cut = new Set<string>(), there = new Set(Array.from(copy.querySelectorAll("[data-node-id]"), (group) => group.getAttribute("data-node-id")));
      for (const [id, { node, clip, mask }] of this.cuts) {
        for (const group of Array.from(copy.querySelectorAll("[data-node-id]")).filter((each) => each.getAttribute("data-node-id") === id)) {
          group.removeAttribute("mask");
          if (there.has(node.options.pageId)) {
            group.setAttribute("clip-path", `url(#${clip.id})`);
            cut.add(id);
          } else group.removeAttribute("clip-path");
        }
        for (const gone of [mask, there.has(id) && there.has(node.options.pageId) ? undefined : clip]) if (gone) copy.querySelector(`#${gone.id}`)?.remove();
      }
      for (const guide of Array.from(copy.querySelectorAll("[data-sb-guides]"))) guide.remove();
      return cut;
    };
  }

  // ─── What goes along ───────────────────────────────────────────────

  /** These notes and the ones on the pages among them (not a note a host governs), in the order they are stacked in. */
  withParts(nodes: any[]): any[] {
    return rules.withParts(nodes, this.notes).filter((node) => nodes.includes(node) || !this.slate.governanceOf?.(node));
  }

  /** Notes are about to be given new places, pages among them: call what this returns once they have them, for the places of the notes that go along. */
  private follow(nodes: any[]) {
    const rest = rules.followers(this.withParts(nodes));
    return () => rest().filter(({ note }) => !nodes.includes(note));
  }
  private along(rest: ReturnType<SlatePages["follow"]>): any[] {
    const moves = rest();
    for (const { note, x, y } of moves) note.position(x, y);
    if (moves.length) this.slate.broadcast("onNodesMove", { nodes: moves.map(({ note, x, y }) => ({ id: note.id, x, y })) });
    return moves.map(({ note }) => note);
  }

  /** A drag begins to move: the notes on a dragged page are in tow, locked ones too. */
  private take(): void {
    const node = this.notes.find((each) => each.isDragging && each.preDragPosition && !each._governed);
    if (!node) return;
    const towed: any[] = node._groupDragSiblings, held = new Set([node, ...towed.map((each) => each.node)]);
    for (const part of this.withParts([...held])) if (!held.has(part)) towed.push(this.tow(part));
    this.hand = [...held];
  }
  /**
   * A note to take in tow, from where it is, or from where a glide is taking it (someone else has just moved it). `moved`:
   * its start is settled here, so the drag does not read it again from a note the glide had not brought there yet (Node.dragFrom).
   */
  private tow(node: any): { node: any; x: number; y: number; moved: boolean } {
    const { x = 0, y = 0 } = node._glide ?? node.options;
    if (node._glide) node._glide.cancelled = true;
    node._glide = null;
    return { node, x, y, moved: true };
  }
  private get towed(): any[] {
    return this.hand[0]?._groupDragSiblings ?? [];
  }

  /** While a page is dragged, a note someone else puts on it comes along from there, and one they take off it stays where they put it. */
  private gather(parts: Map<string, any[]>): void {
    const { towed, hand } = this;
    if (!hand.length) return;
    const taken = new Set([...hand, ...towed.map(({ node }) => node)]), selected = this.slate.getSelectedNodes();
    for (const each of [...towed]) {
      const { node } = each, page = this.slate.nodes.one(node.options.pageId);
      if (selected.includes(node) || (page && taken.has(page))) continue;
      towed.splice(towed.indexOf(each), 1);
      taken.delete(node);
      node.position(each.x, each.y);
    }
    for (const page of [...taken]) {
      if (rules.pageIn(page.options)) for (const node of parts.get(page.id) ?? []) if (!taken.has(node)) towed.push(this.tow(node));
    }
  }

  /** Someone else moved notes. One that is in tow with its page here goes on from the place they gave it: it is not pulled out of the drag. */
  private takes(sent: any): any {
    if (!this.towed.length) return sent;
    const data = sent?.data ?? sent ?? {}, selected = this.slate.getSelectedNodes();
    const ours = (notes: any) => Array.isArray(notes) ? notes.map((note) => {
      const { x, y } = rules.frameOf(note), towed = this.towed.find(({ node }) => node.id === note.id && !selected.includes(node));
      if (!towed || (note.x ?? note.xPos) === undefined) return note;
      Object.assign(towed, this.tow(towed.node), { x, y });
      return { ...note, x: NaN, y: NaN };
    }) : notes;
    return { ...sent, data: { ...data, nodes: ours(data.nodes), nodeOptions: ours(data.nodeOptions) } };
  }

  // ─── What a person does ────────────────────────────────────────────

  private send(node: any, options: Record<string, any>): void {
    for (const [key, value] of Object.entries(options)) {
      if (value === null) delete node.options[key];
      else node.options[key] = value;
    }
    this.moved(node);
    // A note that joined a page has its words laid out by it, and one that left has them back as any other note.
    if ("pageId" in options) content()?.redraw(node, true);
    this.slate.broadcast("onNodeOptionsChanged", { id: node.id, options });
  }

  /** Notes were put down (the ones just dragged): each joins the page it lies on, on top of what is there, or leaves the one it is off. */
  dropped(nodes: any[] = this.hand): void {
    const homes = homesOf(this.withParts(nodes).filter((node) => !this.slate.governanceOf?.(node)), this.notes);
    for (const node of this.notes.filter(({ id }) => homes.has(id))) {
      const pageId = homes.get(node.id) ?? null, page = this.slate.nodes.one(pageId);
      this.raised.delete(node);
      this.send(node, { pageId });
      node.toFront();
      this.slate.announce?.(page ? `On ${rules.field(page.options, "pageName") || "the page"}` : "Off the page");
    }
    for (const node of nodes) if (this.raised.delete(node)) putBack(node);
  }

  /** The pages made just now: a note copied with its page stays on the copy, wherever it hangs. */
  private made = new Set<string>();
  /** A note is about to be made: it is on the page it is made on. A copy keeps the page it came with; one that is loaded, whatever it says. */
  private place(options: Record<string, any>): void {
    if (this.slate._applyingRemote > 0) return;
    if (rules.pageIn(options)) {
      this.made.add(options.id);
      queueMicrotask(() => this.made.clear());
    }
    const page = pageOf(options, this.notes)?.options;
    if (page && (this.made.has(page.id) || meets(options, page))) return;
    const home = pageUnder(options, this.notes);
    if (home) options.pageId = home;
    else if (page) delete options.pageId;
  }

  /** A page was resized by hand: its size is that, in whole pixels or the like, and its note is exactly as large. */
  private resized(node: any): void {
    const { width, height } = node.options, page = rules.pageIn(node.options);
    if (!page) return;
    const whole = (units: number) => rules.toUnits(rules.tidy(units / rules.UNITS_PER[page.unit], DECIMALS[page.unit]) || 1, page.unit);
    const box = { width: whole(width), height: whole(height) }, now = rules.pageFromBox(page, box);
    if (now.w !== page.w || now.h !== page.h) this.send(node, { page: now });
    if (box.width === width && box.height === height) return;
    node.setSize(box.width, box.height);
    this.slate.broadcast("onNodeResized", { id: node.id, ...box });
  }

  private lined: { from: any; guides: any } | undefined;
  /** The alignment guides (core/alignGuides.ts, once it is here), with what pages add. */
  guides(from: any): any {
    if (!from?.place) return from;
    if (this.lined?.from !== from) this.lined = { from, guides: withPages(from) };
    return this.lined!.guides;
  }
}

/** What lays out words and pictures (content.ts), once it is here. */
let content: () => { redraw(node: any, changed?: boolean): void } | undefined;

/** A note that is a page or on one was drawn, or became one. */
export function meet(node: any, part: Rules, contentNow: typeof content): void {
  const { slate } = node;
  useRules(part);
  content = contentNow;
  if (slate && !slate._destroyed && slate.nodes?.one(node.id) === node) (slate.pages ??= new SlatePages(slate)).moved(node);
}
