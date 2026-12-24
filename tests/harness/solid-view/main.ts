/** The 3D view on a page of its own, on the real engine in a worker: ?slate=system|part|mixed|many&n=500|real&n=200|<a fixture's id>, &dark, &phone, &readonly, &two (the 2D canvas under it), &grid (lines to work against), &bare, &built (dist/solid-view.mjs and solid.mjs, after a build), &stub (the stand-in engine in place of the real one), &present (hidden until harness.view.shot(); &calm: with no motion; &strict: refusing software drawing, as an app does; harness.exact: the notes whose heights are numbers), talk-system|talk-roadmap|talk-part (harness.steps), long-words|pictures|gradient, kinds-<group of kinds.ts>|kinds-many&n=300. */
import { solidFixtures } from "../../fixtures/solid/index.mjs";
import type { mountSolidView as Mount } from "../../../src/solid/view";
import type { SlateOperationPlan, SolidView, StoredSlate, ViewBox, ViewName } from "../../../src/solid/types";
import { createStubEngine, simpleModel } from "./stubEngine";
import { createWorkerEngine } from "./workerEngine";
import { many, mixed, part, real, systemMap } from "./slates";
import * as standing from "./standing";
import { hard, TALKS } from "./talks";
import { kinds, manyKinds } from "./kinds";

const asked = new URLSearchParams(location.search), name = asked.get("slate") ?? "system", dark = asked.has("dark");
const known = solidFixtures().find((f) => f.id === name);
const talk = TALKS[name]?.();
/** A slate from a file beside the checkout's own (rev-data/), for looking at a real one. */
const file = name.startsWith("rev-") ? await (await fetch(`/rev-data/${name.slice(4)}.json`)).json() : null;
if (file && dark) file.options.containerStyle = { backgroundColor: "#141a28" };
let slate: StoredSlate = file ? file : name === "standing-crowd" ? standing.crowd(Number(asked.get("n") ?? 1000), !asked.has("flat")) : name.startsWith("standing-") ? (standing as any)[name.slice(9)]() : known ? structuredClone(known.slate) : talk ? talk.slate : /^(long-words|pictures|gradient)$/.test(name) ? hard(name) : name === "kinds-many" ? manyKinds(Number(asked.get("n") ?? 300), dark) : name.startsWith("kinds-") ? kinds(name.slice(6), dark) : name === "part" ? part(dark) : name === "mixed" ? mixed(dark) : name === "real" ? await real(Number(asked.get("n") ?? 200), dark) : name === "many" ? many(Number(asked.get("n") ?? 500), dark) : systemMap(dark);
const first = JSON.stringify(slate);
if (known && dark) slate.options = { ...slate.options, containerStyle: { backgroundColor: "#141a28" } };
document.body.classList.toggle("dark", dark);
document.body.classList.toggle("bare", asked.has("bare"));

const engine = !asked.has("stub") ? createWorkerEngine({ built: asked.has("built") }) : createStubEngine((now) => (known && JSON.stringify(now.nodes) === JSON.stringify(JSON.parse(first).nodes) ? known.model : simpleModel(now)));
const calls: Array<[string, any]> = [];
const heard = (what: string) => (...args: any[]) => { calls.push([what, args.length > 1 ? args : args[0]]); };

/** The few operations the view makes. */
export function apply(plan: SlateOperationPlan) {
  const touched: string[] = [];
  const next = structuredClone(slate);
  for (const op of plan.operations as any[]) for (const id of op.target.ids) {
    const o = next.nodes.find((n) => String(n.options.id) === id)?.options;
    if (!o) continue;
    touched.push(id);
    const { solid, x, y, ...rest } = op.changes;
    Object.assign(o, rest);
    if (x !== undefined) { delete o.x; o.xPos = x; }
    if (y !== undefined) { delete o.y; o.yPos = y; }
    for (const [key, value] of Object.entries(solid ?? {})) { const stored = `solid${key[0].toUpperCase()}${key.slice(1)}`; if (value === null) delete o[stored]; else o[stored] = value; }
  }
  slate = next;
  view.refresh(touched);
}

// Built, it is run as an app gets it: beside the main entry, whose shapes it shares.
const built = "/dist/";
const mountSolidView: typeof Mount = asked.has("built") ? (await import(/* @vite-ignore */ built + "solid-view.mjs")).mountSolidView : (await import("../../../src/solid/view")).mountSolidView;
if (asked.has("built")) (await import(/* @vite-ignore */ built + "slateboxjs.mjs")).ShapeRegistry.registerShape("harness-wedge", { path: "M 0 0 H 100 L 50 100 Z", defaultWidth: 100, defaultHeight: 100, viewBox: "0 0 100 100" });

const host = document.getElementById("host")!;
const options = {
  get slate() { return slate; }, engine, readOnly: asked.has("readonly"), phone: asked.has("phone"), grid: asked.has("grid"), ...(asked.has("present") && { presenting: { calm: asked.has("calm"), still: !asked.has("strict"), get exact() { return harness.exact; } } }),
  onSelect: heard("select"), onEdit: (plan: SlateOperationPlan, how: { gesture: boolean }) => { heard("edit")(plan, how); if (!asked.has("refuse")) apply(plan); },
  onOpenIn2D: heard("open"), onProblem: heard("problem"), onPointer: (at: any) => { harness.pointer = at; }, onDrag: heard("drag"), onGhost: (id: string, answer: string) => { heard("ghost")(id, answer); view.setGhosts([]); },
};
let view: SolidView;
const harness: any = { calls, steps: talk?.steps, engine, apply, get slate() { return slate; }, get view() { return view; }, set slate(to) { slate = to; }, mount: (startView?: ViewBox) => (view = mountSolidView(host, Object.create(options, { startView: { value: startView } }))) };
(window as any).harness = harness;

if (asked.has("two")) {
  // The same slate on the 2D canvas, under the 3D one, for comparing.
  const { default: canvas } = await import("../../../src/index");
  const two = document.getElementById("two")!, flat = canvas(two, { ...slate.options, viewPort: { ...slate.options.viewPort, originalWidth: innerWidth, originalHeight: innerHeight }, enabled: false });
  await flat.loadJSON(JSON.stringify(slate));
  harness.two = flat;
}
if (!asked.has("wait")) harness.mount();

const nav = document.querySelector("nav")!;
let apart = false;
const button = (label: string, press: () => void) => { const b = document.createElement("button"); b.textContent = label; b.onclick = press; nav.append(b); };
for (const angle of ["top", "front", "side", "corner"] as ViewName[]) button(angle[0].toUpperCase() + angle.slice(1), () => view.view(angle));
button("Fit", () => view.fit());
button("Layers", () => view.setLayers({ spread: (apart = !apart) ? 1 : 0 }));
harness.ready = true;
