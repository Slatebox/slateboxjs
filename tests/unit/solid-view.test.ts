// The 3D view's behavior (src/solid/view/view.ts) with the drawing left out: what the pointer and keys do, what is
// edited, what is told to others, how builds are gathered, and that no frame is drawn while nothing changes. The page in
// tests/harness/solid-view and tests/e2e/solid-view.spec.ts have the drawing itself.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fixture } from "../fixtures/solid/index.mjs";
import { note, slate as slateOf } from "../fixtures/solid/build.mjs";
import { DRAWN } from "../fixtures/solid/drawings";
import menu from "../fixtures/solid/menu.json";
import { createStubEngine, simpleModel, type StubEngine } from "../harness/solid-view/stubEngine";
import { solidEngine } from "../../src/solid/engine";
import { checkSolids } from "../../src/solid/check";
import { loopBounds } from "../../src/solid/geom";
import { resolveSolids } from "../../src/solid/resolve";
import { line as lineOf, note as noteOf, slate as drawnSlate } from "../harness/solid-view/slates";
import type { CameraState } from "../../src/solid/view/camera";
import { angleOf, LENS_MOST, project } from "../../src/solid/view/camera";
import type { Item, LineItem, Sticker } from "../../src/solid/view/scene";
import type { SolidEngine, SolidViewOptions, StoredSlate } from "../../src/solid/types";

const drawn = vi.hoisted(() => ({ scenes: [] as any[], fail: null as Error | null }));
vi.mock("../../src/solid/view/scene", async (original) => { const { BORDER_V, EDGE_V, EVERYDAY, FLOOR_F, FLOOR_V, HEM_V, LINE_V, ROW, SHADOW_F, SHADOW_V, SOLID_F, SOLID_V, STICKER_F, STICKER_V } = await original<typeof import("../../src/solid/view/scene")>(); return { EVERYDAY, ROW, SHADOW_F, SHADOW_V,
  SolidScene: class {
    canvas = document.createElement("canvas");
    items: Item[] = []; lines: LineItem[] = [];
    // The list of them, and the mesh a stage takes their shaders from.
    stickers: any = Object.assign([] as Sticker[], { material: { vertexShader: STICKER_V, fragmentShader: STICKER_F } }); states: CameraState[] = []; drawEdges = true; frames = 0; gone = false; ratio = 0; ratios: number[] = []; shadow = 0; meshed = 0;
    constructor(public options: { shadows: number }) { if (drawn.fail) throw drawn.fail; drawn.scenes.push(this); }
    setLook() {} sheet() {} shadowsChanged() {} setRibbons() {} shadowSize(size: number) { this.shadow = size; }
    setItems(items: Item[]) { this.items = items; this.meshed++; }
    moveItems(items = this.items) { this.items = items; }
    moveLines(lines: LineItem[]) { this.lines = lines; }
    setStickers(stickers: Sticker[]) { this.stickers = Object.assign([...stickers], { material: this.stickers.material }); }
    resize(_: unknown, ratio: number) { this.ratio = ratio; this.ratios.push(ratio); }
    async ready() {}
    draw(s: CameraState) { this.frames++; this.states.push(s); }
    dispose() { this.gone = true; }
    // What a stage uses of it: the shaders it changes, the numbers it sends, and a frame, kept as the camera it was drawn from.
    u: any = new Proxy({}, { get: (all: any, name) => (all[name] ??= { value: { set() {} } }) });
    floor = { material: { vertexShader: FLOOR_V, fragmentShader: FLOOR_F }, position: { set() {} }, scale: { set() {} } }; glassLines = { material: { vertexShader: LINE_V, clone: () => ({}) } }; glassStickers = { material: { vertexShader: STICKER_V, fragmentShader: STICKER_F } };
    sun = { castShadow: false, shadow: { mapSize: { set() {} } } }; solid = { visible: true, geometry: {}, material: { vertexShader: SOLID_V, fragmentShader: SOLID_F } }; hem = { visible: true, material: { vertexShader: HEM_V, clone: () => ({}) } }; behind = {}; edges = { geometry: {}, material: { vertexShader: EDGE_V } }; border = { material: { vertexShader: BORDER_V } }; glass = { material: { vertexShader: SOLID_V, fragmentShader: SOLID_F } }; glassDepth = { material: { vertexShader: SOLID_V } }; glassEdges = { material: { vertexShader: EDGE_V } }; private aimed: any = null;
    scene = { children: [] };
    mesh(material: object) { return { material }; }
    picture() { return { dispose() {} }; }
    stickerSheet(all: Sticker[]) { return { instanceCount: all.length, attributes: { kind: { array: [] }, position: [] }, setAttribute() {}, setIndex() {}, dispose() {} }; }
    numbers(rows: number) { return { image: { height: rows, data: new Float32Array(rows * ROW * 4) }, dispose() {} }; }
    aim(s: CameraState) { this.aimed = { ...s }; }
    shine() {}
    show() { this.frames++; this.states.push(this.aimed); }
  },
}; });
/** How many things were looked at to find what is in the way of a line of sight. */
const looked = vi.hoisted(() => ({ at: 0 }));
vi.mock("../../src/solid/view/pick", async (original) => { const real = await original<typeof import("../../src/solid/view/pick")>(); return { ...real, pick: (all: Iterable<any>, ...more: [any, any?]) => { const each = [...all]; looked.at += each.length; return real.pick(each, ...more); } }; });
/** What draws glass, metal and the like: how often its file was asked for, and what it was told. */
const shining = vi.hoisted(() => ({ files: 0, told: [] as (string | undefined)[][] }));
vi.mock("../../src/solid/view/solid-surfaces", () => { shining.files++; return { surfaces: () => ({ takes: () => () => false, sync: (items: Item[]) => { shining.told.push(items.map(({ made }) => made)); }, turn() {} }) }; });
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
  if (more.presenting) await vi.dynamicImportSettled();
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
  it("has a grid to work against under the picture when asked for one, never while presenting, and draws nothing more at rest", async () => {
    const papers = (root: HTMLElement) => [...root.children].filter((e) => e.tagName === "CANVAS" && (e as HTMLElement).style.display !== "none"), { scene, root, view } = await mount({ grid: true }), before = scene.frames;
    expect(papers(root)).toHaveLength(2);
    expect(papers(root)[1]).toBe(scene.canvas);
    expect((papers(root)[0] as HTMLElement).style.pointerEvents).toBe("none");
    expect(papers(root)[0].getAttribute("aria-hidden")).toBe("true");
    expect(await settle()).toBe(0);
    expect(scene.frames).toBe(before);
    // What the camera sees is the same without it.
    const reach = JSON.stringify((view as any).reach);
    view.setGrid(false);
    await settle();
    expect(JSON.stringify((view as any).reach)).toBe(reach);
    const talk = await mount({ grid: true, presenting: true });
    expect(papers(talk.root)).toEqual([talk.scene.canvas]);
    talk.view.setGrid(true);
    expect(papers(talk.root)).toEqual([talk.scene.canvas]);
  });
  it("gives a handle that does nothing when there is no WebGL2", () => {
    drawn.fail = new Error("no_webgl");
    const host = document.createElement("div"), onProblem = vi.fn(), box = { x: 1, y: 2, width: 3, height: 4 };
    const view = mountSolidView(host, { slate: diagram(), engine: createStubEngine(simpleModel), readOnly: true, phone: false, startView: box, onProblem, onSelect() {}, onEdit() {}, onOpenIn2D() {} });
    expect(onProblem.mock.calls).toEqual([["no_webgl"]]);
    view.refresh(); view.fit(); view.view("top"); view.setGhosts([]); view.setPeers([]); view.select([]); view.setGrid(true); view.setLayers({ spread: 1 });
    expect(view.frame2d()).toEqual(box);
    view.cast({});
    expect(view.frameFor({}, {}, { top: 0, right: 0, bottom: 0, left: 0 })).toEqual(box);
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
    // A slow hand, and a finger that does not meet the same place twice; but not two that have nothing to do with each other.
    const p = at(250, 300, 48);
    now += 1000; click(p); now += 460; click({ x: p.x + 18, y: p.y });
    expect(on.onOpenIn2D).toHaveBeenCalledTimes(2);
    now += 1000; click(p); now += 540; click(p); now += 1000; click(p); now += 100; click({ x: p.x + 30, y: p.y });
    expect(on.onOpenIn2D).toHaveBeenCalledTimes(2);
    now += 1000;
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
  it("stands the handles at the part itself, not at the corner of its box where an L has nothing", async () => {
    const { solidEngine } = await import("../../src/solid");
    const box = (id: string, xPos: number, yPos: number, width: number, height: number) => ({ options: { id, text: id, xPos, yPos, width, height, shape: "rectangle", backgroundColor: "#7a9cc6", groupId: "l" }, relationships: { associations: [] } });
    const slate = { options: {}, nodes: [box("arm", 200, 100, 100, 500), box("foot", 200, 500, 500, 100)] } as unknown as StoredSlate;
    const real = solidEngine(), { host, view, at, item } = await mount({ slate }, real);
    for (let i = 0; i < 40 && !view.content.parts.size; i++) { await new Promise((done) => setTimeout(done, 25)); await settle(); }
    expect(view.content.parts.size).toBe(1);
    view.select(["arm", "foot"]);
    await settle();
    const [, x] = /translate\((-?[\d.]+)px/.exec((host.querySelector(".sbv-spine") as HTMLElement).style.transform)!, top = 40;
    expect(Number(x)).toBeCloseTo(at(700, 500, 0).x + 24 - 0.75, 0);
    expect(at(700, 100, top).x - at(700, 500, top).x).toBeGreaterThan(50);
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

describe("a note in the hand, with the floor nearly edge-on", () => {
  /** The slate from low down, turned a little. */
  const side = async (more: Parameters<typeof mount>[0] = {}, tilt = 84) => { const all = await mount(more); all.view.camera = { ...all.view.camera, tilt }; return all; };
  const changes = (on: any) => on.onEdit.mock.lastCall![0].operations.map((o: any) => [o.target.ids[0], o.changes]);
  const up = (p: { x: number; y: number }, x: number, y: number) => ({ x: p.x + x, y: p.y - y });
  /** Pixels for so many units of height. */
  const tall = (view: any, units: number) => (units * Math.sin((view.camera.tilt * Math.PI) / 180) * SCREEN.height) / 2 / view.camera.half;

  it("is raised by a hand that goes up, with the number and a line to the floor beside it, in one change that has nothing else", async () => {
    const { view, at, drag, on, item, host } = await side(), before = [...item("web").at], from = at(250, 300, 48), line = drawn.scenes.at(-1)!.lines[0].from[2];
    const done = drag(from, up(from, 5, tall(view, 100)));
    await settle();
    // It rests at 8, and goes in steps of 5.
    expect(item("web").at).toEqual([before[0], before[1], 110]);
    expect(drawn.scenes.at(-1)!.lines[0].from[2]).toBeCloseTo(line + 102);
    expect(on.onDrag.mock.lastCall).toEqual([{ ids: ["web"], dx: 0, dy: 0, base: 110 }]);
    const number = host.querySelector<HTMLElement>(".sbv-number")!, plumb = host.querySelector<HTMLElement>(".sbv-plumb")!;
    expect(number.textContent).toBe("Raised 110 units");
    expect(number.closest(".sbv-hide")).toBeNull();
    expect(plumb.closest(".sbv-hide")).toBeNull();
    expect(parseFloat(plumb.style.height)).toBeCloseTo(tall(view, 110), 0);
    expect(on.onEdit).not.toHaveBeenCalled();
    done();
    expect(on.onEdit.mock.calls).toEqual([[{ message: "Raise the note", operations: [{ kind: "update_nodes", target: { ids: ["web"] }, changes: { solid: { base: 110 } } }] }, { gesture: true }]]);
    expect(on.onDrag.mock.lastCall).toEqual([null]);
    expect(host.querySelector(".sbv-handles")!.hasAttribute("data-bare")).toBe(false);
    await settle();
    expect(plumb.classList.contains("sbv-hide")).toBe(true);
  });
  it("goes on to the next step from a height between two, never back against the hand", async () => {
    const slate = slateOf([note("a", 0, 0, 200, 100, { solidBase: 37 })], null) as StoredSlate, { view, at, drag, on, item, fire } = await side({ slate }), from = at(100, 50, 60);
    drag(from, up(from, 0, tall(view, 0.4) + 10));
    for (const [units, base] of [[0.4, 37], [0.7, 40], [6, 45], [0.4, 37], [-1, 35], [-6, 30]]) {
      fire("pointermove", up(from, 0, tall(view, units)));
      await settle();
      expect(item("a").at[2], String(units)).toBe(base);
      expect(on.onDrag.mock.lastCall![0]?.base ?? 37, String(units)).toBe(base);
    }
  });
  it("moves along the screen's right on the floor when the hand goes across, and keeps its height", async () => {
    for (const turn of [0, 27, 180, 270]) {
      const all = await side(), { at, drag, on, view } = all;
      all.view.camera = { ...view.camera, turn };
      const from = at(250, 300, 48), k = SCREEN.height / 2 / view.camera.half, r = (turn * Math.PI) / 180;
      drag(from, up(from, 80 * k, 4))();
      const [[id, { x, y, ...rest }]] = changes(on);
      expect([id, rest]).toEqual(["web", {}]);
      expect(x).toBeCloseTo(150 + 80 * Math.cos(r), 2); expect(y).toBeCloseTo(250 - 80 * Math.sin(r), 2);
      expect(on.onEdit.mock.lastCall![0].message).toBe("Move the note");
    }
  });
  it("does both on a slant, only the stronger one with Shift, and any height with Alt", async () => {
    const { view, at, drag, on } = await side(), from = at(250, 300, 48), k = SCREEN.height / 2 / view.camera.half;
    view.camera = { ...view.camera, turn: 0 };
    const held = at(250, 300, 48);
    drag(held, up(held, 60 * k, tall(view, 60)))();
    const [[, both]] = changes(on);
    expect(both.x).toBeCloseTo(210, 0); expect(both.y).toBe(250); expect(both.solid.base % 5).toBe(0); expect(both.solid.base).toBeGreaterThan(60);
    view.refresh(); await settle();
    drag(held, up(held, 60 * k, tall(view, 70)), { shiftKey: true })();
    expect(changes(on)).toEqual([["web", { solid: { base: 80 } }]]);
    view.refresh(); await settle();
    drag(held, up(held, 60 * k, tall(view, 40)), { shiftKey: true })();
    expect(changes(on)[0][1].solid).toBeUndefined();
    view.refresh(); await settle();
    drag(held, up(held, 0, tall(view, 33)), { altKey: true })();
    expect(changes(on)[0][1].solid.base).toBeCloseTo(41, 1);
    expect(from).toBeTruthy();
  });
  it("does not shoot away, nor go under the floor, when it is pulled down", async () => {
    const { view, at, drag, on, item } = await side({}, 86), from = at(250, 300, 48), before = [...item("web").at];
    const done = drag(from, up(from, 0, -300));
    await settle();
    expect(item("web").at).toEqual([before[0], before[1], 0]);
    done();
    expect(changes(on)).toEqual([["web", { solid: { base: 0 } }]]);
    expect(view.camera.tilt).toBe(86);
  });
  it("keeps a slate's grid only the way it goes, and stays off it when it only goes up", async () => {
    const slate = diagram();
    slate.options.viewPort = { snapToGrid: true, gridSize: 20 };
    const { view, at, drag, on } = await side({ slate });
    view.camera = { ...view.camera, turn: 90 };
    const from = at(250, 300, 48), k = SCREEN.height / 2 / view.camera.half;
    drag(from, up(from, 0, tall(view, 50)))();
    expect(changes(on)).toEqual([["web", { solid: { base: 60 } }]]);
    view.refresh(); await settle();
    drag(from, up(from, 47 * k, 0))();
    // Its x, 150, is on no line of the grid and stays; its y goes to one.
    expect(changes(on)).toEqual([["web", { x: 150, y: 200 }]]);
  });
  it("means one thing for the whole of a drag, however the camera is moved meanwhile", async () => {
    const { view, at, fire, on } = await side({}, 60), from = at(250, 300, 48);
    fire("pointerdown", from); fire("pointermove", up(from, 0, 10));
    view.camera = { ...view.camera, tilt: 80 };
    fire("pointermove", up(from, 0, 20)); fire("pointerup", up(from, 0, 20));
    expect(changes(on)[0][1].solid).toBeUndefined();
  });
  it("tells the height at once, before it has changed", async () => {
    const { at, drag, host } = await side({}, 78), from = at(250, 300, 48);
    drag(from, up(from, 5, 0));
    await settle();
    expect(host.querySelector(".sbv-number")!.textContent).toBe("Raised 8 units");
    expect(host.querySelector<HTMLElement>(".sbv-plumb")!.closest(".sbv-hide")).toBeNull();
  });
  it("never changes its height below that: it stays under the pointer on its own level, and goes no more than five pixels of slate for one of the hand", async () => {
    for (const tilt of [30, 60, 66, 72, 77.9]) for (const pixels of [-60, 60]) {
      const { view, at, drag, on, item, host } = await side({}, tilt), from = at(250, 300, 48), before = [...item("web").at], done = drag(from, up(from, 0, pixels));
      await settle();
      const now = item("web").at, far = Math.hypot(now[0] - before[0], now[1] - before[1]) / ((2 * view.camera.half) / SCREEN.height), place = at(250 + now[0] - before[0], 300 - (now[1] - before[1]), 48);
      expect(now[2]).toBe(before[2]);
      expect(Math.hypot(place.x - from.x, place.y - (from.y - pixels))).toBeLessThan(1);
      expect(far).toBeLessThan(5 * Math.abs(pixels));
      expect(host.querySelector(".sbv-number")!.closest(".sbv-hide")).not.toBeNull();
      done();
      expect(changes(on)).toEqual([["web", { x: expect.any(Number), y: expect.any(Number) }]]);
      view.destroy();
    }
  });
  it("takes all that are chosen up by as much, and what rests on one of them comes along without a height of its own", async () => {
    const { view, at, drag, on, item } = await side(), web = item("web").at[2], from = at(250, 300, 48);
    view.select(["web", "queue"]);
    const done = drag(from, up(from, 0, tall(view, 52)));
    await settle();
    expect([item("web").at[2], item("queue").at[2]]).toEqual([60, 52]);
    done();
    expect(on.onEdit.mock.lastCall![0].message).toBe("Raise the notes");
    expect(changes(on)).toEqual([["web", { solid: { base: 60 } }], ["queue", { solid: { base: 52 } }]]);
    view.refresh(); await settle();
    view.select(["frame", "web"]);
    // The frame is what goes up, whichever of them the hand has.
    const both = drag(from, up(from, 0, tall(view, 30)));
    await settle();
    expect(on.onDrag.mock.lastCall![0]).toMatchObject({ ids: expect.arrayContaining(["frame", "web"]), base: 30 });
    expect(on.onDrag.mock.lastCall![0].ids[0]).toBe("frame");
    expect([item("frame").at[2], item("web").at[2]]).toEqual([30, web + 30]);
    both();
    expect(changes(on).filter(([, c]: any) => c.solid)).toEqual([["frame", { solid: { base: 30 } }]]);
  });
  it("raises a note that lies flat, with its lines, and leaves a locked one where it is", async () => {
    const slate = slateOf([note("p", 0, 0, 300, 200, { solidKind: "flat", text: "A photo", lines: [{ id: "l", parentId: "p", childId: "q", lineType: "straight" }] }), note("q", 500, 0, 200, 100, { text: "q" })], null) as StoredSlate;
    const { view, at, drag, on, scene, host, item } = await side({ slate }), from = at(150, 100, 0), foot = scene.lines[0].from[2];
    const done = drag(from, up(from, 0, tall(view, 90)));
    await settle();
    expect(scene.items.map((i: Item) => i.at[2])).toContain(90);
    expect(scene.lines[0].from[2]).toBeCloseTo(foot + 90);
    expect(host.querySelector(".sbv-number")!.textContent).toBe("Raised 90 units");
    done();
    expect(changes(on)).toEqual([["p", { solid: { base: 90 } }]]);
    slate.nodes[1].options.isLocked = true;
    view.refresh(); await settle();
    view.select(["p", "q"]);
    const z = item("q").at[2];
    drag(from, up(from, 0, tall(view, 90)));
    await settle();
    expect(item("q").at[2]).toBe(z);
  });
  it("does nothing for someone who only looks", async () => {
    const { view, at, drag, on, item } = await side({ readOnly: true }), from = at(250, 300, 48), before = [...item("web").at];
    drag(from, up(from, 0, tall(view, 100)))();
    await settle();
    expect(item("web").at).toEqual(before);
    expect(on.onEdit).not.toHaveBeenCalled(); expect(on.onDrag.mock.calls.filter(([drag]) => drag)).toEqual([]);
  });
  it("is shown to teammates as it is held, with the ones that go along", async () => {
    const { view, item } = await side(), who = { id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 } }, web = item("web").at[2];
    view.setPeers([{ ...who, drag: { ids: ["queue", "frame", "web"], dx: 10, dy: 0, base: 45 } }]);
    await settle();
    expect([item("queue").at[2], item("frame").at[2], item("web").at[2]]).toEqual([45, 45, web + 45]);
    // A build that comes while they hold it changes nothing of that.
    view.refresh();
    await settle();
    expect(item("queue").at[2]).toBe(45);
    view.setPeers([who]);
    await settle();
    expect([item("queue").at[2], item("web").at[2]]).toEqual([0, web]);
  });
  it("turns about what is looked at, not about the floor far behind it", async () => {
    const { view, at, drag } = await side({}, 84);
    // The middle of the screen is over the slate, on nothing.
    view.camera = { ...view.camera, z: view.camera.z + view.camera.half * 0.5 };
    const seen = () => { const p = at(700, 400, 20); return [p.x, p.y]; }, before = seen();
    drag({ x: 1190, y: 10 }, { x: 1090, y: 10 })();
    const after = seen();
    expect(Math.abs(after[0] - 600)).toBeLessThan(500);
    expect(Math.abs(after[1] - before[1])).toBeLessThan(120);
  });
});

describe("turning in several strokes", () => {
  it("goes about one place at every tilt, and a whole turn ends where it began", async () => {
    for (const tilt of [35, 55, 74, 84]) {
      const { view, at, drag } = await mount(), seen = () => [[0, 0, 0], [250, 300, 48], [900, 700, 0]].flatMap(([x, y, z]) => { const p = at(x, y, z); return [p.x, p.y]; });
      view.camera = { ...view.camera, tilt, turn: 27 };
      const before = seen(), places = new Set<string>();
      for (let stroke = 0; stroke < 8; stroke++) { drag({ x: 1190, y: 10 }, { x: 1190 - 45 / 0.35, y: 10 })(); await settle(); const { x, y, z } = view.camera; places.add([x, y, z].map((v) => v.toFixed(6)).join()); }
      expect(places.size).toBe(1);
      seen().forEach((v, i) => expect(Math.abs(v - before[i])).toBeLessThan(0.01));
      view.destroy();
    }
  });
  it("goes about what is looked at then, once the slate was panned or something moved", async () => {
    const { view, drag, fire } = await mount(), turn = () => { drag({ x: 1190, y: 10 }, { x: 1100, y: 10 })(); const { x, y, z } = view.camera; return [x, y, z]; };
    view.camera = { ...view.camera, tilt: 74 };
    const first = turn();
    fire("wheel", { x: 600, y: 400 }, { deltaX: 300, deltaY: 200 });
    expect(turn()).not.toEqual(first);
    expect((view as any).about).not.toBeNull();
    view.refresh(["web"]);
    await settle();
    expect((view as any).about).toBeNull();
  });
});

describe("tops in one plane", () => {
  const high = { solidThickness: 40 };
  it("are painted in the slate's order, with what is in a hand in front, and no height is another", async () => {
    const slate = slateOf([note("a", 0, 0, 200, 100, high), note("b", 100, 40, 200, 100, high), note("c", 250, 60, 200, 100, high), note("alone", 0, 400, 100, 100, high), note("on", 270, 80, 20, 20), note("higher", 60, 60, 60, 60, { solidBase: 90, solidThickness: 40 })], null) as StoredSlate, { view, item, at, drag } = await mount({ slate }, createStubEngine(resolveSolids)), front = (...ids: string[]) => ids.map((id) => item(id).front);
    expect(front("a", "b", "c", "alone")).toEqual([0, 1, 2, 0]);
    // What stands on one of them, or is higher over it, is not behind it.
    expect(item("on").front).toBeGreaterThanOrEqual(2);
    expect(item("higher").front).toBeGreaterThanOrEqual(1);
    const tall = ["a", "b", "c"].map((id) => [item(id).at[2], item(id).tall]);
    expect(tall).toEqual([[0, 1], [0, 1], [0, 1]]);
    // A click takes the one that is seen.
    expect(view.content.hit({ from: [150, -70, 1000], way: [0, 0, -1] })!.id).toBe("p:b");
    view.camera = { ...view.camera, tilt: 40, turn: 0 };
    const from = at(20, 20, 40);
    drag(from, at(40, 25, 40)); await settle();
    expect(item("a").front).toBeGreaterThan(item("b").front!);
    expect(view.content.hit({ from: [170, -75, 1000], way: [0, 0, -1] })!.id).toBe("p:a");
    expect(["a", "b", "c"].map((id) => [item(id).at[2], item(id).tall])).toEqual(tall);
  });
  it("are the same for somebody else, whose hand it is not", async () => {
    const slate = slateOf([note("a", 0, 0, 200, 100, high), note("b", 100, 40, 200, 100, high)], null) as StoredSlate, { view, item } = await mount({ slate }, createStubEngine(resolveSolids));
    view.setPeers([{ id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 }, drag: { ids: ["a"], dx: 10, dy: 0 } }]);
    await settle();
    expect(item("a").front).toBeGreaterThan(item("b").front!);
    view.setPeers([]);
    await settle();
    expect([item("a").front, item("b").front]).toEqual([0, 1]);
  });
});

describe("the dark round a note's foot", () => {
  it("is there where it stands on something, fades with the first two units it is raised, and is not in the air", async () => {
    const slate = slateOf([note("floor", 0, 0, 100, 100), note("a", 200, 0, 100, 100, { solidBase: 1 }), note("b", 400, 0, 100, 100, { solidBase: 200 }), note("frame", 0, 300, 600, 400), note("on", 50, 350, 100, 100), note("hangs", 250, 350, 100, 100, { solidBase: 45 }), note("low", 400, 350, 100, 100, { solidBase: 40 })], null) as StoredSlate, { view, item, at, drag } = await mount({ slate }, createStubEngine(resolveSolids)), dark = (...ids: string[]) => ids.map((id) => item(id).afloat);
    expect(dark("floor", "a", "b", "frame", "on", "hangs", "low")).toEqual([0, 0.5, 1, 0, 0, 1, 0]);
    // On the frame while it is moved about there, and gone once it is carried off it; and what is raised lets go of the floor.
    view.camera = { ...view.camera, tilt: 40, turn: 0 };
    const from = at(100, 400, 80);
    drag(from, at(150, 420, 80)); await settle();
    expect(dark("on")).toEqual([0]);
    drag(from, at(100, 100, 80)); await settle();
    view.setPeers([{ id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 }, drag: { ids: ["frame"], base: 60 } }]);
    await settle();
    expect(dark("frame", "low")).toEqual([1, 1]);
  });
});

describe("a note's height, whatever stands beside it", () => {
  const heights = (scene: any) => scene.items.filter((i: Item) => i.shape).map((i: Item) => [i.at[2], Math.round(i.shape!.max[2] * i.tall * 100) / 100]);
  const CYAN = { backgroundColor: "#ffcc00" }, engine = () => createStubEngine(resolveSolids);
  const store = (slate: StoredSlate, operations: any[]) => { for (const { target, changes: { x, y, solid } } of operations) { const { options } = slate.nodes.find((n) => n.options.id === target.ids[0])!; if (x !== undefined) options.xPos = x; if (y !== undefined) options.yPos = y; if (solid?.base !== undefined) options.solidBase = solid.base; } };

  it("is its number half under a raised one, half in a thick one, and when somebody raises the one beside it", async () => {
    for (const more of [{ solidBase: 200 }, { solidThickness: 240 }, { solidBase: 40 }, { solidBase: 30, solidThickness: 60 }]) {
      const slate = slateOf([note("other", 0, 0, 240, 160, more), note("db", 180, 20, 130, 150, CYAN)], null) as StoredSlate, { scene, view, at, drag } = await mount({ slate }, engine());
      expect(heights(scene)[1]).toEqual([0, 40]);
      view.camera = { ...view.camera, tilt: 50 };
      const from = at(290, 100, 40);
      drag(from, at(250, 100, 40));
      await settle();
      expect(heights(scene)[1]).toEqual([0, 40]);
      view.destroy();
    }
    const slate = slateOf([note("other", 0, 0, 240, 160), note("db", 180, 20, 130, 150, CYAN)], null) as StoredSlate, { scene, view } = await mount({ slate }, engine());
    expect(heights(scene)[1][1]).toBeLessThanOrEqual(48);
    slate.nodes[0].options.solidBase = 260;
    view.refresh(["other"]);
    await settle();
    expect(heights(scene)).toEqual([[260, 40], [0, 40]]);
  });
  it("is a small step more over others that are as high, smaller with each in a pile, and never two in one plane", async () => {
    const pile = Array.from({ length: 30 }, (_, i) => note(`n${String(i).padStart(2, "0")}`, i * 20, i * 12, 200, 150, i % 2 ? CYAN : {})), { scene } = await mount({ slate: slateOf(pile, null) as StoredSlate }, engine()), tall = heights(scene).map(([, z]: number[]) => z);
    expect(tall[0]).toBe(40);
    expect(tall[1] - 40).toBeGreaterThanOrEqual(2); expect(tall[1] - 40).toBeLessThanOrEqual(8);
    tall.slice(1).forEach((z: number, i: number) => { expect(z).toBeGreaterThan(tall[i]); expect(z - tall[i]).toBeLessThanOrEqual(8); });
    expect(tall[29]).toBeLessThan(72);
  });
  it("has no step while a hand gives it a thickness: what is drawn is what the label says, and stays so once let go", async () => {
    const slate = slateOf([note("low", 0, 0, 240, 160), note("db", 180, 20, 130, 150, CYAN)], null) as StoredSlate, { scene, view } = await mount({ slate }, engine());
    view.setPeers([{ id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 }, drag: { ids: ["db"], thickness: 90 } }]);
    await settle();
    expect(heights(scene)[1]).toEqual([0, 90]);
  });
  it("stands where it says on a note that is a step taller itself", async () => {
    const { scene } = await mount({ slate: slateOf([note("first", 0, 0, 400, 300, { solidBase: 0 }), note("plate", 300, 0, 500, 300, CYAN), note("top", 500, 60, 200, 100)], null) as StoredSlate }, engine()), [, plate, top] = heights(scene);
    expect(plate[1]).toBeGreaterThan(41);
    expect(top).toEqual([40, 40]);
  });
  it("stays when it is let go wholly under a raised one, with one undo's worth of change, and it can be taken out again", async () => {
    const slate = slateOf([note("raised", 0, 0, 420, 300, { solidBase: 300 }), note("db", 620, 80, 130, 150, CYAN), note("words", 900, 80, 100, 40, { text: "Words", backgroundColor: "transparent", borderWidth: 0 })], null) as StoredSlate;
    const { scene, view, at, drag, on } = await mount({ slate }, engine()), last = () => on.onEdit.mock.lastCall![0].operations;
    view.camera = { ...view.camera, tilt: 40, turn: 0 };
    const from = at(685, 155, 40);
    drag(from, at(205, 155, 40))();
    expect(on.onEdit).toHaveBeenCalledTimes(1);
    expect(last()).toEqual([{ kind: "update_nodes", target: { ids: ["db"] }, changes: { x: expect.closeTo(140, 3), y: expect.closeTo(80, 3), solid: { base: 0 } } }]);
    store(slate, last());
    view.refresh(["db"]);
    await settle();
    expect(heights(scene)[1]).toEqual([0, 40]);
    // Half under it, or on a frame that lies on the floor, there is nothing to say.
    slate.nodes[1].options.xPos = 620; delete slate.nodes[1].options.solidBase;
    view.refresh(["db"]); await settle();
    drag(from, at(440, 155, 40))();
    expect(last()[0].changes.solid).toBeUndefined();
    delete slate.nodes[0].options.solidBase;
    view.refresh(); await settle();
    drag(from, at(205, 155, 40))();
    expect(last()[0].changes.solid).toBeUndefined();
  });
  it("keeps what lies on a raised note on it while it is moved about there, and when the two are moved together", async () => {
    const slate = slateOf([note("raised", 0, 0, 420, 300, { solidBase: 300 }), note("on", 40, 40, 100, 100, CYAN)], null) as StoredSlate, { scene, view, at, drag, on } = await mount({ slate }, engine());
    view.camera = { ...view.camera, tilt: 40, turn: 0 };
    expect(heights(scene)[1][0]).toBe(340);
    const from = at(90, 90, 380);
    drag(from, at(250, 150, 380))();
    expect(on.onEdit.mock.lastCall![0].operations[0].changes.solid).toBeUndefined();
    view.refresh(); await settle();
    view.select(["raised", "on"]);
    drag(from, at(400, 150, 380))();
    for (const { changes } of on.onEdit.mock.lastCall![0].operations) expect(changes.solid).toBeUndefined();
  });
  it("leaves words on the floor that lie half under a raised note, and on top of a thick one", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(new Proxy({}, { get: (_, key) => (key === "measureText" ? (text: string) => ({ width: text.length * 7 }) : () => undefined), set: () => true }) as any);
    for (const [more, high] of [[{ solidBase: 200 }, 0], [{ solidThickness: 240 }, 240]] as const) {
      const { scene, view } = await mount({ slate: slateOf([note("other", 100, 100, 200, 100, more), note("words", 0, 120, 200, 40, { text: "Words that lie over an edge", backgroundColor: "transparent", borderWidth: 0 })], null) as StoredSlate }, engine()), [said] = (scene.stickers as Sticker[]).filter(({ kind }) => kind === "words");
      expect(Math.abs(scene.items[said.item].at[2] + said.z - high)).toBeLessThan(1);
      view.destroy();
    }
  });
});

describe("what the camera has room for", () => {
  const inside = (view: any, item: Item) => { const { min, max } = item.shape!, { reach } = view; for (const i of [0, 1, 2]) { const k = i === 2 ? item.tall : 1; expect(item.at[i] + min[i] * k).toBeGreaterThanOrEqual(reach.min[i]); expect(item.at[i] + max[i] * k).toBeLessThanOrEqual(reach.max[i]); } };
  it("is all that is drawn: a note dragged far away, raised high, or thick, by hand or by a teammate", async () => {
    const { view, at, drag, item } = await mount();
    drag(at(250, 300, 48), at(250, 9000, 48));
    await settle();
    expect(item("web").at[1]).toBeLessThan(-8000);
    inside(view, item("web"));
    const other = await mount(), who = { id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 } };
    for (const change of [{ dx: -7000, dy: 5000 }, { base: 4000 }, { thickness: 3000 }]) {
      other.view.setPeers([{ ...who, drag: { ids: ["frame"], ...change } }]);
      await settle();
      inside(other.view, other.item("frame")); inside(other.view, other.item("web"));
    }
  });
  it("grows in steps, so that the light is not set anew with every move, and shrinks with the next build", async () => {
    const { view } = await mount(), who = { id: "p1", name: "Ada", color: "#ff0000", cursor: { x: 0, y: 0 } }, seen = new Set<string>(), first = JSON.stringify((view as any).reach);
    for (let dx = 0; dx <= 3000; dx += 20) { view.setPeers([{ ...who, drag: { ids: ["web"], dx, dy: 0 } }]); await settle(); seen.add(JSON.stringify((view as any).reach)); }
    expect(seen.size).toBeGreaterThan(2); expect(seen.size).toBeLessThan(10);
    view.setPeers([who]); view.refresh(); await settle();
    expect(JSON.stringify((view as any).reach)).toBe(first);
  });
  it("has a layer that was hidden while the slate was built", async () => {
    const slate = slateOf([note("A", 0, 0, 500, 200, { text: "Top" }), note("a", 20, 20, 100, 80, { text: "a" }), note("B", 0, 3000, 500, 200, { text: "Below" }), note("b", 20, 3020, 100, 80, { text: "b" })], null) as StoredSlate;
    const { view, item } = await mount({ slate });
    view.setLayers({ spread: 0, hidden: ["B"] });
    view.refresh(); await settle();
    view.setLayers({ spread: 0, hidden: [] });
    await settle();
    inside(view, item("b"));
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
  describe("under a finger", () => {
    const finger = (pointerId = 1) => ({ pointerId, pointerType: "touch" });
    /** With its arrow drawn at this place. */
    const ready = async () => {
      const all = await mount();
      all.view.select(["web"]);
      await settle();
      const top = knob(all.host, 0), on = (x: number, y: number) => { top.getBoundingClientRect = () => ({ x: x - 14, y: y - 14, width: 28, height: 28 }) as DOMRect; return { x, y }; };
      const [x, y, z] = all.item("web").at, face = all.at(x + 10, -y + 10, z + all.item("web").shape!.max[2]);
      return { ...all, top, arrow: on, face };
    };
    it("changes the thickness by its arrow", async () => {
      const { top, arrow, fire, on } = await ready(), p = arrow(1100, 700);
      fire("pointerdown", p, { ...finger(), on: top });
      fire("pointermove", { x: p.x, y: p.y - 60 }, finger());
      fire("pointerup", { x: p.x, y: p.y - 60 }, finger());
      expect(on.onEdit.mock.lastCall![0].operations[0].changes.solid.thickness).toBeGreaterThan(40);
    });
    it("moves the note when it lies on the note, though the browser takes it for the arrow", async () => {
      const { top, arrow, face, fire, on, item } = await ready();
      arrow(face.x + 10, face.y);
      fire("pointerdown", face, { ...finger(), on: top });
      for (const more of [20, 60]) fire("pointermove", { x: face.x + more, y: face.y + more }, finger());
      await settle();
      expect(item("web").tall).toBe(1);
      fire("pointerup", { x: face.x + 60, y: face.y + 60 }, finger());
      expect(Object.keys(on.onEdit.mock.lastCall![0].operations[0].changes).sort()).toEqual(["x", "y"]);
      // Two quick taps there don't give it another thickness either.
      const { length } = on.onEdit.mock.calls;
      top.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
      expect(on.onEdit.mock.calls.length).toBe(length);
    });
    it("leaves the thickness when it comes down beside the arrow and beside the note", async () => {
      const { top, arrow, fire, on } = await ready(), p = arrow(1100, 700);
      fire("pointerdown", { x: p.x + 30, y: p.y }, { ...finger(), on: top });
      fire("pointermove", { x: p.x + 30, y: p.y - 60 }, finger());
      fire("pointerup", { x: p.x + 30, y: p.y - 60 }, finger());
      expect(on.onEdit).not.toHaveBeenCalled();
    });
    it("moves the slate with a second one, wherever the two are, and takes back what the first had begun", async () => {
      for (const [first, second] of [["arrow", "floor"], ["note", "floor"], ["floor", "arrow"]] as const) {
        const { view, top, arrow, face, fire, on, item } = await ready(), said = `${first}, then ${second}`, before = [...item("web").at, item("web").tall], places = { arrow: arrow(1100, 700), note: face, floor: { x: 60, y: 740 } };
        const press = (id: number, what: keyof typeof places) => fire("pointerdown", places[what], { ...finger(id), ...(what === "arrow" && { on: top }) }), from = places[first];
        press(1, first);
        fire("pointermove", { x: from.x, y: from.y - 40 }, finger(1));
        await settle();
        if (first !== "floor") expect([...item("web").at, item("web").tall], said).not.toEqual(before);
        press(2, second);
        const { half } = view.camera;
        fire("pointermove", { x: from.x + (first === "floor" ? -50 : 100), y: from.y - 40 }, finger(1));
        await settle();
        expect([...item("web").at, item("web").tall], said).toEqual(before);
        expect(view.camera.half, said).toBeLessThan(half);
        fire("pointerup", from, finger(1));
        fire("pointermove", { x: 300, y: 300 }, finger(2));
        fire("pointerup", { x: 300, y: 300 }, finger(2));
        expect(on.onEdit, said).not.toHaveBeenCalled();
        view.destroy();
      }
    });
    it("is offered no arrows for a note smaller than they are", async () => {
      const { view, host, root, face, fire } = await ready(), shown = () => !host.querySelector(".sbv-handles")!.classList.contains("sbv-hide");
      const far = async (times: number) => { for (let i = 0; i < times; i++) { root.dispatchEvent(new WheelEvent("wheel", { deltaY: 400, ctrlKey: true, bubbles: true, cancelable: true, clientX: face.x, clientY: face.y })); await settle(); } };
      await far(12);
      const px = 200 * (SCREEN.height / 2 / view.camera.half);
      expect(px).toBeLessThan(28);
      expect(shown()).toBe(true);
      fire("pointerdown", { x: 5, y: 5 }, finger());
      fire("pointercancel", { x: 5, y: 5 }, finger());
      view.select([]); view.select(["web"]);
      await settle();
      expect(shown()).toBe(false);
    });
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
  it("goes on drawing when a chosen hole leaves nothing of what it cuts, and turns as it is told", async () => {
    // A plate with a smaller part on it; the plate, still chosen, is turned into a hole.
    const made = (more = {}) => slateOf([note("a-boss", 220, 120, 160, 160), note("plate", 0, 0, 600, 400, more)]) as StoredSlate;
    const slate = made(), { host, view, scene, key, on } = await mount({ slate }, createStubEngine(resolveSolids));
    view.select(["plate"]);
    await settle();
    Object.assign(slate, made({ solidKind: "cut" }));
    view.refresh();
    await settle();
    expect([...view.content.parts.keys()]).toEqual([]);
    expect(view.content.selected.has("plate")).toBe(true);
    // No handles, no step from the keyboard, and the view still turns.
    expect(host.querySelector(".sbv-number")?.closest(".sbv-hide") || !host.querySelector(".sbv-number")).toBeTruthy();
    key("PageUp");
    expect(on.onEdit).not.toHaveBeenCalled();
    const frames = scene.frames;
    view.view("front");
    await settle();
    expect(scene.frames).toBeGreaterThan(frames + 5);
    expect(view.camera).toMatchObject(ANGLES.front);
    view.view("top");
    await settle();
    expect(view.camera).toMatchObject(ANGLES.top);
  });
  it("finds, names and measures a hole by the part that is left when it takes a smaller one away", async () => {
    // The small part goes whole, and its id sorts first; the base under it is what the hole is in.
    const slate = slateOf([note("base", 0, 0, 800, 400), note("a-boss", 350, 150, 100, 100), note("h", 300, 100, 200, 200, { solidKind: "cut" })]) as StoredSlate;
    const { host, view, on, click, at } = await mount({ slate }, createStubEngine(resolveSolids));
    expect([...view.content.parts.keys()]).toEqual(["base"]);
    click(at(400, 200, 30));
    expect(on.onSelect.mock.lastCall).toEqual([["h"]]);
    await settle();
    expect(host.querySelector(".sbv-number")!.textContent).toBe("Through");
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

describe("what the flat slate shows, seen in 3D", () => {
  /** A pen that draws nothing, so that words have a size. */
  const penned = () => { const pen: any = new Proxy({}, { get: (_, key) => (key === "measureText" ? (text: string) => ({ width: text.length * 7 }) : () => undefined), set: () => true }); vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen); };
  const topOf = ({ at, tall, shape }: Item) => at[2] + shape.max[2] * tall;
  const drawing = (inside: string) => note("art", 100, 100, 200, 200, { shape: "custom", svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${inside}</svg>` });
  const AREAS = '<path fill="#ff0000" d="M10 10h30v30h-30z"/><path fill="#00aa00" d="M60 60h30v30h-30z"/>';

  it("has the lines, words and shades of a drawing on its pieces and round them", async () => {
    for (const more of ['<path fill="none" stroke="#0000ff" stroke-width="4" d="M0 50h100"/>', '<text x="5" y="50">Words</text>', '<g style="stroke: #123456"><path d="M0 5h100"/></g>', '<defs><linearGradient id="g"><stop stop-color="#fff"/></linearGradient></defs>']) {
      const { scene, view } = await mount({ slate: slateOf([drawing(AREAS + more)], null) as StoredSlate }, solidEngine());
      expect(view.content.parts.size).toBe(2);
      const [sheet, ...rest] = scene.stickers as Sticker[];
      expect(rest).toEqual([]);
      expect([sheet.kind, sheet.w, sheet.h]).toEqual(["fill", 200, 200]);
      // It lies where the note does, whichever piece it hangs on, at the drawing's foot.
      const { at } = scene.items[sheet.item];
      expect([at[0] + sheet.x, at[1] + sheet.y, sheet.z]).toEqual([200, -200, 0]);
      // Both pieces have it on their tops, each its own share of the same picture.
      expect(scene.items.map((item: Item) => item.fill?.uv)).toEqual([sheet.uv, sheet.uv]);
      expect(scene.items.map((item: Item) => item.fill?.bare)).toEqual([true, true]);
      view.destroy();
    }
  });
  it("leaves a drawing of plain areas as it is: its pieces are all of it", async () => {
    for (const inside of [AREAS, AREAS.replace("<path", '<path stroke="none"')]) {
      const { scene, view } = await mount({ slate: slateOf([drawing(inside)], null) as StoredSlate }, solidEngine());
      expect(scene.stickers).toHaveLength(0);
      expect(scene.items.map((item: Item) => item.fill)).toEqual([null, null]);
      view.destroy();
    }
  });
  it("has words over the edge of a note, and over two of them, on top and not inside", async () => {
    penned();
    const words = (id: string, x: number) => note(id, x, 120, 200, 40, { text: "Words that lie over an edge", backgroundColor: "transparent", borderWidth: 0 });
    const { scene } = await mount({ slate: slateOf([note("left", 100, 100, 200, 100), note("right", 300, 100, 200, 100), words("edge", 0), words("both", 200), words("floor", 900)], null) as StoredSlate }, createStubEngine(resolveSolids));
    const [left, right] = scene.items as Item[], [edge, both, floor] = [...scene.stickers as Sticker[]].filter(({ kind }) => kind === "words").map((s) => scene.items[s.item].at[2] + s.z);
    expect(topOf(left)).toBeGreaterThan(10);
    expect(edge).toBeGreaterThanOrEqual(topOf(left));
    expect(both).toBeGreaterThanOrEqual(topOf(right));
    expect(floor).toBeLessThan(1);
  });
  it("leaves words where they are that touch nothing, whatever color the note would have if it could be seen", async () => {
    penned();
    // The note is as wide as the one beside it is far, and its words end well before.
    const words = note("words", 100, 100, 800, 40, { text: "Title", textXAlign: "left", backgroundColor: "#ffffff", opacity: 0, borderWidth: 0 });
    const { scene } = await mount({ slate: slateOf([note("tall", 700, 100, 200, 200), words], null) as StoredSlate }, createStubEngine(resolveSolids));
    const [said] = [...scene.stickers as Sticker[]].filter(({ kind }) => kind === "words");
    expect(scene.items[said.item].at[2] + said.z).toBeLessThan(1);
  });
  it("has a note over the ones it is painted over, as long as nobody gave it a height", async () => {
    const over = (options = {}) => slateOf([note("low", 100, 100, 200, 200), note("high", 200, 200, 200, 200, { backgroundColor: "#ffcc00", ...options }), note("alone", 900, 100, 200, 200)], null) as StoredSlate;
    const { item } = await mount({ slate: over() }, createStubEngine(resolveSolids));
    expect(topOf(item("high"))).toBeGreaterThan(topOf(item("low")) + 1);
    expect(topOf(item("alone"))).toBe(topOf(item("low")));
    // Its foot stays where it is.
    expect(item("high").at[2]).toBe(item("alone").at[2]);
    const set = await mount({ slate: over({ solidThickness: 5 }) }, createStubEngine(resolveSolids));
    expect(topOf(set.item("high"))).toBeCloseTo(5, 3);
    const same = await mount({ slate: { ...over(), options: { ...over().options, space3d: { v: 1, mmPerUnit: 0.1, unit: "mm", thickness: 12 } } } as StoredSlate }, createStubEngine(resolveSolids));
    expect(topOf(same.item("high"))).toBeCloseTo(12, 3);
  });
  it("shows the slate flat first, and works out what lies over what after that", async () => {
    const { Content } = await import("../../src/solid/view/content"), real = Content.prototype.piling, seen: string[] = [];
    const spy = vi.spyOn(Content.prototype, "piling").mockImplementation(function* (this: any) { seen.push(document.querySelector<HTMLElement>(".sbv")!.style.visibility); yield* real.call(this); });
    const { view, item } = await mount({ slate: slateOf([note("low", 100, 100, 200, 200), note("high", 200, 200, 200, 200, { backgroundColor: "#ffcc00" })], null) as StoredSlate }, createStubEngine(resolveSolids));
    expect(seen).toEqual([""]);
    expect(topOf(item("high"))).toBeGreaterThan(topOf(item("low")) + 1);
    // A later build is seen as it will be from its first picture on.
    view.refresh(["high"]);
    await settle();
    expect(topOf(item("high"))).toBeGreaterThan(topOf(item("low")) + 1);
    spy.mockRestore();
  });
  describe("a smart component's board, which is no note", () => {
    const board = (title: string, box: object | null, more = {}) => ({ model: { kind: "workshop", workshop: { title } }, ...(box && { box }), ...more });
    const withBoards = (notes = [note("a", 0, 0, 100, 100)], more = {}) => ({ ...slateOf(notes, null), creative: board("Retro", { x: 200, y: 0, width: 700, height: 450 }), boards: { b2: board("Votes", { x: 1000, y: 100, width: 300, height: 200 }), b3: board("Plan", null, { origin: { x: 0, y: 600 } }) }, ...more }) as unknown as StoredSlate;
    /** Where each lies: its middle on the slate, its size, and how high. */
    const boards = (scene: any) => ([...scene.stickers as Sticker[]]).filter(({ item }) => !scene.items[item].shape).map(({ item, w, h }) => { const [x, y, z] = scene.items[item].at; return { x, y: -y, w, h, z }; });
    it("lies where the canvas draws it, the first and every further one, each under its own title and in view", async () => {
      const said: string[] = [], pen: any = new Proxy({}, { get: (_, key) => (key === "measureText" ? (text: string) => ({ width: text.length * 7 }) : key === "fillText" ? (text: string) => said.push(text) : () => undefined), set: () => true });
      vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen);
      const { scene, view } = await mount({ slate: withBoards() }, createStubEngine(resolveSolids));
      // (the last says no size, so it has a usual one at its own place)
      expect(boards(scene)).toEqual([{ x: 550, y: 225, w: 700, h: 450, z: 0 }, { x: 1150, y: 200, w: 300, h: 200, z: 0 }, { x: 320, y: 800, w: 640, h: 400, z: 0 }]);
      for (const title of ["Retro", "Votes", "Plan"]) expect(said).toContain(title);
      view.view("top");
      await settle();
      const { x, y, width, height } = view.frame2d();
      expect(x).toBeLessThan(0);
      expect(x + width).toBeGreaterThan(1300);
      expect(y + height).toBeGreaterThan(1000);
    });
    it("lies on a note that holds it, and a small note in its place stands through it", async () => {
      penned();
      const { scene, item } = await mount({ slate: withBoards([note("frame", 150, -50, 900, 600), note("small", 300, 100, 60, 60, { backgroundColor: "#ffcc00" })], { boards: {} }) }, createStubEngine(resolveSolids));
      expect(boards(scene)[0].z).toBeCloseTo(topOf(item("frame")), 3);
      expect(topOf(item("small"))).toBeGreaterThan(boards(scene)[0].z + 1);
    });
    it("is not chosen or moved here: a drag on it turns the slate, and two quick taps open it in 2D", async () => {
      penned();
      const { view, on, at, drag, click } = await mount({ slate: withBoards() }, createStubEngine(resolveSolids)), here = at(550, 225), turn = view.camera.turn;
      drag(here, { x: here.x + 60, y: here.y })();
      await settle();
      expect(view.camera.turn).not.toBeCloseTo(turn);
      now += 1000;
      const again = at(550, 225);
      click(again);
      expect(view.content.selected.size).toBe(0);
      click(again);
      expect([on.onSelect.mock.calls, on.onEdit.mock.calls, on.onDrag.mock.calls.filter(([what]) => what), on.onOpenIn2D.mock.calls]).toEqual([[], [], [], [["main"]]]);
    });
  });
  it("has a border's dashes, and the lines it has inside the outline, painted on the note's top", async () => {
    const dashes: number[][] = [];
    const pen: any = new Proxy({}, { get: (_, key) => (key === "setLineDash" ? (dash: number[]) => dashes.push(dash) : key === "measureText" ? () => ({ width: 7 }) : key === "getTransform" ? () => ({ a: 1, b: 0 }) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen);
    vi.stubGlobal("Path2D", class { addPath() {} rect() {} roundRect() {} moveTo() {} lineTo() {} closePath() {} });
    const CAN = "M0 14A50 14 0 0 1 100 14L100 86A50 14 0 0 1 0 86ZM0 14A50 14 0 0 1 100 14A50 14 0 0 1 0 14";
    const { item, scene } = await mount({ slate: slateOf([note("plain", 0, 0, 100, 100, { borderWidth: 2 }), note("dashed", 200, 0, 100, 100, { borderWidth: 2, borderStyle: "dashed" }), note("can", 400, 0, 100, 100, { text: "Store", borderWidth: 2, shape: "custom", vectorPath: CAN, solidForm: "slab" })], null) as StoredSlate }, createStubEngine(resolveSolids));
    expect([item("plain").fill, item("plain").border !== null]).toEqual([null, true]);
    expect([item("dashed").fill !== null, item("dashed").border]).toEqual([true, null]);
    // The near rim is inside the outline: it is on a sheet over the top, and round it. The band along the edge stays.
    expect([item("can").fill !== null, item("can").border !== null]).toEqual([true, true]);
    expect(scene.stickers.filter((s: Sticker) => s.kind === "fill").map((s: Sticker) => [scene.items[s.item] === item("can"), s.w, s.h])).toEqual([[true, 100, 100]]);
    expect(scene.stickers.filter((s: Sticker) => s.kind === "words" && scene.items[s.item] === item("can"))).toHaveLength(1);
    expect(dashes.filter((dash) => dash.length === 2 && Math.abs(dash[0] - 3 * dash[1]) < 1e-9 && dash[1] >= 2).length).toBeGreaterThan(0);
    vi.unstubAllGlobals();
  });
  it("has a drawn box's words in the middle of its top once it stands, and where 2D has them beside what lies there or as an outline", async () => {
    const pen: any = new Proxy({}, { get: (_, key) => (key === "measureText" ? (text: string) => ({ width: 7 * text.length }) : key === "getTransform" ? () => ({ a: 1, b: 0 }) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen);
    vi.stubGlobal("Path2D", class { addPath() {} rect() {} roundRect() {} moveTo() {} lineTo() {} closePath() {} });
    const NODE = "M0 20L80 20L80 100L0 100ZM0 20L20 0L100 0L80 20ZM80 20L100 0L100 80L80 100Z", node = (id: string, x: number, more = {}) => note(id, x, 0, 200, 200, { text: "Server", shape: "custom", vectorPath: NODE, fillRule: "nonzero", solidForm: "box", ...more });
    const { scene, view } = await mount({ slate: slateOf([node("free", 0), node("holds", 400), note("on", 420, 120, 60, 60), node("flat", 800, { solidForm: "slab" })], null) as StoredSlate }, createStubEngine(resolveSolids));
    const from = (id: string) => { const { view: { content } } = { view } as any, i = content.entries.findIndex((e: any) => e.part?.noteIds.includes(id)), said = scene.stickers.find((s: Sticker) => s.kind === "words" && s.item === i)!, o = content.noteOf(id); return [said.x + scene.items[i].at[0] - o.x - o.w / 2, said.y + scene.items[i].at[1] + o.y + o.h / 2].map(Math.round); };
    expect(from("free")).toEqual([0, 0]);
    expect(from("holds")).toEqual(from("flat"));
    expect(from("flat")).not.toEqual([0, 0]);
    vi.unstubAllGlobals();
  });
  it("draws a dashed line and a dotted one as they are", async () => {
    const slate = slateOf([note("a", 0, 0, 100, 100), note("b", 400, 0, 100, 100)]) as StoredSlate;
    slate.nodes[0].relationships = { ...slate.nodes[0].relationships, associations: ["", "dashed", "dotted", "solid"].map((lineDash, i) => ({ id: `l${i}`, parentId: "a", childId: "b", lineType: "straight", ...(lineDash && { lineDash }) })) } as any;
    const { scene } = await mount({ slate });
    expect(scene.lines.map((line: any) => line.dash ?? 0)).toEqual([0, 1, 2, 0]);
  });
  it("draws words again twice a second at most while the wheel turns, and once more when it stops", async () => {
    const { view, root } = await mount(), painted = vi.spyOn(view.content, "paint");
    for (let i = 0; i < 125; i++) { root.dispatchEvent(new WheelEvent("wheel", { deltaY: i < 63 ? -14 : 14, ctrlKey: true, bubbles: true, cancelable: true })); frame(); }
    expect(painted.mock.calls.length).toBeGreaterThan(1);
    expect(painted.mock.calls.length).toBeLessThan(6);
    painted.mockClear();
    root.dispatchEvent(new WheelEvent("wheel", { deltaY: -40, ctrlKey: true, bubbles: true, cancelable: true }));
    await settle();
    expect(painted).toHaveBeenCalledTimes(1);
    expect(root.dataset.state).toBe("still");
  });
  it("finds places for a thousand names without a look at every note for each", async () => {
    penned();
    looked.at = 0;
    const { view } = await mount({ slate: slateOf(Array.from({ length: 1000 }, (_, i) => note(`n${i}`, (i % 40) * 100, Math.floor(i / 40) * 100, 80, 80, { text: `Name ${i}` }))) as StoredSlate });
    await Promise.all([view.shot({ frame: view.frame2d(), turn: 0, tilt: 80, rise: 1, lens: 0 }, { ms: 0 }), settle()]);
    await settle();
    // (a look at all of them for one name alone is 4,000 or more)
    expect(looked.at).toBeGreaterThan(0);
    expect(looked.at).toBeLessThan(150000);
  });
  it("keeps the names where no rule of the page reaches them, with styles of their own, and they follow the hand", async () => {
    penned();
    const { view, root, drag } = await mount({ phone: true, slate: slateOf([note("a", 0, 0, 200, 200, { text: "A" }), note("b", 400, 0, 200, 200, { text: "B" })]) as StoredSlate });
    await Promise.all([view.shot({ frame: { x: -200, y: -200, width: 1000, height: 700 }, turn: 20, tilt: 70, rise: 1, lens: 0 }, { ms: 0 }), settle()]);
    await settle();
    expect(document.querySelector(".sbv-sign")).toBe(null);
    const tree = [...root.querySelectorAll("*")].map((el) => el.shadowRoot).find(Boolean)!, places = () => [...tree.querySelectorAll<HTMLElement>(".sbv-sign:not(.sbv-hide)")].map((el) => [el.textContent, el.style.transform]).sort(), before = places();
    expect([before.map(([name]) => name), tree.querySelector("style")!.textContent!.includes(".sbv-sign{"), tree.host.hasAttribute("data-phone"), root.querySelector("style")!.textContent!.includes(".sbv-sign")]).toEqual([["A", "B"], true, true, false]);
    const up = drag({ x: 600, y: 700 }, { x: 700, y: 700 });
    frame();
    expect(places().map(([name, at], i) => [name, at === before[i][1]])).toEqual([["A", false], ["B", false]]);
    up();
    await settle();
  });
  it("has the words that can be read of a very large slate, and only those", async () => {
    penned();
    const { view, scene, on } = await mount({ phone: true, slate: slateOf(Array.from({ length: 625 }, (_, i) => note(`n${i}`, (i % 25) * 100, Math.floor(i / 25) * 100, 80, 80, { text: "Words" }))) as StoredSlate });
    const words = () => scene.stickers.filter((s: Sticker) => s.kind === "words").length;
    expect(words()).toBe(0);
    await Promise.all([view.shot({ frame: { x: 200, y: 200, width: 400, height: 300 }, turn: 0, tilt: 0, rise: 1, lens: 0 }, { ms: 0 }), settle()]);
    await settle();
    expect(words()).toBeGreaterThan(8);
    expect(words()).toBeLessThan(120);
    expect(on.onProblem.mock.calls).toEqual([["too_many"]]);
  });
});

describe("builds", () => {
  it("are coarse on a phone and without a graphics card, and nowhere else", async () => {
    const asked = async (more: Partial<SolidViewOptions>) => { const engine = createStubEngine(simpleModel), build = vi.spyOn(engine, "build"); await mount(more, engine); return build.mock.calls[0][0].coarse; };
    expect([await asked({}), await asked({ phone: true }), await asked({ phone: true, presenting: { calm: false } } as any)]).toEqual([undefined, true, undefined]);
  });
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
  it("takes words off with the parts they were on, and leaves the others where they are, before the view is still", async () => {
    const pen: any = new Proxy({}, { get: (_, key) => (key === "measureText" ? (text: string) => ({ width: text.length * 7 }) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen);
    const slate = slateOf([note("extra", 100, 400, 200, 100, { text: "Suggested" }), note("web", 100, 100, 200, 100, { text: "Web" }), note("api", 500, 100, 200, 100, { text: "Api" })]) as StoredSlate;
    const { view, scene } = await mount({ slate });
    const words = () => scene.stickers.filter((s: Sticker) => s.kind === "words").map((s: Sticker) => { const { at } = scene.items[s.item]; return [Math.round(at[0] + s.x), Math.round(at[1] + s.y)]; });
    expect(words()).toEqual([[200, -450], [200, -150], [600, -150]]);
    // The suggested note goes and another says something else, while the view is on its way elsewhere.
    view.view("top");
    slate.nodes.shift();
    slate.nodes[1].options.text = "Api two";
    view.refresh();
    for (let i = 0; i < 12; i++) await Promise.resolve();
    expect(scene.items).toHaveLength(2);
    expect(words()).toEqual([[200, -150]]);
    await settle();
    expect(words()).toEqual([[200, -150], [600, -150]]);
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
  it("a suggestion writes the words of what is new or changed, not a second time what the slate says already", async () => {
    const slate = diagram(), next = structuredClone(slate);
    next.nodes.push(note("new", 400, 420, 160, 80, { text: "Cache" }) as any);
    Object.assign(next.nodes[1].options, { solidThickness: 90 });
    const { view, scene } = await mount({ slate }, createStubEngine(simpleModel)), words = () => scene.stickers.filter((s: Sticker) => s.kind === "words").length, had = words();
    view.setGhosts([{ id: "s1", label: "Thicker", slate: next, noteIds: ["new", "web"] }]);
    await settle();
    expect(scene.items.length).toBe(7);
    expect(words()).toBe(had + 1);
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
  it("stay where they are while notes are moved, by this hand or another, and are laid out anew when they come apart again", async () => {
    const slate = two(), { view, item } = await mount({ slate }, createStubEngine(resolveSolids)), ids = ["A", "a", "B", "b"], places = () => Object.fromEntries(ids.map((id) => [id, item(id).at.map((v) => Math.round(v * 100) / 100)]));
    const move = async (id: string, dx: number, dy: number) => { const { options } = slate.nodes.find((n) => n.options.id === id)!; options.xPos += dx; options.yPos += dy; view.refresh([id]); await settle(); };
    view.setLayers({ spread: 1 });
    await settle();
    const before = places();
    // A whole frame, far away: the slate has another middle now.
    await move("B", 900, 400); await move("b", 900, 400);
    expect(places()).toEqual({ ...before, B: [before.B[0] + 900, before.B[1] - 400, before.B[2]], b: [before.b[0] + 900, before.b[1] - 400, before.b[2]] });
    // Off its frame, which holds nothing now and is no layer any more: it comes down on its own level, and nothing else moves.
    const then = places();
    await move("a", 0, 1200);
    expect(places()).toEqual({ ...then, a: [then.a[0], then.a[1] - 1200, expect.closeTo(then.A[2], 1)] });
    view.setLayers({ spread: 0 });
    await settle();
    view.setLayers({ spread: 1 });
    await settle();
    expect(places().B).not.toEqual(then.B);
    expect(places().a[2]).toBeCloseTo(0, 1);
  });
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

describe("presenting", () => {
  const present = async (more: Parameters<typeof mount>[0] = {}, engine?: SolidEngine) => {
    const page = await mount({ presenting: { calm: false }, ...more }, engine), { stage } = page.view as any;
    // The file with the bodies is here, and made what there is.
    await stage?.file; await settle();
    // A note and a line as the graphics card has them.
    const now = (id: string) => stage.noteNow(`p:${id}`), all = () => page.view.content.entries.filter((e) => !e.key.startsWith("l:")).map((e) => stage.noteNow(e.key));
    return { ...page, stage, now, all, link: (id: string) => stage.linkNow(id) };
  };
  // prepare() lets the page go on between its slices, on timers.
  const answered = async <T,>(asked: Promise<T>): Promise<T> => { let done = false; void asked.then(() => { done = true; }, () => { done = true; }); while (!done) { await settle(); await new Promise((go) => setTimeout(go, 0)); } return asked; };
  const frame2d = { x: 100, y: 100, width: 900, height: 600 }, shot = { frame: frame2d, turn: 13, tilt: 34, lens: 0.5 };
  it("stays hidden, and draws nothing, until the first shot", async () => {
    const { scene, root, view } = await present();
    expect([scene.frames, root.style.visibility]).toEqual([0, "hidden"]);
    void view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    // Drawn by the time the call is over, so the page never shows it empty.
    expect([scene.frames, root.style.visibility]).toEqual([1, ""]);
    expect(scene.states[0]).toMatchObject({ x: 550, y: -400, half: 300, turn: 0, tilt: 0, rise: 0, light: 0, lens: 0 });
  });
  it("raises what somebody put on top of a note along with it, as it does what stands on it", async () => {
    const engine = createStubEngine(simpleModel), build = engine.build.bind(engine);
    // Put there by its own height, not resting there: the engine then says what it is over.
    engine.build = async (request) => { const model = await build(request); return { ...model, parts: model.parts.map((part) => (part.id === "web" ? { ...part, restsOn: undefined, over: "frame" } : part)) }; };
    const { view, now } = await present({}, engine);
    view.cast({ up: { frame: 40 } });
    await view.shot(shot, { ms: 0 });
    expect(now("frame").foot).toBeCloseTo(40, 0);
    expect(now("web").foot).toBeCloseTo(48, 0);
    // And they keep one time on the way down.
    view.cast({ lit: ["web"] });
    void view.shot({ ...shot, turn: 0 }, { ms: 400 });
    for (let i = 0; i < 12; i++) { frame(); expect(now("web").foot - now("frame").foot).toBeCloseTo(8, 0); }
  });
  it("has the lines where the canvas paints them while it lies flat, though the first note over them is words alone", async () => {
    const box = (id: string, x: number, more = {}) => noteOf(id, x, 100, 80, 60, { shape: "rectangle", ...more }), words = { shape: "none", vectorPath: "none", backgroundColor: "transparent", text: "Street" };
    const { stage, view } = await present({ slate: drawnSlate([noteOf("plate", 0, 0, 600, 300, { shape: "rectangle" }), box("words", 20, words), box("a", 150, { lines: [lineOf("a", "b")] }), box("b", 450)]) });
    await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    const foot = (key: string) => stage.noteNow(key).foot, plate = stage.noteNow("p:plate"), top = plate.foot + view.content.parts.get("plate")!.thickness * plate.tall;
    expect(stage.bodies.lines).toBeGreaterThan(top);
    expect(foot("f:words")).toBeGreaterThan(stage.bodies.lines);
    for (const id of ["a", "b"]) expect(foot(`p:${id}`) + view.content.parts.get(id)!.thickness * stage.noteNow(`p:${id}`).tall).toBeGreaterThan(stage.bodies.lines + 0.005);
    // A note that lies right on a frame has no room under it: they are over the frame and under its top.
    const frame = await present();
    await frame.view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    const web = frame.now("web"), on = 8 * frame.now("frame").tall;
    expect(frame.stage.bodies.lines).toBeGreaterThan(on + 0.005);
    expect(frame.stage.bodies.lines).toBeLessThan(web.foot + frame.view.content.parts.get("web")!.thickness * web.tall - 0.005);
  });
  it("has what will stand up lie wholly flat before that: the far end of a large picture is not over what lies on it", async () => {
    const photo = noteOf("photo", 0, 0, 780, 546, { shape: "rectangle", image: "data:image/png;base64,iVBORw0KGgo=", imageFit: "cover", solidKind: "add", solidThickness: 60 }), { stage, view } = await present({ slate: drawnSlate([photo]) });
    await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    const i = view.content.index.get("p:photo")!, { body } = stage.bodies.worn[i], { tall } = stage.noteNow("p:photo"), tops = (share: number) => Math.max(...stage.bodies.corners(i, share).map((p: number[]) => p[2]));
    expect(body.hinge).toBeGreaterThan(1);
    expect(tops(tall)).toBeCloseTo(body.max[2] * tall, 6);
    expect(tops(1)).toBeGreaterThan(400);
  });
  it("sets out from its own frame, flat, when the first shot has a way to go", async () => {
    const { scene, view } = await present();
    void view.shot(shot, { ms: 500 });
    expect(scene.states[0]).toMatchObject({ x: 550, y: -400, half: 300, tilt: 0, rise: 0, light: 0 });
    await settle();
    expect(view.camera).toMatchObject({ x: 550, y: -400, half: 300, tilt: 34, turn: 13, rise: 1, light: 1 });
  });
  it("keeps a shot asked for before there is a slate, and only the newest", async () => {
    const engine = createStubEngine(simpleModel), build = engine.build.bind(engine);
    let go = () => {};
    engine.build = async (request) => { await new Promise<void>((done) => { go = done; }); return build(request); };
    const { view, scene } = await present({}, engine), done: string[] = [];
    void view.shot(shot, { ms: 0 }).then(() => done.push("one"));
    void view.shot({ ...shot, tilt: 40 }, { ms: 0 }).then(() => done.push("two"));
    await settle();
    expect([scene.frames, done]).toEqual([0, []]);
    go();
    await settle();
    expect(done.sort()).toEqual(["one", "two"]);
    expect(new Set(scene.states.map((s: CameraState) => s.tilt))).toEqual(new Set([40]));
  });
  it("hears no pointer, wheel or key, chooses nothing, and shows nobody else", async () => {
    const { view, root, host, on, click, key, at } = await present({ ghosts: [{ id: "g", slate: diagram(), noteIds: ["web"] }] });
    await view.shot(shot, { ms: 0 });
    const before = { ...view.camera };
    click(at(250, 300, 48));
    expect([key("Tab"), key("Escape"), key("ArrowRight")].map((e) => e.defaultPrevented)).toEqual([false, false, false]);
    root.dispatchEvent(new WheelEvent("wheel", { deltaY: 100, bubbles: true, cancelable: true }));
    view.select(["web"]);
    view.setPeers([{ id: "p", name: "Ada", color: "#ff0000", cursor: { x: 250, y: 300 }, drag: { ids: ["web"], thickness: 90 } }]);
    view.setGhosts([{ id: "h", slate: diagram(), noteIds: ["web"] }]);
    await settle();
    expect(view.camera).toEqual(before);
    for (const heard of Object.values(on)) expect(heard).not.toHaveBeenCalled();
    expect(view.content.selected.size + view.content.ghosts.size + view.content.changes.size).toBe(0);
    expect(host.querySelector(".sbv-peer, .sbv-ghost, .sbv-handles, .sbv-sign, .sbv-say")).toBeNull();
    expect([root.getAttribute("aria-hidden"), root.hasAttribute("inert"), root.style.pointerEvents, root.hasAttribute("tabindex"), root.hasAttribute("role")]).toEqual(["true", true, "none", false, false]);
  });
  it("draws a film's picture when it is asked for one, at the film's own size, on a phone and on a slow machine too", async () => {
    const { view, scene } = await present({ phone: true, presenting: { calm: false, film: 2.5 } });
    expect(view.frame()).toBeNull(); // (nothing is there before the first shot)
    await view.shot(shot, { ms: 0 });
    const count = scene.frames;
    // Seconds go by between two pictures: that is how long they take to make, not how fast the film plays.
    for (let i = 0; i < 12; i++) { now += 3000; expect(view.frame()).toBe(scene.canvas); }
    expect([scene.frames - count, (view as any).ratio]).toEqual([12, 2.5]);
  });
  it("is calm when it is told so and not when the device is, and can be told in the middle of a talk", async () => {
    calm = true;
    const presenting = { calm: false }, { view, scene } = await present({ presenting });
    await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    void view.shot(shot, { ms: 400 });
    await settle();
    expect(scene.states.filter((s: CameraState) => s.tilt > 0 && s.tilt < 34).length).toBeGreaterThan(10);
    presenting.calm = true;
    const count = scene.states.length;
    void view.shot({ ...shot, tilt: 0, rise: 0 }, { ms: 400 });
    await settle();
    expect(new Set(scene.states.slice(count).map((s: CameraState) => s.tilt))).toEqual(new Set([0]));
  });
  it("has a shadow on a phone, a small one", async () => {
    const sizes = [];
    for (const more of [{ phone: true }, { phone: false }]) sizes.push((await present(more)).scene.options.shadows, (await mount(more)).scene.options.shadows);
    expect(sizes).toEqual([512, 0, 2048, 2048]);
  });
  it("moves a cast with the next shot and not before, and keeps it until it is set again", async () => {
    const { view, now, all, link } = await present(), [first, second] = view.content.lines.map((l) => l.id);
    await view.shot({ frame: frame2d, turn: 13, tilt: 34 }, { ms: 0 });
    const z = now("web").foot, line = link(first).from;
    expect(z).toBeCloseTo(8, 1);
    view.cast({ lit: ["web"], hidden: ["queue"], low: ["api"], flat: ["frame"], up: { web: 160 } });
    await settle();
    expect(now("web")).toMatchObject({ light: 1, tall: 1, seen: 1 });
    expect(now("queue").seen).toBe(1);
    void view.shot(shot, { ms: 400 });
    for (let i = 0; i < 6; i++) frame();
    expect(now("queue").seen).toBeGreaterThan(0.02); expect(now("queue").seen).toBeLessThan(0.98);
    await settle();
    expect([now("queue").seen, now("api").light, now("web").light]).toEqual([0, 0, 1]);
    expect(now("api").tall).toBeCloseTo(0.12, 1);
    expect(now("frame").tall).toBeLessThan(0.01);
    // The frame lies on the ground, what stood on it came down with it, and the lit note is above that; its line goes with it.
    expect(now("api").foot).toBeLessThan(0.1);
    expect(now("web").foot).toBeCloseTo(z - 8 + 160, 0);
    expect(link(first).from).toBeCloseTo(line - 8 + 160, 0);
    // A line to a note that is not there is not there either; one out of the light is as dark as its darker note.
    expect([first, second].map((id) => [link(id).seen, link(id).light])).toEqual([[1, 0], [0, 0]]);
    await view.shot({ ...shot, tilt: 20 }, { ms: 0 });
    expect(now("queue").seen).toBe(0);
    view.cast({});
    await view.shot(shot, { ms: 0 });
    expect(all().map((n) => [n.seen, n.light, n.tall])).toEqual(all().map(() => [1, 1, 1]));
    expect(now("web").foot).toBeCloseTo(z);
  });
  it("keeps the order of things that lie on one another while it is flat, whatever the cast", async () => {
    const { view, now } = await present();
    for (const cast of [{ flat: ["frame"], low: ["web"] }, { flat: ["web"] }, {}]) {
      view.cast(cast);
      await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
      expect([now("frame").foot, now("frame").tall > 0, now("web").foot > 8 * now("frame").tall * 0.99, now("web").foot < 0.1, now("web").tall > 0]).toEqual([0, true, true, true, true]);
    }
  });
  it("rises with the light first, the lit notes before the rest, and what stands on a frame never in it", async () => {
    const { view, now, scene } = await present();
    await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    view.cast({ lit: ["web"] });
    void view.shot(shot);
    const seen = [];
    for (let i = 0; i < 400 && frame(8); i++) seen.push({ light: view.camera.light, tilt: view.camera.tilt, web: now("web"), queue: now("queue"), frame: now("frame") });
    expect(seen.length).toBeGreaterThan(170);
    const at = (test: (s: (typeof seen)[number]) => boolean) => seen.findIndex(test);
    expect(at((s) => s.light > 0.3)).toBeLessThan(at((s) => s.web.tall > 0.05)); expect(at((s) => s.web.tall > 0.3)).toBeLessThan(at((s) => s.queue.tall > 0.3)); expect(at((s) => s.light > 0.2)).toBeLessThan(at((s) => s.tilt > 1));
    for (const { web, frame } of seen) expect(web.foot).toBeCloseTo(8 * frame.tall, 6);
    expect(new Set(scene.states.map((s: CameraState) => s.half))).toEqual(new Set([300]));
  });
  it("bends to where a new press sends it, at any moment, with no jump in place or speed, and leaves nobody waiting", async () => {
    const flat = { frame: { x: 0, y: 0, width: 1200, height: 800 }, rise: 0 }, other = { frame: { x: 300, y: 200, width: 600, height: 400 }, turn: -13, tilt: 40, lens: 0.62 };
    for (const to of [other, flat]) for (let press = 0; press < 30; press++) {
      const { view, now } = await present(), done: number[] = [];
      await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
      view.cast({ lit: ["web"], up: { web: 16 } });
      void view.shot(shot).then(() => done.push(1));
      const read = () => [view.camera.tilt / 40, ((((view.camera.turn + 180) % 360) + 360) % 360) / 26, view.camera.lens, view.camera.half / 300, view.camera.x / 600, view.camera.light, now("web").tall, now("web").foot / 24, now("queue").light, now("frame").tall], seen = [read()];
      for (let i = 0; i < 1 + press * 6; i++) { frame(8); seen.push(read()); }
      view.cast({ lit: ["queue"] });
      void view.shot(to).then(() => done.push(2));
      seen.push(read());
      while (frame(8)) seen.push(read());
      await settle();
      expect(done).toEqual([1, 2]);
      // The speed changes little from one frame to the next, so the place never jumps.
      for (let i = 2; i < seen.length; i++) seen[i].forEach((v, k) => { if (i !== 2 + press * 6 && i !== 3 + press * 6) expect(Math.abs(v - 2 * seen[i - 1][k] + seen[i - 2][k])).toBeLessThan(0.02); expect(Math.abs(v - seen[i - 1][k])).toBeLessThan(0.05); });
      expect(view.camera).toMatchObject(to === flat ? { x: 600, y: -400, half: 400, tilt: 0, turn: 0, lens: 0, rise: 0, light: 0 } : { x: 600, y: -400, half: 200, tilt: 40, lens: 0.62, rise: 1, light: 1 });
    }
  });
  it("runs the light along the links hop by hop, wakes the notes it comes to, and puts it out on the way back", async () => {
    const { view, now, link } = await present(), [first, second] = view.content.lines.map((l) => l.id), ends = [first, second].map((id) => view.content.ends.get(id)!);
    expect(ends[0].to).toBe(ends[1].from);
    await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    view.cast({ lit: [ends[0].from, ends[0].to, ends[1].to], hops: [[first], [second]] });
    void view.shot(shot, { ms: 1000 });
    const upto = (ms: number, from: number) => { for (let t = from; t < ms; t += 10) frame(10); };
    upto(500, 0);
    expect([link(first).run, now(ends[0].from).light > 0.9]).toEqual([0, true]); expect(now(ends[0].to).light).toBeCloseTo(0.2, 1);
    upto(745, 500);
    expect(link(first).run).toBeGreaterThan(0.95); expect(link(second).run).toBe(0); expect(now(ends[1].to).light).toBeCloseTo(0.2, 2);
    await settle();
    expect([link(first).run, link(second).run, link(second).glow, now(ends[1].to).light]).toEqual([1, 1, 1, 1]);
    void view.shot({ frame: frame2d, rise: 0 }, { ms: 1000 });
    for (let t = 0; t < 320; t += 10) frame(10);
    expect([link(first).glow, link(second).glow]).toEqual([0, 0]);
  });
  it("gets up without a picture that is nowhere: the canvas has none there either", async () => {
    const asked: any[] = [];
    vi.stubGlobal("Image", class { constructor() { asked.push(this); } });
    const slate = slateOf([note("gone", 0, 0, 200, 100, { image: "https://example.com/gone.png" }), note("bad", 300, 0, 200, 100, { image: "data:image/png;base64,AAAA" })]) as StoredSlate, { view } = await present({ slate });
    const answer = view.prepare({ frame: { x: 0, y: 0, width: 600, height: 400 }, tilt: 30 }, {});
    await settle();
    expect(asked.map((one) => one.src)).toEqual(["https://example.com/gone.png", "data:image/png;base64,AAAA"]);
    asked[1].onerror(); asked[0].onerror(); asked[2].onerror();
    expect(await answered(answer)).toBe(true);
    expect(asked.length).toBe(3);
  });
  it("gets up with notes whose outline cannot be read, and with those that hold something else in its place", async () => {
    const outlines: unknown[] = ["M0 0L10 10X5 5Z", "M0 0L1e999 5LNaN 4Z", "MNaN,NaNLNaN,NaNZ", "Mundefined undefinedL10 10Z", "M0 0H50V50H0ZM60 60LNaN 70L80 90Z", "M<path/>", "M0 0L100 0L50 0Z", 5, { d: "M0 0" }, ["M0 0"], { toString: 5, valueOf: 5 }];
    for (const vectorPath of outlines) {
      const slate = slateOf([note("good", 0, 0, 200, 100), note("bad", 300, 0, 200, 100, { shape: "custom", vectorPath, text: "Words" })]) as StoredSlate, { view, on, stage } = await present({ slate }, solidEngine());
      await vi.waitFor(() => expect(view.content.entries.length).toBeGreaterThan(0));
      expect([vectorPath, await answered(view.prepare({ frame: { x: 0, y: 0, width: 600, height: 400 }, tilt: 30 }, {}))]).toEqual([vectorPath, true]);
      expect(on.onProblem).not.toHaveBeenCalled();
      expect(stage.bodies.worn[view.content.index.get("p:good")!].body.kind).toBe("slab");
      view.destroy();
    }
  });
  it("prepares a shot without showing it, and says no to one with a picture that cannot be drawn", async () => {
    const asked: any[] = [];
    vi.stubGlobal("Image", class { constructor() { asked.push(this); } });
    const slate = slateOf([note("photo", 0, 0, 200, 100, { image: "https://example.com/a.png" }), note("b", 900, 0, 200, 100)]) as StoredSlate, { view, root, scene, all } = await present({ slate });
    const near = { frame: { x: 0, y: 0, width: 300, height: 200 }, tilt: 30 }, answer = view.prepare(near, {});
    await settle();
    // This may not have it, and the canvas can show it.
    asked[0].onerror(); asked[1].onload();
    expect(asked[1].crossOrigin).toBeUndefined();
    expect(await answered(answer)).toBe(false);
    expect(root.style.visibility).toBe("hidden");
    // Out of sight, or not drawn at all, it is no reason to stay flat.
    expect(await answered(view.prepare({ ...near, frame: { x: 2000, y: 0, width: 300, height: 200 } }, {}))).toBe(true);
    expect(await answered(view.prepare(near, { hidden: ["photo"] }))).toBe(true);
    // Both the flat start and the shot itself have been drawn, and nothing it tried is left behind.
    expect(scene.states.slice(-2).map((s: CameraState) => [s.rise, s.light, s.tilt])).toEqual([[0, 0, 0], [1, 1, 30]]);
    expect(root.style.visibility).toBe("hidden");
    await view.shot(shot, { ms: 0 });
    expect(all().map((n) => n.seen)).toEqual([1, 1]);
    const now = view.camera;
    await answered(view.prepare({ ...near, frame: { x: 2000, y: 0, width: 300, height: 200 } }, { hidden: ["b"] }));
    expect(scene.states.at(-1)).toEqual(now);
    expect(view.camera).toEqual(now);
    expect(all().map((n) => n.seen)).toEqual([1, 1]);
  });
  it("draws no words and sends no picture for a shot that was prepared", async () => {
    const { view, stage } = await present(), cast = { lit: ["web"] };
    await view.shot({ frame: frame2d, rise: 0 }, { ms: 0 });
    expect(await answered(view.prepare(shot, cast))).toBe(true);
    const drawn = vi.spyOn(stage, "fill"), laid = vi.spyOn(stage, "lay");
    view.cast(cast);
    void view.shot(shot);
    await settle(400);
    expect([drawn.mock.calls.length, laid.mock.calls.length]).toEqual([0, 0]);
    void view.shot({ ...shot, frame: { x: 0, y: 0, width: 300, height: 200 } });
    expect(drawn).toHaveBeenCalled();
  });
  it("says a shot cannot be shown when the engine cannot build, and asks it again the next time", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const engine = createStubEngine(simpleModel), build = engine.build.bind(engine);
    let broken = true;
    engine.build = async (request) => { if (broken) throw new Error("no worker"); return build(request); };
    const { view } = await present({}, engine);
    expect(await answered(view.prepare(shot, {}))).toBe(false);
    broken = false;
    expect(await answered(view.prepare(shot, {}))).toBe(true);
    const gone = view.prepare(shot, {});
    view.destroy();
    expect(await answered(gone)).toBe(false);
  });
  it("frames the notes in the light, at the height they will have", async () => {
    const { view, stage } = await present(), margins = { top: 64, right: 40, bottom: 150, left: 40 }, to = { turn: 13, tilt: 34, lens: 0.5 }, cast = { lit: ["web"], up: { web: 160 } };
    const box = view.frameFor(to, cast, margins);
    view.cast(cast);
    await view.shot({ ...to, frame: box }, { ms: 0 });
    const seen = stage.corners(stage.cast, { rise: 1, spread: 0 }, new Set(["web"])).map((p: [number, number, number]) => project(view.camera, SCREEN, p)), x: number[] = seen.map((p: { x: number }) => p.x), y: number[] = seen.map((p: { y: number }) => p.y);
    expect(Math.min(...x)).toBeGreaterThan(39.5); expect(Math.max(...x)).toBeLessThan(1160.5);
    expect(Math.min(...y)).toBeGreaterThan(63.5); expect(Math.max(...y)).toBeLessThan(650.5);
    expect(Math.max((Math.max(...x) - Math.min(...x)) / 1120, (Math.max(...y) - Math.min(...y)) / 586)).toBeGreaterThan(0.98);
    expect(view.frameFor(to, {}, margins).width).toBeGreaterThan(box.width * 2);
    expect(view.frameFor(to, { lit: ["nobody"] }, margins)).toEqual(view.frameFor(to, {}, margins));
  });
  it("ends a shot at once when the graphics are lost, says so the first time, and can be used again when they are back", async () => {
    const { view, scene, on } = await present(), done: string[] = [];
    void view.shot(shot, { ms: 900 }).then(() => done.push("one"));
    frame();
    scene.canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true }));
    await settle();
    expect([done, on.onProblem.mock.calls]).toEqual([["one"], [["context_lost"]]]);
    await view.shot(shot, { ms: 900 });
    expect(await answered(view.prepare(shot, {}))).toBe(false);
    await expect(view.snapshot(100, 100)).rejects.toThrow();
    scene.canvas.dispatchEvent(new Event("webglcontextrestored"));
    expect(await answered(view.prepare(shot, {}))).toBe(true);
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
  /** Turns for `n` frames of `ms`, and comes to rest. */
  const turn = (view: any, n: number, ms: number) => { void view.shot({ frame: { x: 0, y: 0, width: 900, height: 600 }, tilt: 20 + Math.random() * 40, rise: 1 }, { ms: n * ms }); for (let i = 0; i < n + 2; i++) frame(ms); };
  it("sees a machine that takes half a second to a frame, in a few of them", async () => {
    const { view, scene, on } = await mount();
    turn(view, 7, 500);
    expect(on.onProblem.mock.calls).toEqual([["slow"]]);
    expect(scene.shadow).toBe(512);
    // Two steps, and no more.
    turn(view, 30, 500);
    expect([...new Set(scene.ratios.map((ratio: number) => ratio.toFixed(3)))]).toEqual(["1.000", "0.750", "0.525"]);
  });
  it("takes one long wait for what it is, not for a slow machine", async () => {
    const { view, scene, on } = await mount();
    for (let round = 0; round < 4; round++) { void view.shot({ frame: { x: round, y: 0, width: 900, height: 600 }, tilt: 30 + round, rise: 1 }, { ms: 1500 }); for (let i = 0; i < 40; i++) frame(i === 9 ? 900 : 16); }
    expect(on.onProblem).not.toHaveBeenCalled();
    expect(new Set(scene.ratios).size).toBe(1);
  });
  it("draws fewer pixels only while something moves: once it stands still it is as sharp as ever, and then nothing is drawn", async () => {
    vi.stubGlobal("devicePixelRatio", 2);
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const { view, scene } = await mount();
    turn(view, 60, 50);
    while (frame()) { /* to the last one asked for */ }
    expect(scene.ratio).toBe(1);
    const sizes = scene.ratios.length, drawnBefore = scene.frames;
    vi.advanceTimersByTime(1000);
    while (frame()) { /* to the last one asked for */ }
    expect([scene.ratio, scene.frames - drawnBefore, scene.ratios.length - sizes]).toEqual([2, 1, 1]);
    vi.advanceTimersByTime(5000);
    expect(frame()).toBe(false);
    turn(view, 10, 16);
    expect(scene.ratio).toBe(1);
  });
  it("gives the page a turn every few notes while it gets ready, however many there are", async () => {
    // Every look at the clock is 5 ms later: a note or a shape that takes that long.
    let turns = 0, clock = 0;
    const { setTimeout: real } = globalThis;
    vi.stubGlobal("setTimeout", (f: () => void, ms?: number) => { if (!ms) turns++; return real(f, ms); });
    vi.mocked(performance.now).mockImplementation(() => (clock += 5));
    const { scene } = await mount({ slate: slateOf(Array.from({ length: 200 }, (_, i) => note(`n${i}`, (i % 20) * 100, Math.floor(i / 20) * 100, 40 + i / 10, 80, { text: "Words" }))) as StoredSlate });
    for (let i = 0; i < 400 && !scene.items.length; i++) await new Promise((done) => real(done));
    expect(scene.items.length).toBe(200);
    // 200 notes read and 200 shapes made, five or so to a turn.
    expect(turns).toBeGreaterThanOrEqual(60);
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

describe("one body everywhere", () => {
  /** Every vertex of a body as it stands: what standOn (stage/glsl.ts) does at its full height. */
  const stood = (stage: any, i: number) => {
    const { body: { positions: p, raw }, angle, x, y, high, thin = 1 } = stage.bodies.worn[i], [hinge, foot, shift, bend] = stage.bodies.numbers(i), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    expect([angle, raw ?? false]).toEqual([0, false]);
    for (let k = 0; k < p.length; k += 3) {
      let at = [p[k] + x, p[k + 1] + y, p[k + 2] * thin + high];
      if (hinge) { const t = 1 / Math.tan(hinge), v = at[1] - foot, z = at[2] + (bend ? t * (v + at[2] * t) : 0); at = [at[0], v * Math.cos(hinge) - z * Math.sin(hinge) + foot + shift, v * Math.sin(hinge) + z * Math.cos(hinge)]; }
      at.forEach((v, n) => { lo[n] = Math.min(lo[n], v); hi[n] = Math.max(hi[n], v); });
    }
    return { lo, hi };
  };
  const present = async (slate: StoredSlate) => {
    const page = await mount({ presenting: { calm: false }, slate }, createStubEngine(resolveSolids)), { stage } = page.view as any;
    await stage?.file; await settle();
    let done = false; void page.view.prepare({ frame: { x: 0, y: 0, width: 600, height: 400 }, tilt: 30 }, {}).then(() => { done = true; });
    while (!done) { await settle(); await new Promise((go) => setTimeout(go, 0)); }
    return { ...page, stage };
  };
  const shapes = { ...menu, rectangle: "rectangle", ellipse: "ellipse", roundedrectangle: "roundedrectangle", triangle: "triangle", star: "star" } as Record<string, string>;
  const kinds = { automatic: {}, cylinder: { solidForm: "cylinder" }, box: { solidForm: "box" }, "a cylinder, a set height": { solidForm: "cylinder", solidThickness: 260 }, "a box, a set height": { solidForm: "box metal", solidThickness: 30 }, "an old drum": { solidForm: "drum" }, "a real size": { size: true }, "a real size, a cylinder": { size: true, solidForm: "cylinder" } } as Record<string, any>;
  it("words stay where the note has them while a drawn cylinder gets up, where its front has room; else they are on its lid", async () => {
    const db = (id: string, x: number, text: string, more = {}) => note(id, x, 0, 150, 190, { shape: DRAWN.cylinder, text, fontSize: 18, ...more }), { stage, view } = await present(slateOf([db("short", 0, "Orders"), db("long", 300, "The orders of every customer since the beginning of the company and all that was sent back"), db("low", 600, "Orders", { solidForm: "cylinder", solidThickness: 30 })], null) as StoredSlate);
    const of = (id: string) => { const i = view.content.index.get(`p:${id}`)!; return [stage.bodies.worn[i].body.kind, view.content.upright.has(id)]; };
    expect(["short", "long", "low"].map(of)).toEqual([["drum", true], ["cylinder", false], ["cylinder", false]]);
    view.destroy();
  });
  it.each(Object.keys(kinds))("over every shape of the menu, %s: the talk has the body of the slate, the picture and the files, as wide and as high", async (kind) => {
    const { size, ...more } = kinds[kind], ids = Object.keys(shapes), slate = slateOf(ids.map((id, i) => note(id, (i % 10) * 400, Math.floor(i / 10) * 400, 150, 120, { shape: shapes[id], text: "Orders", borderWidth: 2, borderColor: "#112233", ...more })), size ? { v: 1, mmPerUnit: 1, unit: "mm" } : null) as StoredSlate;
    const { stage, view } = await present(slate), { solids } = resolveSolids(slate), { parts } = checkSolids(resolveSolids(slate, size ? undefined : { space: { mmPerUnit: 1, unit: "mm" } } as any), { for: "print" });
    expect(solids.length).toBe(ids.length);
    let bodies = 0;
    for (const { id, body, regions, thickness } of solids) {
      const i = view.content.index.get(`p:${id}`)!, { body: worn } = stage.bodies.worn[i], file = parts.find((each) => each.id === id)!, part = view.content.parts.get(id)!;
      expect([id, file.shape, part.body?.kind]).toEqual([id, body?.kind ?? "outline", body?.kind]);
      // An outline is never a cylinder or a box in a talk either; only the older word, which is a talk's own, and a drawn cylinder, which a talk alone may stand up.
      if (!body) { if (!/drum/.test(more.solidForm) && solids.find((each) => each.id === id)!.keeps?.kind !== "cylinder") expect([id, worn.kind]).not.toEqual([id, "drum"]); expect(worn.kind).not.toMatch(/^(cylinder|box)$/); continue; }
      bodies++;
      expect([id, worn.kind]).toEqual([id, worn.kind === "drum" ? (body.kind === "cylinder" ? "drum" : "box") : body.kind]);
      const { lo, hi } = stood(stage, i), { min, max } = loopBounds(regions.map(({ outer }) => outer))!;
      expect([id, hi[2] - Math.max(0, lo[2])], id).toEqual([id, expect.closeTo(thickness, 0)]);
      expect(Math.abs(hi[2] / thickness - 1), id).toBeLessThan(0.012);
      expect(file.size.z, id).toBeCloseTo(thickness, 6);
      for (const [got, want] of [[lo[0], min[0] - part.origin[0]], [hi[0], max[0] - part.origin[0]], [hi[1], max[1] - part.origin[1]], ...(worn.kind === "drum" ? [] : [[lo[1], min[1] - part.origin[1]]])]) expect(Math.abs(got - want), `${id} ${lo} ${hi} ${min} ${max}`).toBeLessThan(1.2);
    }
    expect(bodies).toBeGreaterThan(/drum|size$/.test(kind) ? -1 : 3);
    view.destroy();
  }, 60_000);
});

describe("a cylinder that stands by itself", () => {
  const db = (more = {}) => slateOf([note("db", 0, 0, 200, 260, { shape: DRAWN.cylinder, text: "Orders", ...more })], null) as StoredSlate;
  const solid = (on: any) => on.onEdit.mock.lastCall![0];
  it("is chosen as one with the first height a key gives it, in the same change, and never again", async () => {
    const { view, key, on } = await mount({ slate: db({ solidForm: "metal" }) }, createStubEngine(resolveSolids)), high = view.content.parts.get("db")!.thickness;
    view.select(["db"]);
    key("PageUp");
    expect(solid(on).message).toBe("Set the height");
    expect(solid(on).operations).toEqual([{ kind: "update_nodes", target: { ids: ["db"] }, changes: { solid: { thickness: expect.any(Number), form: "cylinder metal" } } }]);
    expect(solid(on).operations[0].changes.solid.thickness).toBeGreaterThan(high);
    const chosen = await mount({ slate: db({ solidForm: "cylinder" }) }, createStubEngine(resolveSolids));
    chosen.view.select(["db"]);
    chosen.key("PageUp");
    expect(solid(chosen.on).operations[0].changes.solid).toEqual({ thickness: expect.any(Number) });
  });
  it("is raised without a choice: that does not lay it flat", async () => {
    const slate = db({ solidBase: 50 }), [one] = resolveSolids(slate).solids;
    expect(one).toMatchObject({ base: 50, body: { kind: "cylinder", chosen: false } });
  });
  it("has no sheet of its drawing on its lid, and its words lie on the lid or stand beside it", async () => {
    const { view } = await mount({ slate: db({ borderWidth: 2, borderColor: "#112233" }) }, createStubEngine(resolveSolids)), { content } = view as any, entry = content.entries.find((each: any) => each.key === "p:db");
    expect(content.sheetOf(entry)).toBe("");
    const one = content.notes.get("db"), lid = content.onLid("db", one.look, one.words);
    expect(lid).toBe(one.words);
    const long = { ...one.words, box: { x: 2, y: 100, w: 196, h: 40 } }, laid = content.onLid("db", { ...one.look, text: "Orders of every customer" }, long);
    expect(laid).not.toBeNull();
    expect(Math.max(...[laid.box.x, laid.box.x + laid.box.w].flatMap((x) => [laid.box.y, laid.box.y + laid.box.h].map((y) => Math.hypot(x - 100, y - 130))))).toBeLessThanOrEqual(100);
    // A box's top is all of the note: with nothing on it, its words lie in the middle, not in the face that is drawn.
    const { content: flat } = (await mount({ slate: db({ shape: DRAWN.node, vectorPath: DRAWN.node }) }, createStubEngine(resolveSolids))).view as any;
    expect([content, flat].map((each) => [each.entries.find(({ key }: any) => key === "p:db").part.body.kind, each.lids.has(each.notes.get("db").words)])).toEqual([["cylinder", true], ["box", true]]);
    const { look, words } = flat.notes.get("db"), { box } = flat.onLid("db", look, words);
    expect([box.x + box.w / 2 - look.w / 2, box.y + box.h / 2 - look.h / 2].map((v) => Math.abs(Math.round(v)))).toEqual([0, 0]);
  });
});

describe("what notes are made of", () => {
  const two = (form?: string) => slateOf([note("a", 0, 0, 200, 100, { text: "A", ...(form && { solidForm: form }) }), note("b", 300, 0, 200, 100, { text: "B" })]) as StoredSlate;
  const real = () => solidEngine({}), wait = async () => { await vi.dynamicImportSettled(); await settle(); await vi.dynamicImportSettled(); await settle(); };
  it("nothing is fetched for a slate where nobody chose a surface, and the first one that is chosen fetches it once", async () => {
    const slate = two("matte") as any, { view, scene } = await mount({ slate }, real()), choose = (form?: string) => { slate.nodes[0].options.solidForm = form; view.refresh(["a"]); };
    await wait();
    expect([shining.files, scene.surfaces ?? null, scene.items.map(({ made }: Item) => made)]).toEqual([0, null, [undefined, undefined]]);
    choose("glass");
    await wait();
    expect([shining.files, Boolean(scene.surfaces), scene.items.map(({ made }: Item) => made)]).toEqual([1, true, ["glass", undefined]]);
    choose("metal");
    await wait();
    expect([shining.files, scene.items.map(({ made }: Item) => made)]).toEqual([1, ["metal", undefined]]);
    choose();
    await wait();
    expect(scene.items.map(({ made }: Item) => made)).toEqual([undefined, undefined]);
  });
});

describe("a card of the page's over the foot of the view", () => {
  it("the chosen note comes out from under it, from as far as before, and stays where it is when it was not under it", async () => {
    const { view } = await mount(), id = [...view.content.parts.keys()][0], low = () => Math.max(...view.content.corners(new Set([id])).map((p) => project(view.camera, SCREEN, p).y));
    view.select([id]);
    await settle();
    const under = Math.round(SCREEN.height - low() + 60), half = view.camera.half;
    expect(under).toBeGreaterThan(0);
    const before = { ...view.camera };
    view.setCover(10);
    await settle();
    expect(view.camera).toEqual(before);
    view.setCover(under);
    await settle();
    expect(low()).toBeLessThan(SCREEN.height - under);
    expect(view.camera.half).toBeCloseTo(half, 6);
  });
});

describe("a tall picture of a view made for a wide screen", () => {
  const state = (lens: number, half: number): CameraState => ({ ...angleOf({ turn: 20, tilt: 50, lens }), x: 0, y: 0, z: 0, half });
  it("sees the same from the same place: with the frame and the lens as many times higher, everything stands where it stood", () => {
    const wide = state(0.6, 270), tall = state(1.8, 810), at: [number, number, number][] = [[-300, 120, 60], [250, -80, 0], [40, 200, 90]];
    for (const p of at) {
      const a = project(wide, { width: 960, height: 540 }, p), b = project(tall, { width: 960, height: 1620 }, p);
      expect(b.x - 480).toBeCloseTo(a.x - 480, 3); expect(b.y - 810).toBeCloseTo(a.y - 270, 3);
    }
  });
  it("has an end", () => { expect(angleOf({ lens: 9 }).lens).toBe(LENS_MOST); expect(angleOf({ lens: -1 }).lens).toBe(0); expect(angleOf({}).lens).toBe(0); });
});
