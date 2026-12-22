// The 3D view's behavior (src/solid/view/view.ts) with the drawing left out: what the pointer and keys do, what is
// edited, what is told to others, how builds are gathered, and that no frame is drawn while nothing changes. The page in
// tests/harness/solid-view and tests/e2e/solid-view.spec.ts have the drawing itself.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fixture } from "../fixtures/solid/index.mjs";
import { note, slate as slateOf } from "../fixtures/solid/build.mjs";
import { createStubEngine, simpleModel, type StubEngine } from "../harness/solid-view/stubEngine";
import type { CameraState } from "../../src/solid/view/camera";
import type { Item, LineItem, Sticker } from "../../src/solid/view/scene";
import type { SolidEngine, SolidViewOptions, StoredSlate } from "../../src/solid/types";

const drawn = vi.hoisted(() => ({ scenes: [] as any[], fail: null as Error | null }));
vi.mock("../../src/solid/view/scene", () => ({
  SolidScene: class {
    canvas = document.createElement("canvas");
    items: Item[] = []; lines: LineItem[] = []; stickers: Sticker[] = []; states: CameraState[] = []; drawEdges = true; frames = 0; gone = false; ratio = 0; meshed = 0;
    constructor() { if (drawn.fail) throw drawn.fail; drawn.scenes.push(this); }
    setLook() {} sheet() {} shadowsChanged() {} setRibbons() {}
    setItems(items: Item[]) { this.items = items; this.meshed++; }
    moveItems(items = this.items) { this.items = items; }
    moveLines(lines: LineItem[]) { this.lines = lines; }
    setStickers(stickers: Sticker[]) { this.stickers = stickers; }
    resize(_: unknown, ratio: number) { this.ratio = ratio; }
    draw(s: CameraState) { this.frames++; this.states.push(s); }
    dispose() { this.gone = true; }
  },
}));
const { mountSolidView } = await import("../../src/solid/view");
const { View, ANGLES } = await import("../../src/solid/view/view");
const { project } = await import("../../src/solid/view/camera");

const SCREEN = { width: 1200, height: 800 };
let queue = new Map<number, FrameRequestCallback>(), ticket = 0, now = 1000, calm = false;
/** One frame, 16 ms on. → whether one was asked for */
const frame = (ms = 16) => { now += ms; const mine = [...queue.values()]; queue.clear(); mine.forEach((f) => f(now)); return mine.length > 0; };
const settle = async (most = 200) => { for (let i = 0; i < 12; i++) await Promise.resolve(); let n = 0; while (n < most && frame()) { n++; await Promise.resolve(); } for (let i = 0; i < 12; i++) await Promise.resolve(); return n; };

beforeEach(() => {
  queue = new Map(); drawn.scenes = []; drawn.fail = null; calm = false;
  vi.stubGlobal("requestAnimationFrame", (f: FrameRequestCallback) => { queue.set(++ticket, f); return ticket; });
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => queue.delete(id));
  vi.stubGlobal("matchMedia", () => ({ get matches() { return calm; }, addEventListener() {}, removeEventListener() {} }));
  vi.spyOn(performance, "now").mockImplementation(() => now);
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(SCREEN.width);
  vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(SCREEN.height);
});
afterEach(() => { document.body.innerHTML = ""; vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); });

const diagram = () => structuredClone(fixture("diagram").slate) as StoredSlate;
async function mount(more: Partial<SolidViewOptions> & { slate?: StoredSlate } = {}, engine: SolidEngine = createStubEngine(simpleModel)) {
  const host = document.createElement("div"), on = { onSelect: vi.fn(), onEdit: vi.fn(), onOpenIn2D: vi.fn(), onProblem: vi.fn(), onPointer: vi.fn(), onDrag: vi.fn(), onGhost: vi.fn() };
  document.body.append(host);
  const options = { slate: diagram(), engine, readOnly: false, phone: false, ...on, ...more } as SolidViewOptions, view = mountSolidView(host, options) as InstanceType<typeof View>;
  await settle();
  const scene = drawn.scenes[drawn.scenes.length - 1], root = host.querySelector(".sbv") as HTMLElement;
  /** The screen place of a slate point (y down) at a height. */
  const at = (x: number, y: number, z = 0) => project(view.camera, SCREEN, [x, -y, z]);
  const fire = (type: string, p: { x: number; y: number }, init: Record<string, any> = {}) => {
    const { pointerId = 1, pointerType = "mouse", on: target = root, ...rest } = init, event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: p.x, clientY: p.y, ...rest });
    Object.defineProperties(event, { pointerId: { value: pointerId }, pointerType: { value: pointerType }, timeStamp: { value: now } });
    target.dispatchEvent(event);
    return event;
  };
  const drag = (from: { x: number; y: number }, to: { x: number; y: number }, init = {}) => { fire("pointerdown", from, init); fire("pointermove", { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 }, init); fire("pointermove", to, init); return () => fire("pointerup", to, init); };
  const click = (p: { x: number; y: number }, init = {}) => { fire("pointerdown", p, init); fire("pointerup", p, init); };
  const key = (name: string, init: KeyboardEventInit = {}) => { const event = new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true, ...init }); root.dispatchEvent(event); return event; };
  const item = (id: string) => scene.items[[...view.content.parts.keys()].indexOf(id)] as Item;
  return { host, view, scene, root, on, options, at, fire, drag, click, key, item };
}

describe("opening", () => {
  it("shows first exactly what 2D shows, then tilts to the corner in 450 ms", async () => {
    const box = { x: 100, y: 100, width: 600, height: 400 }, { scene, view } = await mount({ startView: box }), [first] = scene.states;
    expect(first).toMatchObject({ turn: 0, tilt: 0, light: 0, lens: 0, x: 400, y: -300, half: 200 });
    expect(scene.states.length * 16).toBeGreaterThan(400);
    expect(scene.states.filter((s: CameraState) => s.tilt < 49.9).length * 16).toBeLessThan(500);
    expect(view.camera).toMatchObject({ ...ANGLES.corner, light: 1, rise: 1 });
    // Someone who was close to one thing stays there.
    expect(view.frame2d()).toEqual(box);
  });
  it("waits a moment for the slate's pictures, so that none pops in, and no longer than that", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const asked: any[] = [];
    vi.stubGlobal("Image", class { constructor() { asked.push(this); } });
    const slate = () => slateOf([note("photo", 0, 0, 200, 100, { image: "https://example.com/a.png" })]) as StoredSlate;
    const { scene, root } = await mount({ slate: slate() });
    expect(asked[0]).toMatchObject({ src: "https://example.com/a.png", crossOrigin: "anonymous" });
    // What is under the view stays in sight until then.
    expect([scene.frames, root.style.visibility]).toEqual([0, "hidden"]);
    asked[0].onload();
    await settle();
    expect(scene.frames).toBeGreaterThan(0);
    expect(root.style.visibility).toBe("");
    const slow = await mount({ slate: slate() });
    expect(slow.scene.frames).toBe(0);
    vi.advanceTimersByTime(500);
    await settle();
    expect(slow.scene.frames).toBeGreaterThan(0);
  });
  it("turns less on a narrow screen, where a wide slate would be small", async () => {
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(390);
    const { view } = await mount({ phone: true });
    expect(view.camera).toMatchObject({ turn: 18, tilt: 50 });
    view.view("front");
    await settle();
    expect(view.camera).toMatchObject(ANGLES.front);
  });
  it("does not move the picture for someone who asked for less motion", async () => {
    calm = true;
    const { scene, view } = await mount();
    expect(new Set(scene.states.map((s: CameraState) => s.tilt))).toEqual(new Set([0, 50]));
    view.view("front");
    await settle();
    expect(new Set(scene.states.map((s: CameraState) => s.tilt))).toEqual(new Set([0, 50, 80]));
  });
  it("draws no frame while nothing changes, and one or a few when something does", async () => {
    const { scene, view, root } = await mount(), before = scene.frames;
    for (let i = 0; i < 50; i++) expect(frame()).toBe(false);
    expect(scene.frames).toBe(before);
    expect(root.dataset.state).toBe("still");
    view.select(["web"]);
    await settle();
    expect(scene.frames - before).toBeGreaterThan(0);
    expect(scene.frames - before).toBeLessThan(8);
  });
  it("gives a handle that does nothing when there is no WebGL2", () => {
    drawn.fail = new Error("no_webgl");
    const host = document.createElement("div"), onProblem = vi.fn(), box = { x: 1, y: 2, width: 3, height: 4 };
    const view = mountSolidView(host, { slate: diagram(), engine: createStubEngine(simpleModel), readOnly: true, phone: false, startView: box, onProblem, onSelect() {}, onEdit() {}, onOpenIn2D() {} });
    expect(onProblem.mock.calls).toEqual([["no_webgl"]]);
    view.refresh(); view.fit(); view.view("top"); view.setGhosts([]); view.setPeers([]); view.select([]); view.setLayers({ spread: 1 });
    expect(view.frame2d()).toEqual(box);
    view.destroy();
    expect(host.children.length).toBe(0);
  });
});

describe("the pointer", () => {
  it("chooses what is nearest, adds with Shift, lets go on the floor, and opens on a double click", async () => {
    const { on, at, click, view } = await mount();
    click(at(250, 300, 48));
    expect(on.onSelect.mock.lastCall).toEqual([["web"]]);
    now += 1000;
    click(at(750, 300, 48), { shiftKey: true });
    expect(on.onSelect.mock.lastCall).toEqual([["web", "api"]]);
    now += 1000;
    click(at(750, 300, 48), { shiftKey: true });
    expect(on.onSelect.mock.lastCall).toEqual([["web"]]);
    now += 1000;
    click(at(1500, 900));
    expect(on.onSelect.mock.lastCall).toEqual([[]]);
    now += 1000;
    click(at(250, 300, 48)); now += 100; click(at(250, 300, 48));
    expect(on.onOpenIn2D.mock.calls).toEqual([["web"]]);
    // A selection made elsewhere is shown and not reported back.
    const told = on.onSelect.mock.calls.length;
    view.select(["queue"]);
    expect(on.onSelect.mock.calls.length).toBe(told);
  });
  it("turns the slate when empty space is dragged, and moves it with the middle button", async () => {
    const { view, at, drag, on } = await mount(), before = view.camera, floor = at(1500, 900);
    drag(floor, { x: floor.x - 60, y: floor.y - 40 })();
    expect(view.camera.turn).toBeCloseTo(before.turn + 21);
    expect(view.camera.tilt).toBeCloseTo(before.tilt + 14);
    const held = at(1500, 900), turn = view.camera.turn;
    drag(held, { x: held.x + 30, y: held.y + 10 }, { button: 1 })();
    expect(view.camera.turn).toBe(turn);
    expect(at(1500, 900).x).toBeCloseTo(held.x + 30);
    expect(on.onEdit).not.toHaveBeenCalled();
  });
  it("scrolls and zooms as 2D does", async () => {
    const { view, at, root } = await mount(), place = at(400, 300);
    const wheel = (init: WheelEventInit) => root.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, ...init }));
    wheel({ deltaX: 20, deltaY: 50 });
    expect(at(400, 300)).toMatchObject({ x: expect.closeTo(place.x - 20, 4), y: expect.closeTo(place.y - 50, 4) });
    const half = view.camera.half;
    wheel({ deltaY: -100, ctrlKey: true, clientX: 500, clientY: 400 });
    expect(view.camera.half).toBeCloseTo(half / Math.exp(0.25));
  });
  it("moves a note on its own surface, shows it at once, and makes one change when it is let go", async () => {
    const { at, drag, on, item, view, options } = await mount(), before = [...item("web").at], from = at(250, 300, 48);
    // 40 to the right and 20 down on the slate, measured on the note's top.
    const up = drag(from, at(290, 320, 48));
    await settle();
    expect(on.onEdit).not.toHaveBeenCalled();
    expect(item("web").at[0]).toBeCloseTo(before[0] + 40);
    expect(item("web").at[1]).toBeCloseTo(before[1] - 20);
    expect(on.onDrag.mock.lastCall).toEqual([{ ids: ["web"], dx: expect.closeTo(40, 3), dy: expect.closeTo(-20, 3) }]);
    up();
    expect(on.onDrag.mock.lastCall).toEqual([null]);
    expect(on.onEdit.mock.calls).toEqual([[{ message: "Move the note", operations: [{ kind: "update_nodes", target: { ids: ["web"] }, changes: { x: expect.closeTo(190, 3), y: expect.closeTo(270, 3) } }] }, { gesture: true }]]);
    // It stays where it was put until the build that has it arrives.
    await settle();
    expect(item("web").at[0]).toBeCloseTo(before[0] + 40);
    Object.assign(options.slate.nodes[1].options, { xPos: 190, yPos: 270 });
    view.refresh(["web"]);
    await settle();
    expect(item("web").at[0]).toBeCloseTo(190);
    expect(view.content.changes.size).toBe(0);
  });
  it("snaps as the slate does, and takes the whole group", async () => {
    const slate = diagram();
    slate.options.viewPort = { snapToGrid: true, gridSize: 20 };
    const { at, drag, on } = await mount({ slate });
    drag(at(250, 300, 48), at(277, 304, 48))();
    expect(on.onEdit.mock.lastCall![0].operations[0].changes).toEqual({ x: 180, y: 260 });
    // The label is grouped with the frame.
    drag(at(210, 480, 12), at(230, 480, 12))();
    expect(on.onEdit.mock.lastCall![0].operations.map((o: any) => o.target.ids[0]).sort()).toEqual(["frame", "label"]);
  });
  it("puts a note back when the host does not take the change", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const { at, drag, item } = await mount(), x = item("web").at[0];
    drag(at(250, 300, 48), at(300, 300, 48))();
    await settle();
    expect(item("web").at[0]).not.toBeCloseTo(x);
    vi.advanceTimersByTime(3000);
    await settle();
    expect(item("web").at[0]).toBeCloseTo(x);
  });
  it("edits nothing in a slate that is read only, and turns with one finger on a phone", async () => {
    for (const more of [{ readOnly: true }, { phone: true }]) {
      const { at, drag, on, view, key, click, host } = await mount(more), turn = view.camera.turn, from = at(250, 300, 48);
      click(from, { pointerType: "touch" });
      drag(from, { x: from.x + 50, y: from.y }, { pointerType: "touch" })();
      expect(view.camera.turn).not.toBe(turn);
      key("ArrowRight"); key("PageUp");
      expect(on.onEdit).not.toHaveBeenCalled();
      expect(host.querySelector(".sbv-handles")!.classList.contains("sbv-hide")).toBe(true);
    }
  });
  it("moves and zooms with two fingers", async () => {
    const { fire, view, at } = await mount({ phone: true }), half = view.camera.half, held = at(500, 300);
    fire("pointerdown", { x: 400, y: 400 }, { pointerId: 1, pointerType: "touch" });
    fire("pointerdown", { x: 600, y: 400 }, { pointerId: 2, pointerType: "touch" });
    fire("pointermove", { x: 430, y: 400 }, { pointerId: 1, pointerType: "touch" });
    fire("pointermove", { x: 630, y: 400 }, { pointerId: 2, pointerType: "touch" });
    expect(view.camera.half).toBeCloseTo(half);
    expect(at(500, 300).x).toBeCloseTo(held.x + 30);
    fire("pointermove", { x: 830, y: 400 }, { pointerId: 2, pointerType: "touch" });
    expect(view.camera.half).toBeCloseTo(half / 2);
  });
  it("tells others where this pointer is on the slate, layers apart or not", async () => {
    const { fire, at, on, root, view, item } = await mount();
    fire("pointermove", at(250, 300, 48));
    await settle();
    expect(on.onPointer.mock.lastCall![0]).toEqual({ x: expect.closeTo(250, 3), y: expect.closeTo(300, 3) });
    view.setLayers({ spread: 1 });
    await settle();
    const web = item("web"), top = web.at[2] + web.shape!.max[2];
    expect(web.at[0]).not.toBeCloseTo(150);
    fire("pointermove", at(web.at[0] + 100, -(web.at[1] + 50), top));
    await settle();
    expect(on.onPointer.mock.lastCall![0]).toEqual({ x: expect.closeTo(250, 3), y: expect.closeTo(300, 3) });
    root.dispatchEvent(new MouseEvent("pointerleave"));
    expect(on.onPointer.mock.lastCall).toEqual([null]);
  });
});

describe("handles", () => {
  const knob = (host: HTMLElement, n: number) => host.querySelectorAll<HTMLElement>(".sbv-knob")[n];
  it("changes a thickness in steps of 5 units, with the number beside it, in one change", async () => {
    const { host, view, fire, on, item } = await mount();
    view.select(["web"]);
    await settle();
    const number = host.querySelector(".sbv-number")!, perUnit = Math.sin((view.camera.tilt * Math.PI) / 180) * (SCREEN.height / 2 / view.camera.half);
    expect(number.textContent).toBe("40 units");
    fire("pointerdown", { x: 600, y: 400 }, { on: knob(host, 0) });
    fire("pointermove", { x: 600, y: 400 - 22 * perUnit });
    expect(number.textContent).toBe("60 units");
    fire("pointermove", { x: 600, y: 400 - 22 * perUnit }, { altKey: true });
    expect(number.textContent).toBe("62 units");
    fire("pointermove", { x: 600, y: 400 - 22 * perUnit });
    await settle();
    expect(item("web").tall).toBeCloseTo(1.5);
    expect(on.onDrag.mock.lastCall).toEqual([{ ids: ["web"], thickness: 60 }]);
    expect(on.onEdit).not.toHaveBeenCalled();
    fire("pointerup", { x: 600, y: 300 });
    expect(on.onEdit.mock.calls).toEqual([[{ message: "Set the thickness", operations: [{ kind: "update_nodes", target: { ids: ["web"] }, changes: { solid: { thickness: 60 } } }] }, { gesture: true }]]);
  });
  it("lifts what stands on a frame while the frame grows, and its lines with it", async () => {
    const { host, view, fire, item, scene } = await mount();
    view.select(["frame"]);
    await settle();
    const web = item("web").at[2], line = scene.lines[0].from[2];
    fire("pointerdown", { x: 600, y: 400 }, { on: knob(host, 0) });
    fire("pointermove", { x: 600, y: 300 });
    await settle();
    const grown = item("frame").tall * 8 - 8;
    expect(grown).toBeGreaterThan(10);
    expect(item("web").at[2]).toBeCloseTo(web + grown);
    expect(scene.lines[0].from[2]).toBeCloseTo(line + grown);
    expect(item("queue").at[2]).toBe(0);
  });
  it("raises a note, and a double click rests it again", async () => {
    const { host, view, fire, on } = await mount();
    view.select(["web"]);
    await settle();
    fire("pointerdown", { x: 600, y: 400 }, { on: knob(host, 1) });
    fire("pointermove", { x: 600, y: 330 });
    fire("pointerup", { x: 600, y: 330 });
    const { base } = on.onEdit.mock.lastCall![0].operations[0].changes.solid;
    expect(base).toBeGreaterThan(8);
    expect(base % 5).toBe(0);
    knob(host, 1).dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    expect(on.onEdit.mock.lastCall![0].operations[0].changes).toEqual({ solid: { base: null } });
  });
  it("takes a typed length with its unit, says when it is none, and keeps its keys to itself", async () => {
    const plate = slateOf([note("p", 0, 0, 800, 400, { text: "Plate" })]) as StoredSlate, { host, view, on } = await mount({ slate: plate });
    view.select(["p"]);
    await settle();
    const number = host.querySelector<HTMLElement>(".sbv-number")!;
    expect(number.textContent).toBe("3 mm");
    number.click();
    const input = host.querySelector<HTMLInputElement>("input.sbv-number")!, heard = vi.fn();
    document.body.addEventListener("keydown", heard);
    const enter = (text: string) => { input.value = text; input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); };
    enter("thick");
    expect(input.hasAttribute("data-bad")).toBe(true);
    expect(on.onEdit).not.toHaveBeenCalled();
    enter("1.2 cm");
    expect(on.onEdit.mock.calls).toEqual([[{ message: "Set the thickness", operations: [{ kind: "update_nodes", target: { ids: ["p"] }, changes: { solid: { thickness: 120 } } }] }, { gesture: false }]]);
    expect(host.querySelector("input")).toBeNull();
    expect(heard).not.toHaveBeenCalled();
  });
  it("sets how deep a hole is, and lets it go all the way through", async () => {
    const slate = slateOf([note("p", 0, 0, 800, 400), note("h", 300, 100, 200, 200, { shape: "circle", solidKind: "cut", solidDepth: 10 })]) as StoredSlate;
    const { host, view, fire, on, click, at } = await mount({ slate });
    click(at(400, 200, 30));
    expect(on.onSelect.mock.lastCall).toEqual([["h"]]);
    await settle();
    expect(host.querySelector(".sbv-number")!.textContent).toBe("1 mm");
    fire("pointerdown", { x: 600, y: 400 }, { on: knob(host, 1) });
    fire("pointermove", { x: 600, y: 700 });
    expect(host.querySelector(".sbv-number")!.textContent).toBe("Through");
    fire("pointerup", { x: 600, y: 700 });
    expect(on.onEdit.mock.lastCall![0].operations[0]).toEqual({ kind: "update_nodes", target: { ids: ["h"] }, changes: { solid: { depth: null } } });
    expect(view.content.selected.has("h")).toBe(true);
  });
});

describe("the keyboard", () => {
  it("walks the notes, says what each is, and leaves the page's own Tab and Escape alone at the end", async () => {
    const { key, on, root } = await mount(), say = root.querySelector(".sbv-say")!;
    key("Tab");
    expect(on.onSelect.mock.lastCall).toEqual([["frame"]]);
    expect(say.textContent).toBe("Services, 900 units by 500 units, 8 units thick, on the floor");
    key("Tab");
    expect(say.textContent).toBe("Web, 200 units by 100 units, 40 units thick, on top of Services");
    key("Tab", { shiftKey: true });
    expect(on.onSelect.mock.lastCall).toEqual([["frame"]]);
    for (let i = 0; i < 4; i++) expect(key("Tab").defaultPrevented).toBe(true);
    expect(key("Tab").defaultPrevented).toBe(false);
    expect(key("Escape").defaultPrevented).toBe(true);
    expect(on.onSelect.mock.lastCall).toEqual([[]]);
    expect(key("Escape").defaultPrevented).toBe(false);
  });
  it("moves with the arrows, along the slate's side nearest to the arrow, and thickens with Page Up", async () => {
    const { key, on, view } = await mount();
    view.select(["web"]);
    key("ArrowRight");
    expect(on.onEdit.mock.lastCall).toEqual([{ message: "Move the note", operations: [{ kind: "update_nodes", target: { ids: ["web"] }, changes: { x: 155, y: 250 } }] }, { gesture: false }]);
    key("ArrowRight");
    expect(on.onEdit.mock.lastCall![0].operations[0].changes).toEqual({ x: 160, y: 250 });
    view.view("side");
    await settle();
    key("ArrowRight");
    expect(on.onEdit.mock.lastCall![0].operations[0].changes).toEqual({ x: 160, y: 245 });
    key("PageUp");
    expect(on.onEdit.mock.lastCall![0].operations[0].changes).toEqual({ solid: { thickness: 45 } });
    key("PageDown", { shiftKey: true });
    expect(on.onEdit.mock.lastCall![0].operations[0].changes).toEqual({ solid: { thickness: 5 } });
  });
});

describe("keys pressed on a handle", () => {
  it("are the handle's: they step it, and none of them is the slate's", async () => {
    const { host, view, on } = await mount();
    view.select(["web"]);
    await settle();
    const [knob] = host.querySelectorAll<HTMLElement>(".sbv-knob"), press = (el: HTMLElement, key: string) => el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    expect([knob.getAttribute("role"), knob.getAttribute("aria-label"), knob.getAttribute("aria-valuetext")]).toEqual(["slider", "Thickness of Web", "40 units"]);
    press(knob, "ArrowUp");
    expect(on.onEdit.mock.calls).toEqual([[expect.objectContaining({ operations: [{ kind: "update_nodes", target: { ids: ["web"] }, changes: { solid: { thickness: 45 } } }] }), { gesture: false }]]);
    press(host.querySelector<HTMLElement>(".sbv-number")!, "Enter");
    expect(on.onOpenIn2D).not.toHaveBeenCalled();
  });
});

describe("builds", () => {
  it("keeps the words on a line where the line is, whatever is meshed again", async () => {
    // A pen that draws nothing, so that words have a size.
    const pen: any = new Proxy({}, { get: (_, key) => (key === "measureText" ? (text: string) => ({ width: text.length * 7 }) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen);
    const web = note("web", 100, 100, 200, 100, { shape: "roundedrectangle", vectorPath: "roundedrectangle" }), api = note("api", 500, 100, 200, 100);
    const slate = slateOf([web, api]) as StoredSlate;
    slate.nodes[0].relationships = { ...slate.nodes[0].relationships, associations: [{ id: "l1", parentId: "web", childId: "api", label: "asks", lineType: "straight" }] } as any;
    const { view, scene } = await mount({ slate });
    const words = () => { const mine = scene.stickers.filter((s: Sticker) => s.kind === "stands"); expect(mine).toHaveLength(1); return scene.items[mine[0].item].at as number[]; };
    const meshed = scene.meshed, before = [...words()];
    expect(before[0]).toBeGreaterThan(300);
    expect(before[0]).toBeLessThan(500);
    expect(before[1]).toBeCloseTo(-150, 0);
    // Its outline changes, so everything is meshed again; the line stays as it was.
    Object.assign(slate.nodes[0].options, { shape: "rectangle", vectorPath: "rectangle" });
    view.refresh(["web"]);
    await settle();
    expect(scene.meshed).toBeGreaterThan(meshed);
    expect(words()).toEqual(before);
  });
  it("gathers the changes of one moment, and those made during a build, into one more", async () => {
    const engine = createStubEngine(simpleModel) as StubEngine, asked: any[] = [], build = engine.build.bind(engine);
    engine.build = (request) => { asked.push(request.changed); return build(request); };
    const { view, scene } = await mount({}, engine), meshed = scene.meshed;
    view.refresh(["web"]); view.refresh(["api"]);
    await settle();
    expect(asked).toEqual([undefined, ["web", "api"]]);
    // Nothing is meshed again for a build that changed no shape.
    expect(scene.meshed).toBe(meshed);
    view.refresh(["web"]);
    await Promise.resolve(); await Promise.resolve();
    view.refresh(["api"]); view.refresh(["queue"]);
    await settle();
    expect(asked.slice(2)).toEqual([["web"], ["api", "queue"]]);
  });
  it("shows a waiting suggestion see-through beside the slate, and asks about it", async () => {
    const slate = diagram(), next = structuredClone(slate);
    next.nodes.push(note("new", 400, 420, 160, 80, { text: "Cache" }) as any);
    Object.assign(next.nodes[1].options, { xPos: 200 });
    const engine = createStubEngine(simpleModel), { view, scene, host, on, item } = await mount({ slate }, engine), x = item("web").at[0];
    view.setGhosts([{ id: "s1", label: "Add a cache", slate: next, noteIds: ["new", "web"] }]);
    await settle();
    const ghosts = scene.items.filter((i: Item) => i.alpha < 0.9);
    expect(ghosts.length).toBe(2);
    expect(scene.items.length).toBe(7);
    // The slate itself has not moved, and a later change to it is seen whole.
    expect(item("web").at[0]).toBe(x);
    Object.assign(slate.nodes[4].options, { xPos: 1300 });
    view.refresh(["queue"]);
    await settle();
    expect(item("queue").at[0]).toBeCloseTo(1300);
    expect(item("web").at[0]).toBe(x);
    const [keep, discard] = host.querySelectorAll<HTMLButtonElement>(".sbv-ghost button");
    expect(host.querySelector(".sbv-ghost b")!.textContent).toBe("Add a cache");
    keep.click(); discard.click();
    expect(on.onGhost.mock.calls).toEqual([["s1", "keep"], ["s1", "discard"]]);
    view.setGhosts([]);
    await settle();
    expect(scene.items.length).toBe(5);
    expect(host.querySelector(".sbv-ghost")).toBeNull();
  });
  it("says when the engine cannot build, and builds the whole slate next time", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const engine = createStubEngine(simpleModel), build = engine.build.bind(engine);
    let broken = true;
    const asked: any[] = [];
    engine.build = async (request) => { asked.push(request.changed); if (broken) throw new Error("no worker"); return build(request); };
    const { view, on, scene } = await mount({}, engine);
    expect(on.onProblem.mock.calls).toEqual([["load_failed"]]);
    broken = false;
    view.refresh(["web"]);
    await settle();
    expect(asked).toEqual([undefined, undefined]);
    expect(scene.items.length).toBe(5);
  });
});

describe("other people", () => {
  it("stand on whatever is under their pointer", async () => {
    const { view, host, at } = await mount();
    view.setPeers([{ id: "p1", name: "Ada", color: "#e11d48", view: "3d", cursor: { x: 250, y: 300 } }, { id: "p2", name: "Mapper", color: "#0891b2", agent: true, cursor: { x: 250, y: 550 } }, { id: "p3", name: "Away", color: "#000000" }]);
    await settle();
    const el = (id: string) => host.querySelector<HTMLElement>(`[data-peer=${id}]`)!, place = (id: string) => el(id).style.transform.match(/-?[\d.]+/g)!.map(Number);
    const on = at(250, 300, 48), frame = at(250, 550, 8);
    expect(place("p1")[0]).toBeCloseTo(on.x, 0); expect(place("p1")[1]).toBeCloseTo(on.y, 0);
    expect(place("p2")[1]).toBeCloseTo(frame.y, 0);
    expect(el("p1").textContent).toBe("Ada3D");
    expect(el("p2").textContent).toBe("Mapper");
    expect(el("p3").classList.contains("sbv-hide")).toBe(true);
    view.setPeers([]);
    expect(host.querySelector("[data-peer]")).toBeNull();
  });
  it("show what they are dragging, in their color, until they let go", async () => {
    const { view, item } = await mount();
    view.setPeers([{ id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 }, drag: { ids: ["web"], thickness: 80 } }]);
    await settle();
    expect(item("web").tall).toBe(2);
    expect(Array.from(item("web").mark!).slice(0, 3)).toEqual([1, 0, 0]);
    view.setPeers([{ id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 } }]);
    await settle();
    expect(item("web").tall).toBe(1);
    expect(item("web").mark).toBeNull();
  });
  it("show a note they move where they have it, until they let go", async () => {
    const { view, item } = await mount(), before = [...item("web").at], who = { id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 } };
    view.setPeers([{ ...who, drag: { ids: ["web"], dx: 40, dy: -20 } }]);
    await settle();
    expect([...item("web").at]).toEqual([before[0] + 40, before[1] - 20, before[2]]);
    view.setPeers([who]);
    await settle();
    expect([...item("web").at]).toEqual(before);
  });
  it("take a drag that is not one from the room, and change nothing by it", async () => {
    const { view, item } = await mount(), who = { id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 } };
    for (const drag of [5, "web", null, { ids: 5 }, { ids: "web" }, { ids: null }]) {
      expect(() => view.setPeers([{ ...who, drag: drag as any }]), JSON.stringify(drag)).not.toThrow();
      await settle();
      expect(item("web").mark, JSON.stringify(drag)).toBeNull();
    }
    const before = [item("web").tall, ...item("web").at];
    for (const size of [NaN, Infinity, "80", null, {}]) {
      view.setPeers([{ ...who, drag: { ids: ["web"], thickness: size as any, base: size as any, dx: size as any, dy: size as any } }]);
      await settle();
      expect([item("web").tall, ...item("web").at], String(size)).toEqual(before);
    }
  });
  it("does not let anybody's name or color be anything but a name and a color", async () => {
    const { view, host } = await mount();
    view.setPeers([{ id: "p1", name: "<img src=x onerror=alert(1)>", color: "red;background:url(//x)", cursor: { x: 0, y: 0 } }]);
    await settle();
    expect(host.querySelector(".sbv-peer img")).toBeNull();
    expect(host.innerHTML).not.toContain("url(//x)");
  });
});

describe("layers apart", () => {
  const two = () => slateOf([note("A", 0, 0, 500, 200, { text: "Top" }), note("a", 20, 20, 100, 80, { text: "a", lines: [{ id: "l", parentId: "a", childId: "b", lineType: "straight", showChildArrow: true }] }), note("B", 0, 300, 500, 200, { text: "Below" }), note("b", 20, 320, 100, 80, { text: "b" })], null) as StoredSlate;
  it("lifts one frame over the other, slopes the line between, and still finds and moves what is there", async () => {
    const { view, item, scene, on, at, click, drag } = await mount({ slate: two() }), before = item("a").at[2];
    expect(scene.lines[0].from[2]).toBeCloseTo(scene.lines[0].to[2]);
    view.setLayers({ spread: 1 });
    await settle();
    const lift = item("a").at[2] - before;
    expect(lift).toBeGreaterThan(60);
    expect(item("A").at[2]).toBeCloseTo(lift);
    expect(item("b").at[2]).toBeCloseTo(before);
    // Down onto the top of the lower note, 40 thick, where its arrow can be seen.
    expect(scene.lines[0].from[2] - scene.lines[0].to[2]).toBeCloseTo(lift - 40);
    const middle = [item("a").at[0] + 50, -(item("a").at[1] + 40), item("a").at[2] + item("a").shape!.max[2]] as const, p = at(...middle);
    click(p);
    expect(on.onSelect.mock.lastCall).toEqual([["a"]]);
    now += 1000;
    drag(p, at(middle[0] + 30, middle[1], middle[2]))();
    // A move is a move on the slate, whatever the layers do.
    expect(on.onEdit.mock.lastCall![0].operations[0].changes).toEqual({ x: expect.closeTo(50, 3), y: expect.closeTo(20, 3) });
  });
  it("takes flat notes and what points at them along", async () => {
    const slate = two();
    slate.nodes.push(note("photo", 300, 20, 100, 80, { solidKind: "flat", text: "A photo", lines: [{ id: "l2", parentId: "photo", childId: "b", lineType: "straight", showChildArrow: true }] }) as any);
    const { view, scene, item, fire, on, at } = await mount({ slate }), flat = () => scene.items[4] as Item, z = flat().at[2];
    expect(z).toBeCloseTo(item("A").shape!.max[2]);
    view.setLayers({ spread: 1 });
    await settle();
    expect(flat().at[2] - z).toBeCloseTo(item("A").at[2]);
    expect(scene.lines[1].from[2] - scene.lines[1].to[2]).toBeGreaterThan(60);
    fire("pointermove", at(flat().at[0], -flat().at[1], flat().at[2]));
    await settle();
    expect(on.onPointer.mock.lastCall![0]).toEqual({ x: expect.closeTo(350, 3), y: expect.closeTo(60, 3) });
  });
  it("hides and fades layers by their ids, on the way there and back", async () => {
    const { view, item } = await mount({ slate: two() });
    view.setLayers({ spread: 1, hidden: ["B"], faded: ["A"] });
    await settle();
    expect(item("b").alpha).toBe(0);
    expect(item("a").alpha).toBeCloseTo(0.16);
    view.setLayers({ spread: 0 });
    await settle();
    expect([item("a"), item("b")].map((i) => i.alpha)).toEqual([1, 1]);
    expect(item("a").at[2]).toBeCloseTo(item("b").at[2]);
    // And the camera is back where it was.
    expect(view.camera).toMatchObject(ANGLES.corner);
  });
});

describe("shots", () => {
  it("goes to a place and an angle, and is done when it is there; a newer one takes over from where it is", async () => {
    const { view, scene } = await mount(), done: string[] = [], count = scene.states.length;
    void view.shot({ frame: { x: 0, y: 0, width: 300, height: 200 }, turn: 20, tilt: 60, lens: 0.5, rise: 0.4 }, { ms: 600 }).then(() => done.push("one"));
    for (let i = 0; i < 12; i++) frame();
    const on = view.camera;
    void view.shot({ frame: { x: 500, y: 100, width: 300, height: 200 }, rise: 0 }, { ms: 400 }).then(() => done.push("two"));
    await Promise.resolve();
    expect(done).toEqual(["one"]);
    frame();
    expect(Math.abs(view.camera.tilt - on.tilt)).toBeLessThan(2);
    await settle();
    expect(done).toEqual(["one", "two"]);
    expect(view.camera).toMatchObject({ rise: 0, light: 0, tilt: 0, lens: 0, x: 650, y: -200, half: 100 });
    expect(scene.states.length).toBeGreaterThan(count + 20);
  });
});

describe("trouble", () => {
  it("draws again after the graphics are lost once, and hands over when they are lost twice", async () => {
    const { scene, on, view } = await mount(), lose = () => { const event = new Event("webglcontextlost", { cancelable: true }); scene.canvas.dispatchEvent(event); return event; };
    expect(lose().defaultPrevented).toBe(true);
    const before = scene.frames;
    view.select(["web"]);
    await settle();
    expect(scene.frames).toBe(before);
    scene.canvas.dispatchEvent(new Event("webglcontextrestored"));
    await settle();
    expect(scene.frames).toBeGreaterThan(before);
    expect(on.onProblem).not.toHaveBeenCalled();
    lose();
    expect(on.onProblem.mock.calls).toEqual([["context_lost"]]);
  });
  it("draws more coarsely when frames are slow, and says so once", async () => {
    vi.stubGlobal("devicePixelRatio", 2);
    const { view, scene, on } = await mount();
    expect(scene.ratio).toBe(2);
    for (let round = 0; round < 3; round++) { void view.shot({ frame: { x: round, y: 0, width: 900, height: 600 }, tilt: 30 + round, rise: 1 }, { ms: 3000 }); for (let i = 0; i < 60; i++) frame(50); }
    expect(scene.ratio).toBe(1);
    expect(on.onProblem.mock.calls).toEqual([["slow"]]);
  });
  it("leaves words and edges out past 500 solids on a phone", async () => {
    const { scene, on } = await mount({ phone: true, slate: slateOf(Array.from({ length: 501 }, (_, i) => note(`n${i}`, (i % 25) * 100, Math.floor(i / 25) * 100, 80, 80, { text: "Words" }))) as StoredSlate });
    expect(on.onProblem.mock.calls).toEqual([["too_many"]]);
    expect(scene.drawEdges).toBe(false);
    expect(scene.stickers.filter((s: Sticker) => s.kind === "words")).toEqual([]);
  });
  it("leaves nothing behind", async () => {
    const { view, host, scene, on } = await mount();
    view.refresh(["web"]);
    view.destroy();
    await settle();
    expect(host.children.length).toBe(0);
    expect(scene.gone).toBe(true);
    expect(queue.size).toBe(0);
    window.dispatchEvent(new KeyboardEvent("keyup", { key: " " }));
    expect(on.onProblem).not.toHaveBeenCalled();
  });
});
