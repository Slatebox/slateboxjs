// The engine's trace lines (NODE_DEBUG, DRAG_DEBUG, CONNECTION_HANDLES_DEBUG, CONNECTOR_DEBUG...) printed about 50
// console lines in a short session. They now print only with the debug flag on (globalThis.SLATEBOX_DEBUG = true).
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { debugLog } from "../../src/core/debugLog";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
let log: ReturnType<typeof vi.spyOn>;
let slate: Slate | null = null;
beforeEach(() => {
  log = vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterEach(() => {
  delete (globalThis as any).SLATEBOX_DEBUG;
  try {
    slate?.destroy();
  } catch {}
  slate = null;
  document.body.innerHTML = "";
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

/** A short session: two notes, a line between them, a click and a drag on one, its plugs shown and hidden. */
async function session() {
  const host = document.createElement("div");
  document.body.appendChild(host);
  slate = new Slate(host, {} as any);
  const a: any = slate.addNode({ id: "A", x: 100, y: 100, width: 160, height: 80, text: "A" } as any);
  const b: any = slate.addNode({ id: "B", x: 400, y: 100, width: 160, height: 80, text: "B" } as any);
  await Promise.all([a.ready, b.ready]);
  a.connectors?.connectTo?.(b);
  const target = a.svgGroup.node;
  const base = { bubbles: true, cancelable: true, button: 0, buttons: 1 };
  const down = new MouseEvent("mousedown", { ...base, clientX: 150, clientY: 140 });
  Object.defineProperty(down, "which", { value: 1 });
  target.dispatchEvent(down);
  window.dispatchEvent(new MouseEvent("mousemove", { ...base, clientX: 250, clientY: 140 }));
  window.dispatchEvent(new MouseEvent("mouseup", { ...base, buttons: 0, clientX: 250, clientY: 140 }));
  a.showConnectionHandles?.();
  a.hideConnectionHandles?.();
  a.enableResizeRotate?.();
  a.disableResizeRotate?.();
}

describe("the engine's trace lines", () => {
  it("print nothing in a short session by default", async () => {
    await session();
    expect(log).not.toHaveBeenCalled();
  });

  it("print with the debug flag on", async () => {
    (globalThis as any).SLATEBOX_DEBUG = true;
    await session();
    const tags = new Set(log.mock.calls.map((call: unknown[]) => String(call[0]).split(":")[0]));
    expect(tags).toContain("DRAG_DEBUG");
    expect(tags).toContain("NODE_DEBUG");
    expect(tags).toContain("CONNECTOR_DEBUG");
  });

  it("debugLog passes its arguments through only when SLATEBOX_DEBUG is exactly true", () => {
    debugLog("X_DEBUG: off");
    (globalThis as any).SLATEBOX_DEBUG = "yes";
    debugLog("X_DEBUG: truthy is not on");
    expect(log).not.toHaveBeenCalled();
    (globalThis as any).SLATEBOX_DEBUG = true;
    debugLog("X_DEBUG: on", 1, { a: 2 });
    expect(log).toHaveBeenCalledWith("X_DEBUG: on", 1, { a: 2 });
  });
});
