// The v1 Raphael-era shape (Slatebox.slate, compat-facade.ts) round-trips a note's infographic role and part
// (options.sbRole / options.sbPart, keys/artwork.ts and keys/part.ts) the way the svgEngine shape does. The app's
// exports skip legend and decoration notes by sbRole (mermaid/export.mjs isDecoration, app B21), and its reconcile
// writes the role through either shape, so a facade that dropped the key on save would bring the legends back.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slatebox } from "../../src/compat-facade";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

const part = { section: "legend", slot: "item", index: 0 };
const saved = {
  _id: "s", shareId: "s",
  options: { name: "Legend round trip" },
  nodes: [
    { options: { id: "legend-1", text: "Key", xPos: 10, yPos: 20, width: 120, height: 40, sbRole: "legend", sbPart: part }, relationships: { associations: [] } },
    { options: { id: "plain", text: "Plain", xPos: 200, yPos: 20, width: 120, height: 40 }, relationships: { associations: [] } },
  ],
};

let made: any[] = [];
async function legacySlate() {
  const el = document.createElement("div");
  el.id = `legacy-${made.length}`;
  document.body.appendChild(el);
  const slate = await new (Slatebox as any).slate({ container: el.id }, {}).init();
  made.push(slate);
  return slate;
}
const exported = (slate: any) => {
  const data = JSON.parse(slate.exportJSON());
  const nodes = Array.isArray(data.nodes) ? data.nodes : Object.values(data.nodes || {});
  return new Map<string, any>(nodes.map((n: any) => [n.options.id, n.options]));
};
const settle = () => new Promise((resolve) => setTimeout(resolve, 50));

afterEach(() => {
  for (const slate of made) {
    try {
      slate.v2?.destroy();
    } catch {}
  }
  made = [];
  document.body.innerHTML = "";
});

describe("Slatebox.slate (v1 facade) round-trips options.sbRole", () => {
  it("load, then save: the role and part come back unchanged, and a plain note gains none", async () => {
    const slate = await legacySlate();
    await slate.loadJSON(JSON.stringify(saved));
    await settle();
    const out = exported(slate);
    expect(out.get("legend-1")?.sbRole).toBe("legend");
    expect(out.get("legend-1")?.sbPart).toEqual(part);
    expect(out.get("plain")).toBeDefined();
    expect("sbRole" in out.get("plain")).toBe(false);
    // The facade's own view of the note reads the role too.
    expect(slate.nodes.one("legend-1")?.options.sbRole).toBe("legend");
  });

  it("save, then load into a second facade: the role survives, and the note draws data-sb-role", async () => {
    const first = await legacySlate();
    await first.loadJSON(JSON.stringify(saved));
    await settle();
    const second = await legacySlate();
    await second.loadJSON(first.exportJSON());
    await settle();
    expect(exported(second).get("legend-1")?.sbRole).toBe("legend");
    const group = second.v2.canvas.node.querySelector('[data-node-id="legend-1"]');
    expect(group?.getAttribute("data-sb-role")).toBe("legend");
  });

  it("a note added through the facade with a role keeps it on save", async () => {
    const slate = await legacySlate();
    slate.nodes.add(new (Slatebox as any).node({ id: "added", text: "Key", xPos: 0, yPos: 0, width: 100, height: 40, sbRole: "legend" }));
    await settle();
    expect(exported(slate).get("added")?.sbRole).toBe("legend");
  });

  it("a role written through the facade's options reaches the engine and the save; null-ing it through the engine removes it", async () => {
    const slate = await legacySlate();
    await slate.loadJSON(JSON.stringify(saved));
    await settle();
    const plain = slate.nodes.one("plain");
    plain.options.sbRole = "footer";
    expect(plain.v2.options.sbRole).toBe("footer");
    expect(exported(slate).get("plain")?.sbRole).toBe("footer");
    // The collab path (onNodeOptionsChanged with sbRole null) removes the role on either shape.
    slate.v2.invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "plain", options: { sbRole: null } } });
    await settle();
    expect("sbRole" in exported(slate).get("plain")).toBe(false);
    expect(slate.nodes.one("plain")?.options.sbRole).toBeUndefined();
  });

  it("a key the engine removes later (an ungroup's groupId, a role) is not answered by the facade's own stale copy", async () => {
    const slate = await legacySlate();
    await slate.loadJSON(JSON.stringify({ ...saved, nodes: saved.nodes.map((n) => ({ ...n, options: { ...n.options, groupId: "g1" } })) }));
    await settle();
    const legend = slate.nodes.one("legend-1");
    expect(legend.options.groupId).toBe("g1");
    delete legend.v2.options.groupId;
    delete legend.v2.options.sbRole;
    expect(legend.options.groupId).toBeUndefined();
    expect(legend.options.sbRole).toBeUndefined();
    expect(Object.keys(legend.options)).not.toContain("groupId");
    expect("sbRole" in legend.options).toBe(false);
    // Renamed v1 aliases still read through, and the part the engine kept is still there.
    expect(legend.options.xPos).toBe(10);
    expect(legend.options.sbPart).toEqual(part);
    expect(legend.options.id).toBe("legend-1");
    expect(Object.getOwnPropertyDescriptor(legend.options, "groupId")).toBeUndefined();
    // A role the engine adds after the wrapper was made is seen by "in" as well as by a read.
    const plain = slate.nodes.one("plain");
    slate.v2.invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "plain", options: { sbRole: "legend" } } });
    expect(plain.options.sbRole).toBe("legend");
    expect("sbRole" in plain.options).toBe(true);
  });
});
