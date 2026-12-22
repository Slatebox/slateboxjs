// A secondary press never drags (Node.ts makeDraggable, ResizeRotate, the line-end handles, MultiSelection). The
// pointerdown guard keeps a secondary press from selecting a note or counting toward a double click, but svg.draggable
// starts its drag on its own mousedown: a Mac's Control-press-drag (button 0 with ctrlKey) moved the note and selected
// it, and a right-press-drag reaches the same path whenever the plugin's own button test lets it through. The drag is
// now cancelled in beforedrag. Control-drag elsewhere is a primary drag that adds the note to the selection.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { SVG } from "@svgdotjs/svg.js";
import { createHandle } from "../../src/vendor/svg-connectable/utils/handles.js";
import { setupClickHandlers } from "../../src/vendor/svg-connectable/utils/interactions.js";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
const realPlatform = Object.getOwnPropertyDescriptor(window.navigator, "platform");
function setPlatform(value: string) {
  Object.defineProperty(window.navigator, "platform", { configurable: true, get: () => value });
}
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterEach(() => {
  if (realPlatform) Object.defineProperty(window.navigator, "platform", realPlatform);
  else delete (window.navigator as any).platform;
  document.body.innerHTML = "";
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

let slate: Slate | null = null;
const host = () => document.body;
afterEach(() => {
  try {
    slate?.destroy();
  } catch {}
  slate = null;
});

async function note() {
  const host = document.createElement("div");
  document.body.appendChild(host);
  slate = new Slate(host, {} as any);
  const node: any = slate.addNode({ id: "A", x: 100, y: 100, width: 160, height: 80, text: "Note" } as any);
  await node.ready;
  const select = vi.spyOn(slate, "selectNodes");
  return { node, select };
}

type Press = { button?: number; buttons?: number; ctrlKey?: boolean };

/** A mouse press on the note, a 100 px move, and the release, as the browser sends them. */
function pressDrag(node: any, init: Press = {}) {
  const button = init.button ?? 0;
  const buttons = init.buttons ?? (button === 2 ? 2 : button === 1 ? 4 : 1);
  const base = { bubbles: true, cancelable: true, ctrlKey: !!init.ctrlKey, button };
  const down = new MouseEvent("mousedown", { ...base, buttons, clientX: 150, clientY: 140 });
  // svg.draggable reads the legacy `which` (1 left, 2 middle, 3 right).
  Object.defineProperty(down, "which", { value: button + 1 });
  const target = node.svgGroup.node;
  const pointer = new MouseEvent("pointerdown", { ...base, buttons, clientX: 150, clientY: 140 });
  Object.defineProperty(pointer, "pointerType", { value: "mouse" });
  target.dispatchEvent(pointer);
  target.dispatchEvent(down);
  window.dispatchEvent(new MouseEvent("mousemove", { ...base, buttons, clientX: 200, clientY: 140 }));
  window.dispatchEvent(new MouseEvent("mousemove", { ...base, buttons, clientX: 250, clientY: 140 }));
  window.dispatchEvent(new MouseEvent("mouseup", { ...base, buttons: 0, clientX: 250, clientY: 140 }));
  return down;
}

const transformX = (node: any) => node.svgGroup.transform().translateX || 0;

describe("a note pressed and dragged with a secondary press", () => {
  it("a plain press-drag moves the note and selects it (the control case)", async () => {
    setPlatform("MacIntel");
    const { node, select } = await note();
    const before = transformX(node);
    pressDrag(node);
    expect(transformX(node)).not.toBe(before);
    expect(select).toHaveBeenCalledWith([node], expect.anything());
  });

  it("on a Mac, a Control-press-drag neither moves the note nor selects it", async () => {
    setPlatform("MacIntel");
    const { node, select } = await note();
    const before = transformX(node);
    const down = pressDrag(node, { ctrlKey: true });
    expect(transformX(node)).toBe(before);
    expect(node.options.x).toBe(100);
    expect(select).not.toHaveBeenCalled();
    expect(down.defaultPrevented).toBe(true);
  });

  it("on Windows and Linux, a Control-press-drag still moves the note and adds it to the selection", async () => {
    for (const platform of ["Win32", "Linux x86_64"]) {
      setPlatform(platform);
      const { node, select } = await note();
      const before = transformX(node);
      pressDrag(node, { ctrlKey: true });
      expect(transformX(node)).not.toBe(before);
      expect(select).toHaveBeenCalledWith([node], true);
      slate?.destroy();
      slate = null;
    }
  });

  it("a right-press-drag neither moves the note nor selects it, even when the plugin's own button test lets it through", async () => {
    setPlatform("Win32");
    const { node, select } = await note();
    const before = transformX(node);
    // buttons 0 on the press: svg.draggable's `which !== 1 && buttons !== 0` test passes it on to beforedrag.
    pressDrag(node, { button: 2, buttons: 0 });
    expect(transformX(node)).toBe(before);
    expect(select).not.toHaveBeenCalled();
  });

  it("a right-press still opens the context menu and selects the note", async () => {
    setPlatform("MacIntel");
    const { node, select } = await note();
    pressDrag(node, { button: 2, buttons: 0 });
    const menu = new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2, clientX: 150, clientY: 140 });
    node.svgGroup.node.dispatchEvent(menu);
    expect(menu.defaultPrevented).toBe(true);
    expect(select).toHaveBeenCalledWith([node], false);
    expect(document.querySelector(".sb-context-menu")).not.toBeNull();
  });
});

describe("a line pressed with a secondary press", () => {
  function line() {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const container = SVG().addTo(host);
    const onLineClick = vi.fn();
    const con: any = { showHandles: true, container, handleHitRadius: 10, handleStroke: "#333", source: {}, target: {}, onLineClick };
    return { con, onLineClick };
  }

  /** A press and release in place on an element: what svg.draggable and the line's click test listen to. */
  function pressRelease(el: Element, init: Press = {}) {
    const button = init.button ?? 0;
    const base = { bubbles: true, cancelable: true, ctrlKey: !!init.ctrlKey, button, clientX: 50, clientY: 50 };
    const down = new MouseEvent("mousedown", { ...base, buttons: init.buttons ?? 1 });
    Object.defineProperty(down, "which", { value: button + 1 });
    el.dispatchEvent(down);
    const up = new MouseEvent("mouseup", { ...base, buttons: 0 });
    el.dispatchEvent(up);
    window.dispatchEvent(new MouseEvent("mouseup", { ...base, buttons: 0 }));
  }

  it("an end's handle starts no drag on a Mac's Control-press or a right press; a plain press still does", () => {
    setPlatform("MacIntel");
    const { con, onLineClick } = line();
    const handle = createHandle(con, true, [50, 50]);
    const started = vi.fn();
    handle.element.on("dragstart", started);
    pressRelease(handle.element.node, { ctrlKey: true });
    pressRelease(handle.element.node, { button: 2, buttons: 0 });
    expect(started).not.toHaveBeenCalled();
    expect(onLineClick).not.toHaveBeenCalled();
    pressRelease(handle.element.node);
    expect(started).toHaveBeenCalledTimes(1);
    expect(onLineClick).toHaveBeenCalledTimes(1);
  });

  it("on Windows and Linux, a Control-press on an end's handle still starts its drag", () => {
    setPlatform("Win32");
    const { con } = line();
    const handle = createHandle(con, true, [50, 50]);
    const started = vi.fn();
    handle.element.on("dragstart", started);
    pressRelease(handle.element.node, { ctrlKey: true });
    expect(started).toHaveBeenCalledTimes(1);
  });

  it("a secondary press on the line itself is not a click on it", () => {
    setPlatform("MacIntel");
    const { con, onLineClick } = line();
    con.hitArea = con.container.path("M0 0 L100 100");
    con.connector = con.container.path("M0 0 L100 100");
    setupClickHandlers(con, {});
    pressRelease(con.hitArea.node, { ctrlKey: true });
    pressRelease(con.hitArea.node, { button: 2, buttons: 2 });
    expect(onLineClick).not.toHaveBeenCalled();
    pressRelease(con.hitArea.node);
    expect(onLineClick).toHaveBeenCalledTimes(1);
  });

  // Edges E9 (2026-12-14): after the secondary press stopped counting as a click, a right-click or a Mac's
  // Control-click on a line showed only the browser's own menu, and the line's options lost their path. The
  // context menu on a line now shows its cog, as a click does; the press itself still never drags or clicks.
  it("the context menu on the line (its hit area or the line itself) asks for its cog and keeps the browser's menu away", () => {
    setPlatform("MacIntel");
    const { con, onLineClick } = line();
    onLineClick.mockReturnValue(true);
    con.hitArea = con.container.path("M0 0 L100 100");
    con.connector = con.container.path("M0 0 L100 100");
    setupClickHandlers(con, {});
    // the press itself is no click on the line
    pressRelease(con.hitArea.node, { ctrlKey: true });
    expect(onLineClick).not.toHaveBeenCalled();
    for (const el of [con.hitArea.node, con.connector.node]) {
      const menu = new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 0, ctrlKey: true, clientX: 50, clientY: 50 });
      el.dispatchEvent(menu);
      expect(menu.defaultPrevented).toBe(true);
    }
    expect(onLineClick).toHaveBeenCalledTimes(2);
    // a line that does not take it (a read-only slate) leaves the browser's menu
    onLineClick.mockReturnValue(false);
    const menu = new MouseEvent("contextmenu", { bubbles: true, cancelable: true, button: 2 });
    con.hitArea.node.dispatchEvent(menu);
    expect(onLineClick).toHaveBeenCalledTimes(3);
    expect(menu.defaultPrevented).toBe(false);
  });
});

describe("a line on a slate, opened by its context menu", () => {
  async function linked(options: any = {}) {
    const host = document.createElement("div");
    document.body.appendChild(host);
    slate = new Slate(host, options);
    const a: any = slate.addNode({ id: "A", x: 100, y: 100, width: 160, height: 80, text: "A" } as any);
    const b: any = slate.addNode({ id: "B", x: 500, y: 100, width: 160, height: 80, text: "B" } as any);
    await Promise.all([a.ready, b.ready]);
    a.relationships.addAssociation(b, { id: "A->B" });
    const connection: any = [...a.connector.connections.values()].find((c: any) => c.source === a);
    expect(connection?.connectable?.hitArea).toBeTruthy();
    const selected = vi.spyOn(slate as any, "setSelectedLine");
    return { a, b, con: connection.connectable, selected };
  }
  const fire = (el: Element, type: string, init: any = {}) => {
    const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: 300, clientY: 140, ...init });
    Object.defineProperty(event, "which", { value: (init.button ?? 0) + 1 });
    el.dispatchEvent(event);
    return event;
  };

  it("a Mac's Control-press-drag on the line neither moves nor selects it; its context menu then shows the cog", async () => {
    setPlatform("MacIntel");
    const { a, b, con, selected } = await linked();
    const path = con.connector.node.getAttribute("d");
    const el = con.hitArea.node;
    fire(el, "mousedown", { ctrlKey: true, buttons: 1 });
    window.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, ctrlKey: true, buttons: 1, clientX: 380, clientY: 220 }));
    fire(el, "mouseup", { ctrlKey: true, buttons: 0, clientX: 380, clientY: 220 });
    window.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, ctrlKey: true, buttons: 0, clientX: 380, clientY: 220 }));
    expect(con.connector.node.getAttribute("d")).toBe(path);
    expect([a.options.x, a.options.y, b.options.x, b.options.y]).toEqual([100, 100, 500, 100]);
    expect(selected).not.toHaveBeenCalled();
    expect((slate as any)._activeLineCog).toBeFalsy();
    const menu = fire(el, "contextmenu", { ctrlKey: true });
    expect(menu.defaultPrevented).toBe(true);
    expect(selected).toHaveBeenCalledTimes(1);
    expect(selected.mock.calls[0][0]).toBe(a);
    expect(host().querySelector(".line-cog")).not.toBeNull();
    // the note menu is the notes' own: none opens over a line
    expect(document.querySelector(".sb-context-menu")).toBeNull();
    expect(con.connector.node.getAttribute("d")).toBe(path);
  });

  it("a right-click on the line shows its cog with the host's settings button", async () => {
    setPlatform("Win32");
    const onLineMenuRequested = vi.fn();
    const { con, selected } = await linked({ events: { onLineMenuRequested } });
    const menu = fire(con.connector.node, "contextmenu", { button: 2 });
    expect(menu.defaultPrevented).toBe(true);
    expect(selected).toHaveBeenCalledTimes(1);
    // (a pill's buttons are fetched with the first one: core/toolPill.ts)
    await vi.waitFor(() => expect(host().querySelector(".line-cog .line-tool-cog")).not.toBeNull());
  });

  it("on a read-only slate the line keeps the browser's own menu and is not selected", async () => {
    setPlatform("MacIntel");
    const { con, selected } = await linked();
    vi.spyOn(slate as any, "isReadOnly").mockReturnValue(true);
    const menu = fire(con.hitArea.node, "contextmenu", { button: 2 });
    expect(menu.defaultPrevented).toBe(false);
    expect(selected).not.toHaveBeenCalled();
  });
});

describe("a plug and the group rotate knob pressed with a secondary press", () => {
  function pointer(type: string, init: Press & { clientX?: number } = {}) {
    const event = new MouseEvent(type, {
      bubbles: true,
      cancelable: true,
      button: init.button ?? 0,
      buttons: init.buttons ?? 1,
      ctrlKey: !!init.ctrlKey,
      clientX: init.clientX ?? 150,
      clientY: 140,
    });
    Object.defineProperty(event, "pointerType", { value: "mouse" });
    Object.defineProperty(event, "pointerId", { value: 1 });
    return event;
  }

  it("a plug draws no line on a Mac's Control-press-drag or a right-press-drag; a plain press-drag still does", async () => {
    setPlatform("MacIntel");
    const { node } = await note();
    const connect = vi.spyOn(node, "startConnectDrag").mockImplementation(() => {});
    const drag = (init: Press) => {
      node.beginPlugGesture(pointer("pointerdown", init), {} as any);
      window.dispatchEvent(pointer("pointermove", { ...init, clientX: 250 }));
      window.dispatchEvent(pointer("pointerup", { ...init, buttons: 0, clientX: 250 }));
    };
    drag({ ctrlKey: true });
    drag({ button: 2, buttons: 2 });
    expect(connect).not.toHaveBeenCalled();
    drag({});
    expect(connect).toHaveBeenCalledTimes(1);
  });

  it("the group rotate knob takes no Mac Control-press or right press; a plain press still takes it", async () => {
    setPlatform("MacIntel");
    const host = document.createElement("div");
    document.body.appendChild(host);
    slate = new Slate(host, {} as any);
    const a: any = slate.addNode({ id: "A", x: 100, y: 100, width: 160, height: 80, text: "A" } as any);
    const b: any = slate.addNode({ id: "B", x: 400, y: 100, width: 160, height: 80, text: "B" } as any);
    await Promise.all([a.ready, b.ready]);
    slate.selectNodes([a, b], false);
    const knob = host.querySelector(".slatebox-group-rotate");
    expect(knob).not.toBeNull();
    const press = (init: Press) => {
      const event = pointer("pointerdown", init);
      knob!.dispatchEvent(event);
      window.dispatchEvent(pointer("pointerup", { ...init, buttons: 0 }));
      return event.defaultPrevented;
    };
    // jsdom has no screen matrix; the knob's pivot reads one.
    const hadCTM = Object.prototype.hasOwnProperty.call(proto, "getScreenCTM");
    const realCTM = proto.getScreenCTM;
    proto.getScreenCTM = () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
    try {
      expect(press({ ctrlKey: true })).toBe(false);
      expect(press({ button: 2, buttons: 2 })).toBe(false);
      expect(press({})).toBe(true);
    } finally {
      if (hadCTM) proto.getScreenCTM = realCTM;
      else delete proto.getScreenCTM;
    }
  });
});
