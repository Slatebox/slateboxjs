// Follow-up to defs-scope.test.ts: the arrowheads a connector draws (svg-connectable's <marker> defs) and the ids
// svg.js makes up itself (a two-color "a-b" fill's <linearGradient>, the connect-drag preview's <marker>) are named in
// the slate's scope too. Two slates with connectors and gradients in one document: no id twice, and every url(#id)
// resolves inside its own slate, on both engine shapes (Slate, and the Raphael-era Slatebox.slate over it).
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Slatebox } from "../../src/compat-facade";
import { DEFS_SCOPE_ATTR, defsScopeOf } from "../../src/core/defsScope";
import { scopeSvgjsIds } from "../../src/core/svgjsIds";
import { createMarker } from "../../src/vendor/svg-connectable/utils/markers.js";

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

const note = (id: string, extra: Record<string, any>, associations: any[] = []) => ({
  options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 200, height: 100, ...extra },
  relationships: { associations },
});

/** The same note ids in every copy: two connectors with arrowheads at both ends, and two-color fills. */
function template() {
  return {
    _id: "t", shareId: "t",
    options: { name: "Flow" },
    nodes: [
      note("a", { backgroundColor: "#ff0000-#0000ff" }, [
        { id: "l1", parentId: "a", childId: "b", showChildArrow: true, showParentArrow: true, lineColor: "#333", lineWidth: 2 },
      ]),
      note("b", { xPos: 400, backgroundColor: "#00ff00-#000000" }, [
        { id: "l2", parentId: "b", childId: "c", showChildArrow: true, lineColor: "#333", lineWidth: 3 },
      ]),
      note("c", { xPos: 800 }),
    ],
  };
}

const REF = /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g;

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
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  for (const canvas of canvases) {
    const scope = defsScopeOf(canvas);
    expect(scope).not.toBe("");
    const refs = referencedIds(canvas);
    // Both kinds are drawn: arrowheads and svg.js gradients.
    expect(refs.filter((id) => /^(source|target)-triangle-/.test(id)).length).toBe(3);
    expect(refs.filter((id) => id.startsWith("SvgjsLinearGradient")).length).toBeGreaterThanOrEqual(2);
    for (const id of refs) {
      const found = document.getElementById(id);
      expect(found, `url(#${id}) resolves`).not.toBeNull();
      expect(canvas.contains(found), `url(#${id}) resolves inside its own slate`).toBe(true);
      // Every id this slate points at carries its own scope, so a second copy of the engine can never write it.
      expect(id, `${id} carries the slate's scope`).toContain(`-${scope}-`);
    }
  }
}

async function settle() {
  await new Promise((resolve) => setTimeout(resolve, 100));
}

function host() {
  const el = document.createElement("div");
  document.body.appendChild(el);
  return el;
}

describe("two slates with connectors and gradients in one document", () => {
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

  it("svgEngine: arrowheads and svg.js gradients are named in each slate's scope", async () => {
    for (let i = 0; i < 2; i++) {
      const slate = new Slate(host(), {} as any);
      made.push(slate);
      await slate.loadJSON(JSON.stringify(template()) as any);
    }
    await settle();
    const canvases = made.map((s) => s.canvas.node as Element);
    for (const canvas of canvases) {
      const scope = defsScopeOf(canvas);
      expect(canvas.querySelectorAll(`marker[id^="target-triangle-${scope}-"]`).length).toBe(2);
      expect(canvas.querySelectorAll(`marker[id^="source-triangle-${scope}-"]`).length).toBe(1);
      expect(canvas.querySelectorAll(`linearGradient[id^="SvgjsLinearGradient-${scope}-"]`).length).toBeGreaterThanOrEqual(2);
    }
    expectOwnDefs(canvases);
  });

  it("a line's arrowheads stay in scope when its width changes (the markers are rebuilt)", async () => {
    for (let i = 0; i < 2; i++) {
      const slate = new Slate(host(), {} as any);
      made.push(slate);
      await slate.loadJSON(JSON.stringify(template()) as any);
    }
    await settle();
    for (const slate of made) {
      for (const node of (slate as any).nodes.allNodes) {
        for (const assoc of node.relationships?.associations ?? []) assoc.line?.setStrokeWidth?.(6);
      }
    }
    await settle();
    expectOwnDefs(made.map((s) => s.canvas.node as Element));
  });

  it("the Raphael-era shape (Slatebox.slate over the same engine) scopes them too", async () => {
    const slates: any[] = [];
    for (let i = 0; i < 2; i++) {
      const el = host();
      el.id = `legacy-ids-${i}`;
      const legacy = await new (Slatebox as any).slate({ container: el.id }, {}).init();
      await legacy.loadJSON(JSON.stringify(template()));
      slates.push(legacy);
      made.push(legacy.v2);
    }
    await settle();
    const canvases = slates.map((s) => s.v2.canvas.node as Element);
    expect(defsScopeOf(canvases[0])).not.toBe(defsScopeOf(canvases[1]));
    expectOwnDefs(canvases);
  });
});

describe("scopeSvgjsIds", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("a made-up id inside a slate's canvas carries the scope; outside, or set on purpose, it is plain svg.js", () => {
    scopeSvgjsIds();
    scopeSvgjsIds(); // installing twice changes nothing
    const scoped = SVG().addTo(host());
    scoped.node.setAttribute(DEFS_SCOPE_ATTR, "sq1");
    const bare = SVG().addTo(host());
    const inScope = scoped.gradient("linear", (add: any) => add.stop(0, "#fff"));
    const outside = bare.gradient("linear", (add: any) => add.stop(0, "#fff"));
    expect(inScope.id()).toMatch(/^SvgjsLinearGradient-sq1-\d+$/);
    expect(inScope.url()).toBe(`url(#${inScope.id()})`);
    expect(outside.id()).toMatch(/^SvgjsLinearGradient\d+$/);
    const named = scoped.rect(1, 1).id("mine");
    expect(named.id()).toBe("mine");
    // A marker handed to marker() takes its id the same way (the connect-drag preview arrow).
    const path = scoped.path("M0 0 L10 0");
    const arrow = scoped.marker(7, 7, (add: any) => add.path("M0,0 L7,3.5 L0,7 z"));
    (path as any).marker("end", arrow);
    expect(path.attr("marker-end")).toMatch(/^url\(#SvgjsMarker-sq1-\d+\)$/);
  });

  it("an arrowhead takes its canvas's scope, or none on a bare svg.js canvas", () => {
    const scoped = SVG().addTo(host());
    scoped.node.setAttribute(DEFS_SCOPE_ATTR, "sq2");
    const bare = SVG().addTo(host());
    expect(createMarker("default", 0, false, 2, scoped.group(), "#000").id).toMatch(/^target-triangle-sq2-[0-9a-f]+$/);
    expect(createMarker("default", 0, true, 2, bare.group(), "#000").id).toMatch(/^source-triangle-[0-9a-f]+$/);
  });
});
