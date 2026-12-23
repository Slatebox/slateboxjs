// E4 artwork, role and part keys, and the slate key infographic
// (docs/infographics-engine-contract.md 4.1, 4.3-4.5).
import { describe, expect, it, vi } from "vitest";
import { applyPlanToJSON, describeOperations, NODE_KEYS, readSlate, SLATE_OPERATION_TOOL, summarizeSlate, validatePlan } from "../../src/operations";
import { applySlateOperations } from "../../src/core/SlateOperations";
import { artworkPackages } from "../../src/operations/keys/artwork";
import { applyArtworkPackage, applyRoleAttributes } from "../../src/core/Artwork";
import { artworkMarkup, aspectFor } from "../../src/core/ArtworkDraw";
import "../../src/core/mainParts";
import { Invoker } from "../../src/core/Invoker";
import { v1NodeToV2, v2NodeToV1 } from "../../src/core/compat";

const plan = (...operations: any[]) => ({ message: "Done.", operations });
const note = (id: string, extra: Record<string, any> = {}) => ({
  options: { id, text: "", shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 300, height: 150, ...extra },
  relationships: { associations: [] as any[] },
});
const slate = () => ({ _id: "s", shareId: "s", options: { name: "Art" }, nodes: [note("a"), note("b")] });
const optionsOf = (result: any, id: string) => result.slate.nodes.find((n: any) => n.options.id === id).options;

const SCENE =
  `<svg viewBox="0 0 200 100"><defs><linearGradient id="sky"><stop offset="0" stop-color="#bfe3ff" data-sb-token-stop="sky"/></linearGradient>` +
  `<clipPath id="frame"><rect width="200" height="100" rx="12"/></clipPath></defs>` +
  `<g clip-path="url(#frame)"><rect width="200" height="100" fill="url(#sky)"/>` +
  `<circle cx="160" cy="28" r="14" fill="#ffd166" data-sb-token-fill="sun"/></g></svg>`;

describe("artwork key", () => {
  it("stores sanitized markup as svgContent and the rest as artwork; reads without the markup", () => {
    const result = applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { artwork: { svg: SCENE, fit: "slice", tokens: { sun: "#ff7a00" } } } }));
    const options = optionsOf(result, "a");
    expect(options.svgContent.startsWith(`<svg xmlns="http://www.w3.org/2000/svg"`)).toBe(true);
    expect(options.artwork).toEqual({ fit: "slice", align: "xMidYMid", tokens: { sun: "#ff7a00" }, viewBox: [0, 0, 200, 100], v: 1 });
    const read = readSlate(result.slate, { ids: ["a"] }).nodes[0];
    expect(read.artwork).toEqual({ fit: "slice", align: "xMidYMid", tokens: { sun: "#ff7a00" }, viewBox: [0, 0, 200, 100], chars: options.svgContent.length });
    expect(JSON.stringify(summarizeSlate(result.slate))).not.toContain("<svg");
  });

  it("add_nodes takes it in style; null takes it off", () => {
    const added = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["c"], shape: "rectangle", style: { artwork: { svg: SCENE } } }));
    expect(optionsOf(added, "c").artwork.fit).toBe("meet");
    const cleared = applyPlanToJSON(added.slate, plan({ kind: "update_nodes", target: { ids: ["c"] }, changes: { artwork: null } }));
    expect(optionsOf(cleared, "c").svgContent).toBeUndefined();
    expect(optionsOf(cleared, "c").artwork).toBeUndefined();
    expect(readSlate(cleared.slate, { ids: ["c"] }).nodes[0].artwork).toBeNull();
  });

  it("a drawing saved under its old name too is gone when it is taken off, and does not come back at the next load", () => {
    const options = optionsOf(applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { artwork: { svg: SCENE } } })), "a");
    const saved = { ...slate(), nodes: [{ ...note("a"), options: v2NodeToV1(options) }] };
    expect(saved.nodes[0].options.svgString).toBe(options.svgContent);
    // on the canvas: loaded, then a picture in its place
    const node: any = { id: "a", options: v1NodeToV2(saved.nodes[0].options) };
    applyArtworkPackage({ nodes: { one: () => node } } as any, { type: "onNodeArtworkChanged", data: { id: "a", svgContent: null, artwork: null } } as any);
    expect(v1NodeToV2(v2NodeToV1(node.options)).svgContent).toBeUndefined();
    // by a plan
    const off = optionsOf(applyPlanToJSON(saved, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { artwork: null } })), "a");
    expect(v1NodeToV2(off).svgContent).toBeUndefined();
  });

  it("refuses unsafe markup with the sanitizer's message, and bad fields", () => {
    const bad: Array<[unknown, RegExp]> = [
      [{ svg: `<svg viewBox="0 0 1 1"><script>x</script></svg>` }, /<script>/],
      [{ svg: SCENE, fit: "cover" }, /fit/],
      [{ svg: SCENE, align: "center" }, /align/],
      [{ svg: SCENE, tokens: { Sun: "#fff" } }, /token name/],
      [{ svg: SCENE, tokens: { sun: "not a color!" } }, /colou?r/],
      [{ svg: SCENE, extra: 1 }, /unknown field/],
      ["<svg/>", /object/],
    ];
    for (const [value, message] of bad) {
      const checked = validatePlan(plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { artwork: value } }), { userMessage: "x" });
      expect(checked.valid).toBe(false);
      expect(checked.errors.join(" ")).toMatch(message);
    }
  });

  it("survives a shape change and the v1 round trip", () => {
    const withArt = applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { artwork: { svg: SCENE } } }));
    const reshaped = applyPlanToJSON(withArt.slate, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { shape: "ellipse" } }));
    expect(optionsOf(reshaped, "a").artwork).toEqual(optionsOf(withArt, "a").artwork);
    expect(optionsOf(reshaped, "a").svgContent).toBe(optionsOf(withArt, "a").svgContent);
    const options = optionsOf(reshaped, "a");
    const back = v1NodeToV2(JSON.parse(JSON.stringify(v2NodeToV1(v1NodeToV2(options)))));
    expect(back.svgContent).toBe(options.svgContent);
    expect(back.artwork).toEqual(options.artwork);
  });

  it("the live shape handler keeps the artwork", () => {
    const node: any = { options: { svgContent: "<svg/>", artwork: { fit: "meet" } }, setShape: vi.fn() };
    const invoker = new Invoker({ nodes: { one: () => node } } as any);
    invoker.onNodeShapeChanged({ type: "onNodeShapeChanged", data: { id: "a", shape: "ellipse", svgContent: "<svg><script/></svg>" } } as any);
    expect(node.options.svgContent).toBe("<svg/>");
    expect(node.options.artwork).toEqual({ fit: "meet" });
  });

  it("describes itself with a combinator-free schema", () => {
    const described = describeOperations() as any;
    expect(described.noteKeys.artwork.properties.fit.enum).toEqual(["meet", "slice", "none"]);
    const tool = JSON.stringify(SLATE_OPERATION_TOOL.parameters);
    for (const word of ["oneOf", "anyOf", "uniqueItems"]) expect(tool).not.toContain(word);
  });
});

describe("artwork rendering (pure)", () => {
  const stored = { fit: "meet", align: "xMidYMid", tokens: { sun: "#ff7a00", sky: "#003366" }, viewBox: [0, 0, 200, 100], v: 1 } as any;

  it("rewrites ids per note, with every reference to them", () => {
    const markup = artworkMarkup(SCENE, "n1", stored)!;
    expect(markup).toContain(`id="sbart-n1-sky"`);
    expect(markup).toContain(`fill="url(#sbart-n1-sky)"`);
    expect(markup).toContain(`clip-path="url(#sbart-n1-frame)"`);
    expect(markup).not.toMatch(/id="sky"/);
    // No <defs> of its own: SVG.js takes the first <defs> in the page for the canvas's (markers).
    expect(markup).not.toContain("<defs");
    expect(markup).toMatch(/<g><linearGradient id="sbart-n1-sky"/);
    // Two copies of a scene never share a gradient.
    expect(artworkMarkup(SCENE, "n2", stored)).toContain(`id="sbart-n2-sky"`);
  });

  it("paints token slots and keeps the markup's own color for a missing token", () => {
    const markup = artworkMarkup(SCENE, "n1", stored)!;
    expect(markup).toMatch(/<circle[^>]*fill="#ff7a00"/);
    expect(markup).toMatch(/<stop[^>]*stop-color="#003366"/);
    const partial = artworkMarkup(SCENE, "n1", { ...stored, tokens: {} })!;
    expect(partial).toMatch(/<circle[^>]*fill="#ffd166"/);
  });

  it("fills the note with the fit's preserveAspectRatio", () => {
    const markup = artworkMarkup(SCENE, "n1", stored)!;
    expect(markup).toMatch(/^<svg [^>]*width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet"/);
    expect(aspectFor({ fit: "none", align: "xMinYMin" })).toBe("none");
    expect(aspectFor({ fit: "slice", align: "xMinYMax" })).toBe("xMinYMax slice");
  });

  it("draws nothing for markup or a record it cannot accept", () => {
    expect(artworkMarkup(`<svg viewBox="0 0 1 1"><script/></svg>`, "n1", stored)).toBeNull();
    expect(artworkMarkup(SCENE, "n1", { ...stored, fit: "stretch" })).toBeNull();
    expect(artworkMarkup(SCENE, "n1", { ...stored, tokens: { sun: "url(javascript:x)" } })).toBeNull();
  });

  it("a room's artwork package is sanitized again before it is stored", () => {
    const node: any = { id: "a", options: {}, nestedSvg: { remove: vi.fn() } };
    const s: any = { nodes: { one: () => node } };
    applyArtworkPackage(s, { type: "onNodeArtworkChanged", data: { id: "a", svgContent: `<svg viewBox="0 0 1 1"><script/></svg>`, artwork: stored } } as any);
    expect(node.options.svgContent).toBeUndefined();
  });
});

describe("role and part keys", () => {
  it("store, read and refuse", () => {
    const result = applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { role: "stat", part: { section: "kpis", slot: "value", index: 2 } } }));
    expect(optionsOf(result, "a")).toMatchObject({ sbRole: "stat", sbPart: { section: "kpis", slot: "value", index: 2 } });
    expect(readSlate(result.slate, { ids: ["a"] }).nodes[0]).toMatchObject({ role: "stat", part: { section: "kpis", slot: "value", index: 2 } });
    const cleared = applyPlanToJSON(result.slate, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { role: null, part: null } }));
    expect(optionsOf(cleared, "a").sbRole).toBeUndefined();
    expect(optionsOf(cleared, "a").sbPart).toBeUndefined();
    for (const changes of [{ role: "hero-image" }, { part: { section: "a b", slot: "value" } }, { part: { section: "s", slot: "Value" } }, { part: { section: "s", slot: "v", index: 1000 } }, { part: { section: "s", slot: "v", x: 1 } }]) {
      expect(validatePlan(plan({ kind: "update_nodes", target: { ids: ["a"] }, changes }), { userMessage: "x" }).valid, JSON.stringify(changes)).toBe(false);
    }
    expect(NODE_KEYS.role.description).toMatch(/infographic/);
  });

  it("send onNodeOptionsChanged, which the Invoker takes and draws as attributes", () => {
    expect(artworkPackages("a", { role: "title" }, { sbRole: "title" })).toEqual([{ type: "onNodeOptionsChanged", data: { id: "a", options: { sbRole: "title" } } }]);
    expect(artworkPackages("a", { part: null }, {})).toEqual([{ type: "onNodeOptionsChanged", data: { id: "a", options: { sbPart: null } } }]);

    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const node: any = { options: {}, svgGroup: { node: group } };
    const invoker = new Invoker({ nodes: { one: () => node } } as any);
    invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "a", options: { sbRole: "stat", sbPart: { section: "kpis", slot: "value" } } } } as any);
    expect(group.getAttribute("data-sb-role")).toBe("stat");
    expect(group.getAttribute("data-sb-section")).toBe("kpis");
    expect(group.getAttribute("data-sb-slot")).toBe("value");
    invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "a", options: { sbRole: "not-a-role" } } } as any);
    expect(node.options.sbRole).toBe("stat");
    invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "a", options: { sbRole: null } } } as any);
    expect(group.hasAttribute("data-sb-role")).toBe(false);
  });

  it("writes data-sb-accent only for a plain word", () => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    applyRoleAttributes({ options: { sbRole: "hero", sbAccent: "raster" }, svgGroup: { node: group } });
    expect(group.getAttribute("data-sb-accent")).toBe("raster");
    applyRoleAttributes({ options: { sbAccent: `x" onload="y` }, svgGroup: { node: group } });
    expect(group.hasAttribute("data-sb-accent")).toBe(false);
  });

  it("go out through applySlateOperations", () => {
    const nodes = [note("a")].map((n) => ({ id: n.options.id, ...n }));
    const live = {
      options: { name: "T", containerStyle: {} },
      nodes: { allNodes: nodes, one: (id: string) => nodes.find((n) => n.options.id === id) },
      collab: { invoke: vi.fn(), send: vi.fn() },
    };
    applySlateOperations(live, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { role: "kicker", artwork: { svg: SCENE } } }), { userMessage: "x" });
    const packages = live.collab.send.mock.calls.flatMap(([value]: any[]) => value);
    expect(packages).toContainEqual({ type: "onNodeOptionsChanged", data: { id: "a", options: { sbRole: "kicker" } } });
    const art = packages.find((p: any) => p.type === "onNodeArtworkChanged");
    expect(art.data.artwork.viewBox).toEqual([0, 0, 200, 100]);
    expect(art.data.svgContent).toContain("<svg");
  });
});

describe("slate key infographic", () => {
  const record = { v: 1, frame: "portrait", sections: [{ id: "kpis", kind: "stat" }], facts: [{ id: "f1", value: 42, source: "Annual report" }] };

  it("stores plain JSON, sends the live package, and null takes it off", () => {
    const result = applyPlanToJSON(slate(), plan({ kind: "update_slate", changes: { infographic: record } }));
    expect(result.slate.options.infographic).toEqual(record);
    const cleared = applyPlanToJSON(result.slate, plan({ kind: "update_slate", changes: { infographic: null } }));
    expect(cleared.slate.options.infographic).toBeUndefined();

    const live = { options: { name: "T", containerStyle: {} }, nodes: { allNodes: [], one: () => undefined }, collab: { invoke: vi.fn(), send: vi.fn() } };
    applySlateOperations(live, plan({ kind: "update_slate", changes: { infographic: record } }), { userMessage: "x" });
    const packages = live.collab.send.mock.calls.flatMap(([value]: any[]) => value);
    expect(packages).toContainEqual({ type: "onSlateInfographicChanged", data: { infographic: record } });
  });

  it("refuses what is not plain JSON, or too large", () => {
    for (const value of ["text", [1, 2], { at: new Date() }, { n: Infinity }, { big: "x".repeat(200001) }]) {
      expect(validatePlan(plan({ kind: "update_slate", changes: { infographic: value } }), { userMessage: "x" }).valid).toBe(false);
    }
    expect((describeOperations() as any).slateKeys.infographic.description).toMatch(/infographic/);
  });
});
