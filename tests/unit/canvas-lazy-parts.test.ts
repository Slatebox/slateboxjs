// The canvas entry's stand-ins for the infographic note code (noteExtrasLazy.ts) and the paper grain (paintLazy.ts):
// they answer as the eager modules do once the code is here, do what was asked in the order it was asked, and a
// plain note or a slate with no grain never fetches anything.
import { describe, expect, it, vi } from "vitest";
import * as lazy from "../../src/core/noteExtrasLazy";
import * as eager from "../../src/core/noteExtras";
import { withBackgroundGrain } from "../../src/core/paintLazy";
import { containerBackground, plainContainerBackground } from "../../src/core/containerBackground";

const settle = async () => {
  for (let i = 0; i < 20; i++) await new Promise((r) => setTimeout(r, 0));
};
const noteWith = (options: Record<string, unknown>) => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "g");
  return { el, node: { id: "n1", options: { ...options }, svgGroup: { node: el } } as any };
};

describe("noteExtrasLazy (the canvas entry's infographic note code)", () => {
  it("answers a legacy shape's ghost at once, by the same rule as Artwork.ts", () => {
    for (const svg of ['<svg><rect width="4" height="4"/></svg>', '<svg><script>x()</script></svg>', '<svg onload="x()"></svg>']) {
      const node = { options: { svgContent: svg } };
      expect(lazy.previewMarkup(node)).toBe(eager.previewMarkup(node));
    }
    expect(lazy.previewMarkup({ options: {} })).toBeNull();
  });

  it("writes a note's role once its code is here, and a role-less note asks for nothing", async () => {
    const plain = noteWith({});
    lazy.applyRoleAttributes(plain.node);
    const titled = noteWith({ sbRole: "title", sbPart: { section: "s1", slot: "kpi" }, sbAccent: "sky" });
    lazy.applyRoleAttributes(titled.node);
    await settle();
    expect(plain.el.getAttribute("data-sb-role")).toBeNull();
    expect(titled.el.getAttribute("data-sb-role")).toBe("title");
    expect(titled.el.getAttribute("data-sb-section")).toBe("s1");
    expect(titled.el.getAttribute("data-sb-slot")).toBe("kpi");
    expect(titled.el.getAttribute("data-sb-accent")).toBe("sky");
  });

  it("applies a room's role options in the order sent, and skips a value of the wrong kind", async () => {
    const { el, node } = noteWith({});
    lazy.applyNoteRoleOptions(node, { sbRole: "kicker" });
    lazy.applyNoteRoleOptions(node, { sbRole: "not-a-role", sbPart: { section: "a", slot: "b" } });
    lazy.applyNoteRoleOptions(node, { sbPart: null });
    await settle();
    expect(node.options.sbRole).toBe("kicker");
    expect(node.options.sbPart).toBeUndefined();
    expect(el.getAttribute("data-sb-role")).toBe("kicker");
    expect(el.getAttribute("data-sb-section")).toBeNull();
  });
});

describe("paintLazy's paper grain", () => {
  it("paints the background without grain first, then again with it once the paint code is here", async () => {
    const cs = { backgroundColor: "#f8fafc", backgroundGrain: { opacity: 0.1, frequency: 0.9, seed: 3 } };
    const painted: Array<ReturnType<typeof containerBackground>> = [];
    const apply = () => painted.push(withBackgroundGrain(plainContainerBackground(cs), cs.backgroundGrain, apply));
    apply();
    await vi.waitFor(() => expect(painted.length).toBe(2), { timeout: 5000 });
    expect(painted[0]).toEqual(plainContainerBackground(cs));
    expect(painted.at(-1)).toEqual(containerBackground(cs));
    expect(painted.at(-1)!.image).toContain("feTurbulence");
  });

  it("a slate with no grain is painted once", async () => {
    const cs = { backgroundColor: "#102030" };
    let calls = 0;
    const apply = (): unknown => (calls++, withBackgroundGrain(plainContainerBackground(cs), undefined, apply));
    apply();
    await settle();
    expect(calls).toBe(1);
  });
});

describe("legacySheetsLazy (an icon's style sheets in the canvas entry)", () => {
  it("asks again once the code is here, and then writes the sheets as every other build does", async () => {
    const { sheetWriter } = await import("../../src/core/legacySheetsLazy");
    const { sheetWriter: real } = await import("../../src/core/legacySheets");
    const again = vi.fn();
    expect(sheetWriter(again)).toBeUndefined();
    await vi.waitFor(() => expect(again).toHaveBeenCalledTimes(1));
    expect(sheetWriter(again)).toBe(real());
    expect(again).toHaveBeenCalledTimes(1);
  });
});
