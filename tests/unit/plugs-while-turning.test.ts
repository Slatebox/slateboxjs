// The four dots round a note stand on the slate, not in the note: they are away while it is turned or sized, by hand, by
// the keyboard or by somebody else, and come back round it where it rests, where they would show anyway. How that looks
// on the screen is in tests/e2e/rotate-hides-plugs.spec.ts.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { straighten } from "../../src/core/turning";

const proto = (window as any).Element.prototype;
const real = { getBBox: proto.getBBox, getScreenCTM: proto.getScreenCTM };
let slates: Slate[] = [];
beforeEach(() => {
  for (const how of ["log", "warn", "error"] as const) vi.spyOn(console, how).mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 60 });
  proto.getScreenCTM = () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
});
afterEach(() => {
  for (const s of slates) s.destroy();
  slates = [];
  document.body.innerHTML = "";
});
afterAll(() => {
  for (const [k, f] of Object.entries(real)) f ? (proto[k] = f) : delete proto[k];
});

async function board(select: string[] = ["A"]) {
  const host = document.createElement("div");
  document.body.appendChild(host);
  const slate: any = new Slate(host, {} as any);
  slates.push(slate);
  const nodes: any = {};
  for (const [id, x, y] of [["A", 100, 100], ["B", 300, 100], ["C", 100, 400]] as const) {
    nodes[id] = slate.addNode({ id, x, y, width: 100, height: 60, text: id, rotate: { rotationAngle: 0 } } as any);
    await nodes[id].ready;
  }
  slate.selectNodes(select.map((id) => nodes[id]));
  await wait(40);
  return { slate, nodes, A: nodes.A, B: nodes.B };
}
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Whether the note's dots are in sight. */
const shows = (n: any) => {
  const { container } = n.connectionHandles;
  const { display } = container?.node.style ?? {};
  const seen = !!container && display !== "none" && container.node.getAttribute("transform") !== "scale(0)";
  expect(seen).toBe(!!container && n.isConnectionHandlesEnabled());
  return seen;
};
const mouse = (type: string) => new MouseEvent(type, { bubbles: true, cancelable: true, clientX: 210, clientY: 90 });
const press = (n: any, type = "rot") => n.resizeRotate.target.fire("beforeresize", { handler: {}, event: { type, detail: { event: mouse("mousedown") } } });
const frame = (n: any, angle = 10, eventType = "rot") => n.resizeRotate.target.fire("resize", { eventType, angle, box: { x: 0, y: 0, width: 140, height: 90 }, event: mouse("mousemove") });
const letGo = async () => {
  window.dispatchEvent(mouse("mouseup"));
  await wait(20);
};
const hover = (n: any, on = true) => n.svgGroup.node.dispatchEvent(new MouseEvent(on ? "mouseenter" : "mouseleave"));

describe("a note's dots while it moves by hand", () => {
  for (const [what, eventType] of [["turned", "rot"], ["sized", "rb"]] as const)
    it(`${what}: there through a press, away from the first real move on, back when it is let go`, async () => {
      const { slate, A } = await board();
      expect(shows(A)).toBe(true);
      expect(A._nodeCog).toBeTruthy();
      press(A, eventType);
      expect(shows(A)).toBe(true);
      await letGo();
      expect(shows(A)).toBe(true);
      press(A, eventType);
      frame(A, 10, eventType);
      expect(shows(A)).toBe(false);
      expect(A._nodeCog).toBeFalsy();
      // The selection drawn again meanwhile, and the pointer on the note, bring nothing back.
      slate.updateSelectionResizeRotate();
      hover(A);
      expect(shows(A)).toBe(false);
      expect(A._nodeCog).toBeFalsy();
      frame(A, 10, eventType);
      await letGo();
      expect(shows(A)).toBe(true);
      expect(A._nodeCog).toBeTruthy();
      expect(slate._moving).toBeNull();
    });

  it("no note the pointer crosses shows its dots until the turn is over", async () => {
    const { A, B } = await board();
    hover(B);
    expect(shows(B)).toBe(true);
    press(A);
    frame(A);
    expect(shows(B)).toBe(false);
    hover(B, false);
    hover(B);
    expect(shows(B)).toBe(false);
    await letGo();
    expect(shows(B)).toBe(false);
    hover(B);
    expect(shows(B)).toBe(true);
  });

  it("not for a note deselected, deleted or locked meanwhile, nor beside another chosen one's", async () => {
    let { slate, A, B } = await board();
    press(A);
    frame(A);
    slate.selectNodes([]);
    await letGo();
    expect(shows(A)).toBe(false);
    // (nothing of the selection is left: the hover lets its dots go again)
    hover(A);
    expect(shows(A)).toBe(true);
    hover(A, false);
    await wait(260);
    expect(shows(A)).toBe(false);

    slate.selectNodes([A]);
    press(A);
    frame(A);
    slate.selectNodes([B]);
    await letGo();
    expect([shows(A), shows(B)]).toEqual([false, true]);

    slate.selectNodes([A]);
    press(A);
    frame(A);
    A.options.isLocked = true;
    await letGo();
    expect(shows(A)).toBe(false);
    A.options.isLocked = false;

    slate.selectNodes([A]);
    press(A);
    frame(A);
    slate.nodes.remove("A");
    await letGo();
    expect(slate._moving).toBeNull();
    expect(slate.canvas.node.querySelectorAll(".connection-handle-top").length).toBe(1); // B's own
  });
});

describe("a note's dots while it turns on its own", () => {
  it("to an angle somebody else set: away until it is there, once", async () => {
    const { slate, A } = await board();
    slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "A", rotate: { rotationAngle: 40 } } });
    expect(shows(A)).toBe(false);
    await wait(120);
    slate.updateSelectionResizeRotate();
    hover(A);
    expect(shows(A)).toBe(false);
    expect(A._nodeCog).toBeFalsy();
    await wait(480);
    expect(shows(A)).toBe(true);
    expect(A._nodeCog).toBeTruthy();
  });

  it("deselected on the way: not back, and nothing of the selection is left", async () => {
    const { slate, A } = await board();
    slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "A", rotate: { rotationAngle: 40 } } });
    await wait(60);
    slate.selectNodes([]);
    await wait(520);
    expect(shows(A)).toBe(false);
    hover(A);
    expect(shows(A)).toBe(true);
    hover(A, false);
    await wait(260);
    expect(shows(A)).toBe(false);
  });

  it("under the pointer: back if the pointer is still on it, else not", async () => {
    const { slate, B } = await board([]);
    const turned = (deg: number) => slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "B", rotate: { rotationAngle: deg } } });
    hover(B);
    turned(40);
    expect(shows(B)).toBe(false);
    await wait(560);
    expect(shows(B)).toBe(true);
    turned(80);
    hover(B, false);
    await wait(700);
    expect(shows(B)).toBe(false);
  });

  it("straightened by two clicks", async () => {
    const { slate, A, B } = await board();
    A.setRotation(30);
    await wait(40);
    expect(straighten(slate, [A])).toBe(true);
    expect(shows(A)).toBe(false);
    hover(B);
    expect(shows(B)).toBe(false);
    await wait(460);
    expect(shows(A)).toBe(true);
    expect(slate._moving).toBeNull();
    // A hand that takes it over on the way keeps them away until it lets go.
    A.setRotation(30);
    await wait(40);
    straighten(slate, [A]);
    press(A);
    frame(A);
    await wait(460);
    expect(shows(A)).toBe(false);
    await letGo();
    expect(shows(A)).toBe(true);
  });

  for (const [how, set] of [
    ["another turn", (slate: any) => slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "A", rotate: { rotationAngle: 40 } } })],
    ["an angle set at once", (_: any, A: any) => A.setRotation(15)],
  ] as const)
    it(`straightened, and somebody else takes it over on the way (${how}): back when that has ended`, async () => {
      const { slate, A } = await board();
      A.setRotation(30);
      await wait(40);
      straighten(slate, [A]);
      await wait(50);
      set(slate, A);
      await wait(760);
      expect(A.getRotation()).toBe(how === "another turn" ? 40 : 15);
      expect(shows(A)).toBe(true);
      expect(slate._moving).toBeNull();
    });

  it("the keyboard keeps its place on a dot", async () => {
    const { slate, A } = await board();
    const dot = A.connectionHandles.right.node;
    dot.focus();
    expect(document.activeElement).toBe(dot);
    slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "A", rotate: { rotationAngle: 40 } } });
    expect(shows(A)).toBe(false);
    expect(A.connectionHandles.container.node.style.display).not.toBe("none");
    expect(A.connectionHandles.container.node.getAttribute("transform")).toBe("scale(0)");
    await wait(560);
    expect(shows(A)).toBe(true);
    expect(A.connectionHandles.container.node.getAttribute("transform")).toBeNull();
    expect(document.activeElement).toBe(dot);
  });
});

describe("a note's dots while the keyboard turns it", () => {
  it("one press takes them along, a held key puts them away until it is let go", async () => {
    const { slate, A } = await board();
    const knob = A.resizeRotate.knobElement();
    const key = (type: string, repeat = false) => knob.dispatchEvent(new KeyboardEvent(type, { key: "ArrowRight", repeat, bubbles: true, cancelable: true }));
    key("keydown");
    expect(A.options.rotate.rotationAngle).toBe(1);
    expect(shows(A)).toBe(true);
    key("keyup");
    expect(shows(A)).toBe(true);
    key("keydown");
    key("keydown", true);
    key("keydown", true);
    expect(shows(A)).toBe(false);
    key("keyup");
    expect(A.options.rotate.rotationAngle).toBe(4);
    expect(shows(A)).toBe(true);
    expect(slate._moving).toBeNull();
  });
});
