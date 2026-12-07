// Canvas polish (owner 2026-12-02, an architecture slate): one note's plug-circles at a time on
// hover, the link badge inside a rectangle's corner, a host that keeps some notes for itself
// (events.nodeCapabilities), a click that follows a nested-slate link (events.followLinkOnClick),
// and two note keys: textOffset (words moved from their alignment) and textLines (a style per
// paragraph, so a title card is one note).
import { describe, it, expect, vi, beforeEach, afterAll } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import { Node, linkBadgeCenter } from "../../src/core/Node";
import { Slate } from "../../src/core/Slate";
import { applyPlanToJSON, validatePlan } from "../../src/operations";
import { applySlateOperations } from "../../src/core/SlateOperations";

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  // jsdom measures no SVG: SVG.js asks a text for its box while it lays out lines.
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

describe("hover shows one note's plug-circles at a time", () => {
  function hoverSlate() {
    return {
      options: { enabled: true, events: {} },
      isReadOnly: () => false,
      isCommentOnly: () => false,
      capabilitiesOf: () => ({ canConnect: true }),
    } as any;
  }
  function hoverNote(draw: any, slate: any, id: string) {
    const node: any = Object.create(Node.prototype);
    Object.assign(node, {
      id,
      options: { id },
      slate,
      svgGroup: draw.group(),
      connectionHandles: { container: draw.group() },
      connectionHandlesVisible: false,
      _connHandlesPinned: false,
      _connHandleHideTimer: null,
      isDragging: false,
    });
    node.showConnectionHandles = function () {
      this.connectionHandlesVisible = true;
    };
    node.hideConnectionHandles = function () {
      this.connectionHandlesVisible = false;
    };
    node.wireConnectionHandleHover();
    // The circles' own group, wired the way createConnectionHandles wires it.
    node.connectionHandles.container.on("mouseenter", () => node.revealConnHandlesOnHover(true));
    node.connectionHandles.container.on("mouseleave", () => node.scheduleConnHandlesHide());
    return node;
  }
  const enter = (el: any) => el.node.dispatchEvent(new MouseEvent("mouseenter"));
  const leave = (el: any) => el.node.dispatchEvent(new MouseEvent("mouseleave"));

  it("moving from one stacked note to the next hides the first one's circles at once", () => {
    const draw = SVG().addTo(document.body).size(400, 400);
    const slate = hoverSlate();
    const card = hoverNote(draw, slate, "card");
    const row = hoverNote(draw, slate, "row");
    const next = hoverNote(draw, slate, "next");
    enter(card.svgGroup);
    expect(card.connectionHandlesVisible).toBe(true);
    leave(card.svgGroup);
    enter(row.svgGroup);
    expect(row.connectionHandlesVisible).toBe(true);
    expect(card.connectionHandlesVisible).toBe(false);
    leave(row.svgGroup);
    enter(next.svgGroup);
    const showing = [card, row, next].filter((n) => n.connectionHandlesVisible).map((n) => n.id);
    expect(showing).toEqual(["next"]);
    expect(slate._connHoverOwner).toBe(next);
  });

  it("a note's circles lying over its neighbour do not come back once the neighbour has the hover", () => {
    const draw = SVG().addTo(document.body).size(400, 400);
    const slate = hoverSlate();
    const a = hoverNote(draw, slate, "a");
    const b = hoverNote(draw, slate, "b");
    enter(a.svgGroup);
    enter(b.svgGroup);
    // the pointer crosses a's (now hidden) circle group: it stays hidden
    enter(a.connectionHandles.container);
    expect(a.connectionHandlesVisible).toBe(false);
    expect(b.connectionHandlesVisible).toBe(true);
    // the owner's own circles keep its hover alive (node -> circle)
    vi.useFakeTimers();
    leave(b.svgGroup);
    enter(b.connectionHandles.container);
    vi.advanceTimersByTime(500);
    expect(b.connectionHandlesVisible).toBe(true);
    leave(b.connectionHandles.container);
    vi.advanceTimersByTime(500);
    expect(b.connectionHandlesVisible).toBe(false);
    expect(slate._connHoverOwner).toBe(null);
    vi.useRealTimers();
  });

  it("a selected note keeps its circles when another is hovered", () => {
    const draw = SVG().addTo(document.body).size(400, 400);
    const slate = hoverSlate();
    const a = hoverNote(draw, slate, "a");
    const b = hoverNote(draw, slate, "b");
    enter(a.svgGroup);
    a._connHandlesPinned = true;
    enter(b.svgGroup);
    expect(a.connectionHandlesVisible).toBe(true);
    expect(b.connectionHandlesVisible).toBe(true);
  });
});

describe("the link badge sits inside the note", () => {
  it("in a rectangle's, rounded rectangle's and sticky note's top-right corner, whatever drew the shape", () => {
    for (const shape of ["rectangle", "roundedrectangle", "stickynote"]) {
      expect(linkBadgeCenter(shape, 280, 150)).toEqual({ cx: 280 - 16, cy: 16 });
    }
    const near = (got: { cx: number; cy: number }, cx: number, cy: number) => {
      expect(got.cx).toBeCloseTo(cx, 6);
      expect(got.cy).toBeCloseTo(cy, 6);
    };
    near(linkBadgeCenter("ellipse", 200, 100), 170, 15);
    near(linkBadgeCenter("hexagon", 200, 100), 144, 28);
    near(linkBadgeCenter("rectangle", 200, 100, true), 144, 28);
    // a custom outline: inside its text area's top-right corner
    near(linkBadgeCenter("custom", 200, 100, false, 12, { x: 40, y: 20, w: 120, h: 60 }), 40 + 120 - 14, 20 + 14);
  });

  it("a rectangle drawn through the path pipeline (contentPath set) still gets the corner", () => {
    const draw = SVG().addTo(document.body).size(400, 400);
    const self: any = Object.create(Node.prototype);
    Object.assign(self, {
      options: { width: 280, height: 150, shape: "rectangle", vectorPath: "rectangle", link: { show: true, type: "url", data: "https://example.com" } },
      svgGroup: draw.group(),
      contentPath: {},
      slate: { options: { events: {} } },
      links: { navigate: vi.fn() },
    });
    Node.prototype.updateLinkIndicator.call(self);
    const dot = self.svgGroup.node.querySelector(".node-link-badge circle") as SVGCircleElement;
    const r = Number(dot.getAttribute("r"));
    expect(r).toBeGreaterThanOrEqual(12);
    const cx = Number(dot.getAttribute("cx"));
    const cy = Number(dot.getAttribute("cy"));
    expect(cx + r).toBeLessThanOrEqual(280);
    expect(cx).toBeGreaterThan(280 * 0.85);
    expect(cy - r).toBeGreaterThanOrEqual(0);
    expect(cy).toBeLessThan(150 * 0.2);
  });
});

describe("events.nodeCapabilities: a host keeps some notes for itself", () => {
  const capsOf = (events: Record<string, unknown>, extra: Record<string, unknown> = {}) => {
    const slate: any = Object.create(Slate.prototype);
    Object.assign(slate, { _dragPolicies: [], _policyAuthority: 0, options: { events }, ...extra });
    return slate;
  };

  it("takes away only what it answers false, and never removal, selection, saving or export", () => {
    const slate = capsOf({ nodeCapabilities: () => ({ canEditText: false, canResize: false, canDelete: false, canSelect: false, persist: false, canMove: true }) });
    const caps = slate.capabilitiesOf({ id: "n" });
    expect(caps).toMatchObject({ canEditText: false, canResize: false, canMove: true, canConnect: true, canDelete: true, canSelect: true, persist: true, exportable: true });
    expect(slate.isHostNarrowed({ id: "n" })).toBe(true);
  });

  it("an infographic's page never shows plug dots (canConnect false), selected or not; it is held still only unselected", () => {
    const page = { id: "p", options: { sbRole: "backdrop" } };
    const slate = capsOf({}, { selectedNodes: [] });
    expect(slate.capabilitiesOf(page)).toMatchObject({ canConnect: false, canMove: false });
    slate.selectedNodes = [page];
    expect(slate.capabilitiesOf(page)).toMatchObject({ canConnect: false, canMove: true });
    const glow = { id: "g", options: { sbRole: "background", sbPart: { section: "page", slot: "glow", index: 1 } } };
    expect(slate.capabilitiesOf(glow).canConnect).toBe(false);
    expect(slate.capabilitiesOf({ id: "n", options: { sbRole: "card" } }).canConnect).toBe(true);
  });

  it("a note it does not answer for, a hook that throws, and the host's own changes are free", () => {
    expect(capsOf({ nodeCapabilities: () => null }).capabilitiesOf({ id: "n" }).canEditText).toBe(true);
    expect(capsOf({ nodeCapabilities: () => { throw new Error("x"); } }).capabilitiesOf({ id: "n" }).canEditText).toBe(true);
    const authority = capsOf({ nodeCapabilities: () => ({ canEditText: false }) }, { _policyAuthority: 1 });
    expect(authority.capabilitiesOf({ id: "n" }).canEditText).toBe(true);
    expect(authority.isHostNarrowed({ id: "n" })).toBe(false);
  });

  it("the host's text pane is not asked for a note whose text it keeps", () => {
    const onTextPaneRequested = vi.fn();
    const node: any = Object.create(Node.prototype);
    Object.assign(node, {
      options: { text: "Kept" },
      slate: {
        options: { events: { onTextPaneRequested } },
        isReadOnly: () => false,
        isCommentOnly: () => false,
        governanceOf: () => null,
        capabilitiesOf: () => ({ canEditText: false }),
      },
    });
    node.requestTextPane();
    expect(onTextPaneRequested).not.toHaveBeenCalled();
    node.slate.capabilitiesOf = () => ({ canEditText: true });
    node.requestTextPane();
    expect(onTextPaneRequested).toHaveBeenCalledTimes(1);
  });
});

describe("events.followLinkOnClick: a plain click opens the note's link", () => {
  const linked = (hook: unknown, link: any = { show: true, type: "url", data: "https://app.example/canvas/abc" }) => {
    const node: any = Object.create(Node.prototype);
    Object.assign(node, { options: { link }, slate: { options: { events: { followLinkOnClick: hook } } }, editor: { isInlineEditing: () => false } });
    return node;
  };

  it("when the host says so; Shift, Cmd and Ctrl still select", () => {
    const hook = vi.fn(() => true);
    const node = linked(hook);
    expect(node.followsLinkOnClick({})).toBe(true);
    expect(hook.mock.calls[0][1]).toMatchObject({ data: "https://app.example/canvas/abc" });
    expect(node.followsLinkOnClick({ shiftKey: true })).toBe(false);
    expect(node.followsLinkOnClick({ metaKey: true })).toBe(false);
    expect(node.followsLinkOnClick({ ctrlKey: true })).toBe(false);
  });

  it("never without a hook, without a link, or when the hook says no or throws", () => {
    expect(linked(undefined).followsLinkOnClick({})).toBe(false);
    expect(linked(() => true, { show: false, data: "x" }).followsLinkOnClick({})).toBe(false);
    expect(linked(() => false).followsLinkOnClick({})).toBe(false);
    expect(linked(() => { throw new Error("x"); }).followsLinkOnClick({})).toBe(false);
  });
});

describe("textOffset and textLines: note keys an operation may set", () => {
  const stored = () => ({
    _id: "s1",
    shareId: "share",
    options: { name: "Demo", containerStyle: { backgroundColor: "#ffffff" } },
    nodes: [{ options: { id: "a", text: "Title\nAs of\nAbout", shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 300, height: 120 }, relationships: { associations: [] as any[] } }],
  });
  const plan = (...operations: any[]) => ({ message: "Done.", operations });
  const styles = [{ fontSize: 28, weight: "bold", color: "#0f172a" }, null, { fontSize: 12 }];

  it("are stored where the note reads them, and taken away again", () => {
    const set = applyPlanToJSON(stored(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { textOffset: { x: 0, y: 24 }, textLines: styles } }));
    const options = set.slate.nodes[0].options;
    expect(options.textOffset).toEqual({ x: 0, y: 24 });
    expect(options.textLines).toEqual(styles);
    const cleared = applyPlanToJSON(set.slate, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { textOffset: { x: 0, y: 0 }, textLines: [] } }));
    expect(cleared.slate.nodes[0].options.textOffset).toBeUndefined();
    expect(cleared.slate.nodes[0].options.textLines).toBeUndefined();
  });

  it("a paragraph style is checked", () => {
    const bad = (textLines: unknown) => validatePlan(plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { textLines } }));
    expect(bad(styles).valid).toBe(true);
    expect(bad([{ fontSize: 0 }]).valid).toBe(false);
    expect(bad([{ size: 12 }]).valid).toBe(false);
    expect(bad([{ weight: "heavy" }]).valid).toBe(false);
    expect(bad([{ color: "url(javascript:x)" }]).valid).toBe(false);
    expect(bad("big").valid).toBe(false);
    expect(bad(Array.from({ length: 51 }, () => null)).valid).toBe(false);
  });

  it("the live canvas gets them in its text package", () => {
    const s = stored();
    const nodes = s.nodes.map((n) => ({ id: n.options.id, options: { ...n.options }, relationships: { associations: [] } }));
    const invoke = vi.fn();
    const live: any = { options: { ...s.options }, nodes: { allNodes: nodes, one: (id: string) => nodes.find((n) => n.id === id) }, collab: { invoke, send: vi.fn() } };
    applySlateOperations(live, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { textOffset: { x: 0, y: 24 }, textLines: styles } }));
    const packages = invoke.mock.calls.flatMap((call: any[]) => call[0]);
    expect(packages).toContainEqual({ type: "onNodeTextChanged", data: { id: "a", textOffset: { x: 0, y: 24 }, textLines: styles } });
  });
});

describe("textLines draws one note with a title above smaller lines", () => {
  it("each drawn line takes its paragraph's size, colour and weight, spaced by its own size", () => {
    const draw = SVG().addTo(document.body).size(600, 400);
    const self: any = Object.create(Node.prototype);
    Object.assign(self, {
      options: { width: 400, height: 200, fontSize: 16, fontFamily: "sans-serif", text: "System context\nAs of repo @ abc", textLines: [{ fontSize: 28, weight: "bold", color: "#0f172a" }, { fontSize: 14, color: "#475569" }] },
      _lineParas: null,
      _textExtraHeight: null,
    });
    self.textElement = draw.text("");
    self.isCustomShape = () => false;
    self.renderWrappedText(self.options.text);
    const spans = Array.from(self.textElement.node.querySelectorAll("tspan")) as Element[];
    expect(spans.map((s) => s.textContent)).toEqual(["System context", "As of repo @ abc"]);
    expect(spans[0].getAttribute("font-size")).toBe("28");
    expect(spans[0].getAttribute("font-weight")).toBe("bold");
    expect(spans[0].getAttribute("fill")).toBe("#0f172a");
    expect(spans[1].getAttribute("font-size")).toBe("14");
    expect(spans[1].getAttribute("fill")).toBe("#475569");
    // centred text: each line placed by its middle, so the step is half of each line
    expect(Number(spans[1].getAttribute("dy"))).toBeCloseTo(0.65 * 28 + 0.65 * 14, 1);
    expect(self._textExtraHeight).toBeCloseTo(0.65 * 28 + 0.65 * 14, 1);
    // top-aligned text hangs each line from its top: the step clears the whole line above
    self.options.textYAlign = "top";
    self.renderWrappedText(self.options.text);
    const hung = Array.from(self.textElement.node.querySelectorAll("tspan")) as Element[];
    expect(Number(hung[1].getAttribute("dy"))).toBeCloseTo(1.2 * 28 + 0.1 * 14, 1);
    expect(Number(hung[1].getAttribute("dy"))).toBeGreaterThan(28);
    // bottom-aligned text sits on the alphabetic baseline: descent above, ascent below
    self.options.textYAlign = "bottom";
    self.renderWrappedText(self.options.text);
    const sat = Array.from(self.textElement.node.querySelectorAll("tspan")) as Element[];
    expect(Number(sat[1].getAttribute("dy"))).toBeCloseTo(0.35 * 28 + 0.95 * 14, 1);
  });

  it("keeps its spacing when SVG.js lays the lines out again (setting the text's x, as centerText does)", () => {
    const draw = SVG().addTo(document.body).size(600, 400);
    const self: any = Object.create(Node.prototype);
    Object.assign(self, {
      options: { width: 400, height: 200, fontSize: 16, textYAlign: "top", text: "Title\nAs of", textLines: [{ fontSize: 28 }, { fontSize: 14 }] },
      _lineParas: null,
      _textExtraHeight: null,
    });
    self.textElement = draw.text("");
    self.isCustomShape = () => false;
    self.textElement.on("rebuild", () => self.applyLineStyles());
    self.renderWrappedText(self.options.text);
    self.textElement.attr({ x: 12, y: 20 });
    const spans = Array.from(self.textElement.node.querySelectorAll("tspan")) as Element[];
    expect(Number(spans[1].getAttribute("dy"))).toBeCloseTo(1.2 * 28 + 0.1 * 14, 1);
  });

  it("a note without textLines draws as before", () => {
    const draw = SVG().addTo(document.body).size(600, 400);
    const self: any = Object.create(Node.prototype);
    Object.assign(self, { options: { width: 400, height: 200, fontSize: 16, text: "One\nTwo" }, _lineParas: null, _textExtraHeight: null });
    self.textElement = draw.text("");
    self.isCustomShape = () => false;
    self.renderWrappedText("One\nTwo");
    const spans = Array.from(self.textElement.node.querySelectorAll("tspan")) as Element[];
    expect(spans.every((s) => !s.getAttribute("font-size") && !s.getAttribute("fill"))).toBe(true);
    expect(self._textExtraHeight).toBe(null);
  });
});
