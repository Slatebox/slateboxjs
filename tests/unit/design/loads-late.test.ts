// A slate with no page never loads the design part; one with a page does, and a plan that needs it is refused until then.
// This file never imports src/operations/index.ts or src/design/index.ts, which bring it at once, as they do for a server.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../../src/vendor/svg-connectable/svg.connectable.js";
import "../../../src/core/mainParts";
import { applyPlanToJSON, NODE_KEYS, readSlate, validatePlan } from "../../../src/operations/light";
import { designReady } from "../../../src/design/planKeys";
import { Slate } from "../../../src/core/Slate";

const note = (id: string, extra: any = {}) => ({ options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 120, height: 80, ...extra }, relationships: { associations: [] } });
const slate = (...nodes: any[]) => ({ options: { id: "s1", name: "S" }, nodes });
const proto = (window as any).Element.prototype;
/** The module as it is when nothing has loaded the design part yet. */
const link = async () => {
  vi.resetModules();
  const { designNow } = await import("../../../src/design/link");
  const { Slate: Fresh } = await import("../../../src/core/Slate");
  await import("../../../src/core/mainParts");
  return { designNow, Fresh };
};
const load = async (Kind: typeof Slate, json: any) => {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const live: any = new Kind(el, { id: "s1" } as any);
  await live.loadJSON(JSON.stringify(json), false, true);
  await live.whenBuilt?.();
  return live;
};

describe("the design part", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  });
  afterEach(() => {
    document.body.innerHTML = "";
    delete proto.getBBox;
  });

  it("a plan that names a page or a design is refused, never drawn without it, new or saved; then it is taken", async () => {
    const plan: any = { message: "x", operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes: { page: { w: 300, h: 200 } } }] };
    const plain: any = { message: "x", operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes: { text: "b" } }] };
    for (const replay of [false, true]) expect(validatePlan(structuredClone(plan), { replay }).errors.join(" ")).toMatch(/page needs the design part of the engine: await designReady\(plan\)/);
    expect(readSlate(slate(note("a", { pageId: "p" }))).nodes[0].design).toBeNull();
    // A plan without either waits for nothing.
    await designReady(plain);
    expect(validatePlan(plan).valid).toBe(false);
    expect(applyPlanToJSON(slate(note("a")), plain).slate.nodes[0].options.text).toBe("b");
    await designReady(plan);
    expect(applyPlanToJSON(slate(note("a")), plan).slate.nodes[0].options).toMatchObject({ width: 300, height: 200 });
    expect(NODE_KEYS.design.read({ pageId: "p" })).toEqual({ page: "p" });
  });

  it.each([
    ["no page", [note("a"), note("b", { pageName: "" })], false],
    ["a page", [note("a", { page: { v: 1, unit: "px", w: 120, h: 80 } })], true],
    ["a part of one", [note("a", { pageId: "p" })], true],
    ["a set", [note("a", { set: { v: 1 } })], true],
  ])("with %s on the slate", async (_, notes, loads) => {
    const { designNow, Fresh } = await link();
    const live = await load(Fresh as any, slate(...(notes as any[])));
    await vi.waitFor(() => expect(Boolean(designNow())).toBe(loads));
    await new Promise((done) => setTimeout(done, 30));
    expect(Boolean(designNow())).toBe(loads);
    // What draws pages comes with it, and only then.
    if (loads) await vi.waitFor(() => expect(live.pages).toBeTruthy());
    else expect(live.pages).toBeUndefined();
    live.destroy?.();
  });
});
