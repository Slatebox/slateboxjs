// Several slates on one page (a gallery of infographic cards, the looks side by side, a course's previews) each keep
// their own <defs>: no id is written twice in the document, and every url(#id) and href="#id" a slate draws resolves
// inside that slate's own canvas (defsScope.ts). Before, two slates of the same template both wrote sb-g-<noteId>, and
// the later ones drew with the first one's gradient (slatebox.com's infographic cards, 2026-12-11).
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Slatebox } from "../../src/compat-facade";
import { DEFS_SCOPE_ATTR, defsScopeOf, newDefsScope } from "../../src/core/defsScope";
import { effectFilterId, elevationIdOf, gradientIdOf } from "../../src/core/Paint";
import { applyPlanToJSON } from "../../src/operations";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

const SCENE =
  `<svg viewBox="0 0 200 100"><defs><linearGradient id="sky"><stop offset="0" stop-color="#bfe3ff"/></linearGradient><linearGradient id="sky2" href="#sky"/>` +
  `<clipPath id="frame"><rect width="200" height="100" rx="12"/></clipPath></defs>` +
  `<g clip-path="url(#frame)"><rect width="200" height="100" fill="url(#sky)"/><rect width="20" height="20" fill="url(#sky2)"/></g></svg>`;

const gradient = { type: "linear", angle: 90, stops: [{ offset: 0, color: "#0f1c33" }, { offset: 1, color: "#1e3a8a" }] };
const note = (id: string, extra: Record<string, any>, associations: any[] = []) => ({
  options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 300, height: 150, ...extra },
  relationships: { associations },
});

/** One infographic-like slate: every kind of def the engine writes, with the same note ids in every copy. */
function template(dark: boolean) {
  const base = {
    _id: "t", shareId: "t",
    options: { name: "Card", containerStyle: { backgroundColor: dark ? "#0f1c33" : "#f4ecd8", backgroundGlows: [{ x: 40, y: 40, radius: 120, color: "#f2a93b", opacity: 0.4 }] } },
    nodes: [
      note("ig-1-frame", { fillGradient: dark ? gradient : { ...gradient, stops: [{ offset: 0, color: "#fffaf0" }, { offset: 1, color: "#f4ecd8" }] }, elevation: "e2" }, [
        { id: "l1", parentId: "ig-1-frame", childId: "ig-1-title", lineEffect: "pencil", showChildArrow: true, showParentArrow: true, lineColor: "#333", lineWidth: 2 },
      ]),
      note("ig-1-title", { xPos: 400, glow: { color: "#7dd3fc", radius: 10, opacity: 0.6 }, filters: { vect: "dropShadow", text: "pencil" } }),
      note("ig-1-badge", { xPos: 800, filters: { vect: "postItNote" } }),
      note("ig-1-art", { yPos: 300 }),
    ],
  };
  // The artwork is stored the way a plan writes it (sanitized markup plus its record).
  return applyPlanToJSON(base, { message: "Art.", operations: [{ kind: "update_nodes", target: { ids: ["ig-1-art"] }, changes: { artwork: { svg: SCENE } } }] }).slate;
}

const REF = /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g;

/** Every id a url(#..) or href="#.." in this canvas points at. */
function referencedIds(root: Element): string[] {
  const out: string[] = [];
  for (const el of [root, ...Array.from(root.querySelectorAll("*"))]) {
    for (const attr of Array.from(el.attributes)) {
      if ((attr.name === "href" || attr.name === "xlink:href") && attr.value.startsWith("#")) out.push(attr.value.slice(1));
      else for (const m of attr.value.matchAll(REF)) out.push(m[1]);
    }
  }
  return out;
}

function expectOwnDefs(canvases: Element[]) {
  const ids = Array.from(document.querySelectorAll("[id]")).map((el) => el.id);
  const repeated = ids.filter((id, i) => ids.indexOf(id) !== i);
  expect(repeated).toEqual([]);
  for (const canvas of canvases) {
    const refs = referencedIds(canvas);
    expect(refs.length).toBeGreaterThan(0);
    for (const id of refs) {
      const found = document.getElementById(id);
      expect(found, `url(#${id}) resolves`).not.toBeNull();
      expect(canvas.contains(found), `url(#${id}) resolves inside its own slate`).toBe(true);
    }
  }
}

async function settle() {
  // The paint and line parts are drawn a moment after loadJSON resolves.
  await new Promise((resolve) => setTimeout(resolve, 100));
}

function host() {
  const el = document.createElement("div");
  document.body.appendChild(el);
  return el;
}

describe("two slates in one document", () => {
  let made: Slate[] = [];
  afterEach(() => {
    for (const slate of made) {
      try {
        slate.destroy();
      } catch {}
    }
    made = [];
    document.body.innerHTML = "";
  });

  it("each takes its own scope, written on its canvas", () => {
    const [a, b] = [new Slate(host(), {} as any), new Slate(host(), {} as any)];
    made.push(a, b);
    const [sa, sb] = [a.canvas.node.getAttribute(DEFS_SCOPE_ATTR), b.canvas.node.getAttribute(DEFS_SCOPE_ATTR)];
    expect(sa).toMatch(/^s[a-z0-9]+$/);
    expect(sa).not.toBe(sb);
    expect(defsScopeOf(a.canvas)).toBe(sa);
  });

  it("the same template drawn twice (svgEngine): no duplicate ids, every url(#id) resolves within its own slate", async () => {
    for (const dark of [false, true]) {
      const slate = new Slate(host(), {} as any);
      made.push(slate);
      await slate.loadJSON(JSON.stringify(template(dark)) as any);
    }
    await settle();
    const canvases = made.map((s) => s.canvas.node as Element);
    // Every kind of def the engine writes is there in both slates.
    for (const canvas of canvases) {
      const scope = defsScopeOf(canvas);
      for (const id of [`sb-g-${scope}-ig-1-frame`, `sb-elev-${scope}-ig-1-frame`, `sb-glow-${scope}-ig-1-title`, `sb-bg-glow-${scope}-0`, `sb-pencil-filter-${scope}`, `sb-postit-drop-shadow-${scope}`, `sbart-${scope}-ig-1-art-sky`, `sbart-${scope}-ig-1-art-frame`]) {
        expect(canvas.querySelector(`[id="${id}"]`), id).not.toBeNull();
      }
      expect(canvas.querySelectorAll("marker").length).toBeGreaterThan(0);
    }
    expectOwnDefs(canvases);
    // The dark card's frame draws its own dark gradient, not the light card's.
    const [light, dark] = canvases.map((canvas) => {
      const id = `sb-g-${defsScopeOf(canvas)}-ig-1-frame`;
      expect(canvas.querySelector(`[fill="url(#${id})"]`), "the frame wears its own gradient").not.toBeNull();
      // As the browser resolves url(#id): the first element in the document with that id.
      return document.getElementById(id)?.querySelector("stop")?.getAttribute("stop-color");
    });
    expect(light).toBe("#fffaf0");
    expect(dark).toBe("#0f1c33");
  });

  it("the Raphael-era shape (Slatebox.slate over the same engine) scopes its defs too", async () => {
    const slates: any[] = [];
    for (const dark of [false, true]) {
      const el = host();
      el.id = `legacy-${slates.length}`;
      const legacy = await new (Slatebox as any).slate({ container: el.id }, {}).init();
      await legacy.loadJSON(JSON.stringify(template(dark)));
      slates.push(legacy);
      made.push(legacy.v2);
    }
    await settle();
    const canvases = slates.map((s) => s.v2.canvas.node as Element);
    expect(defsScopeOf(canvases[0])).not.toBe(defsScopeOf(canvases[1]));
    expectOwnDefs(canvases);
  });

  it("a note removed takes only its own slate's defs with it", async () => {
    for (const dark of [false, true]) {
      const slate = new Slate(host(), {} as any);
      made.push(slate);
      await slate.loadJSON(JSON.stringify(template(dark)) as any);
    }
    await settle();
    const [a, b] = made;
    (a as any).nodes.remove?.("ig-1-frame") ?? (a as any).removeNode?.("ig-1-frame");
    await settle();
    expect(a.canvas.node.querySelector(`[id="sb-g-${defsScopeOf(a.canvas)}-ig-1-frame"]`)).toBeNull();
    expect(b.canvas.node.querySelector(`[id="sb-g-${defsScopeOf(b.canvas)}-ig-1-frame"]`)).not.toBeNull();
  });
});

describe("defsScope helpers", () => {
  it("names a def in a scope, or plainly without one", () => {
    expect(gradientIdOf("n 1", "s1ab")).toBe("sb-g-s1ab-n_1");
    expect(gradientIdOf("n1")).toBe("sb-g-n1");
    expect(elevationIdOf("n1", "s1ab")).toBe("sb-elev-s1ab-n1");
    expect(newDefsScope()).toMatch(/^s[a-z0-9]+$/);
    expect(newDefsScope()).not.toBe(newDefsScope());
  });

  it("an effect's filter is one per slate, written once, and none off a canvas", () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute(DEFS_SCOPE_ATTR, "s9");
    document.body.appendChild(svg);
    let defs: Element | null = null;
    const root = { node: svg, defs: () => ({ node: (defs ??= svg.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "defs"))) }) };
    const el = { root: () => root };
    expect(effectFilterId(el, "dropShadow")).toBe("sb-drop-shadow-s9");
    expect(effectFilterId(el, "dropShadow")).toBe("sb-drop-shadow-s9");
    expect(effectFilterId(el, "pencil")).toBe("sb-pencil-filter-s9");
    expect(svg.querySelectorAll('[id="sb-drop-shadow-s9"]').length).toBe(1);
    expect(svg.querySelector('[id="sb-drop-shadow-s9"] feOffset')?.getAttribute("dy")).toBe("3");
    expect(svg.querySelector('[id="sb-pencil-filter-s9"] feTurbulence')?.getAttribute("baseFrequency")).toBe("0.03");
    expect(effectFilterId(el, "blur")).toBeNull();
    expect(effectFilterId({ root: () => null }, "dropShadow")).toBeNull();
    svg.remove();
  });

  it("a canvas without a scope (a bare svg.js canvas) reads as none", () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    svg.appendChild(g);
    expect(defsScopeOf(g)).toBe("");
    svg.setAttribute(DEFS_SCOPE_ATTR, "s9");
    expect(defsScopeOf(g)).toBe("s9");
    expect(defsScopeOf({ node: g })).toBe("s9");
    expect(defsScopeOf(null)).toBe("");
  });
});
