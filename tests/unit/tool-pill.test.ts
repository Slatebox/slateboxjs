// The buttons of the pill over a selected note or line come on demand (core/toolPill.ts): the pill itself is there at once,
// to be moved, left out of an export or taken away, whether its buttons have arrived or not.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import type { PillTool } from "../../src/core/toolPill";

const proto = (window as any).Element.prototype, realBBox = Object.getOwnPropertyDescriptor(proto, "getBBox");
let canvas: any, toolPill: typeof import("../../src/core/toolPill")["toolPill"], arrive: () => void, fail: (why: Error) => void;

beforeEach(async () => {
  vi.resetModules();
  proto.getBBox = () => ({ x: 0, y: 0, width: 10, height: 10 });
  const gate = new Promise<void>((done, failed) => { arrive = done; fail = failed; });
  vi.doMock("../../src/core/toolPillButtons", async (real) => { await gate; return await real(); });
  ({ toolPill } = await import("../../src/core/toolPill"));
  canvas = SVG().addTo(document.body.appendChild(document.createElement("div")));
});
afterEach(() => {
  vi.doUnmock("../../src/core/toolPillButtons");
  document.body.innerHTML = "";
  if (realBBox) Object.defineProperty(proto, "getBBox", realBBox); else delete proto.getBBox;
});

const tools = (): PillTool[] => [{ key: "delete", color: "#e5484d", onClick: vi.fn() }, { key: "plug", color: "#5b6472", onPress: vi.fn() }];
const keys = () => [...document.querySelectorAll("[class*='-tool-']")].map((el) => el.getAttribute("class"));

it("is on the canvas at once, and has its buttons when their code is here; the next has them at once", async () => {
  const own = tools(), bar = toolPill(canvas, "node", 100, 50, own);
  expect(bar.node.isConnected && bar.hasClass("node-cog") && bar.hasClass("node-toolbar")).toBe(true);
  expect(keys()).toEqual([]);
  arrive();
  await vi.waitFor(() => expect(keys()).toEqual(["node-tool-delete", "node-tool-plug"]));
  const press = (key: string, type: string) => document.querySelector(".node-tool-" + key)!.dispatchEvent(new MouseEvent(type, { bubbles: true }));
  press("delete", "mousedown"); press("delete", "click"); press("plug", "mousedown");
  expect(own[0].onClick).toHaveBeenCalledTimes(1);
  expect(own[1].onPress).toHaveBeenCalledTimes(1);
  bar.remove();
  toolPill(canvas, "line", 100, 50, tools());
  expect(keys()).toEqual(["line-tool-delete", "line-tool-plug"]);
});

it("does not come back when it was taken away before its buttons arrived", async () => {
  const first = toolPill(canvas, "node", 100, 50, tools());
  first.remove();
  toolPill(canvas, "line", 100, 50, tools());
  arrive();
  await vi.waitFor(() => expect(keys()).toEqual(["line-tool-delete", "line-tool-plug"]));
  expect(document.querySelector(".node-cog")).toBeNull();
});

it("stays empty, and nothing fails, when its buttons can't be fetched", async () => {
  const bar = toolPill(canvas, "node", 100, 50, tools());
  fail(new Error("offline"));
  await new Promise((done) => setTimeout(done, 20));
  expect(bar.node.isConnected).toBe(true);
  expect(keys()).toEqual([]);
});
