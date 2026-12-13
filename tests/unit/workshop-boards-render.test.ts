// The two exported workshop boards with no render test (posture-1213 coverage P2-4): MoonGalleryBoard (the panorama
// wall) and ReleasePlan (ReleasePlanReadout, ReleaseMoveControls). Each is mounted with fixture props in jsdom, its
// readout text is checked, and one move is made through its buttons, the way a keyboard or screen-reader user makes it.
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MoonGalleryBoard } from "../../src/workshops/MoonGalleryBoard";
import { ReleaseMoveControls, ReleasePlanReadout, type WorkshopMove } from "../../src/workshops/ReleasePlan";
import { moonGallery, type MoonGalleryModel } from "../../src/workshops/moonGallery";
import { moveWorkshopCard, releasePlan, validateWorkshop, type Workshop } from "../../src/workshops/model";

const h = React.createElement;
let root: Root | null = null;
let host: HTMLDivElement | null = null;

beforeAll(() => {
  (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
});
afterEach(() => {
  act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
});

function mount(element: React.ReactElement) {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root!.render(element));
  return host;
}
const buttons = (el: Element) => Array.from(el.querySelectorAll("button")).map((b) => b.textContent);
const button = (el: Element, text: string) => Array.from(el.querySelectorAll("button")).find((b) => b.textContent === text)!;

describe("MoonGalleryBoard", () => {
  it("reads how many panels hang, offers only the panel that can hang next, and hangs it", () => {
    const onChange = vi.fn();
    const el = mount(h(MoonGalleryBoard, { value: moonGallery, onChange }));
    expect(el.querySelector("section")?.getAttribute("aria-label")).toBe("Panorama wall");
    expect(el.querySelector('output[aria-label="Panorama"]')?.textContent).toBe("1 of 3 panels on the wall.");
    // Coast hangs only after Moon (the author's rule), so Moon is the one button.
    expect(buttons(el)).toEqual(["Hang Moon"]);
    act(() => button(el, "Hang Moon").click());
    expect(onChange).toHaveBeenCalledTimes(1);
    const next: MoonGalleryModel = onChange.mock.calls[0][0];
    expect(next.hung).toEqual(["dunes", "moon"]);
    expect(moonGallery.hung).toEqual(["dunes"]);
  });

  it("previews a focused panel in the readout, and the next value offers the panel after it", () => {
    const onPreview = vi.fn();
    const el = mount(h(MoonGalleryBoard, { value: moonGallery, onChange: () => {}, onPreview }));
    act(() => button(el, "Hang Moon").focus());
    expect(el.querySelector('output[aria-label="Panorama"]')?.textContent).toBe("Moon lines up with its hook.");
    expect(onPreview).toHaveBeenLastCalledWith(expect.objectContaining({ hung: ["dunes", "moon"] }));
    act(() => button(el, "Hang Moon").blur());
    expect(el.querySelector('output[aria-label="Panorama"]')?.textContent).toBe("1 of 3 panels on the wall.");
    const two = { ...moonGallery, hung: ["dunes", "moon"] };
    act(() => root!.render(h(MoonGalleryBoard, { value: two, onChange: () => {} })));
    expect(buttons(el)).toEqual(["Hang Coast"]);
  });

  it("a full wall says so; a read-only wall and a reserved panel offer no button", () => {
    const full = { ...moonGallery, hung: ["dunes", "moon", "coast"] };
    const el = mount(h(MoonGalleryBoard, { value: full, onChange: () => {} }));
    expect(el.querySelector('output[aria-label="Panorama"]')?.textContent).toBe("The panorama is complete.");
    act(() => root!.render(h(MoonGalleryBoard, { value: moonGallery, onChange: () => {}, readOnly: true })));
    expect(buttons(el)).toEqual([]);
    act(() => root!.render(h(MoonGalleryBoard, { value: moonGallery, onChange: () => {}, enabledIds: ["coast"] })));
    expect(buttons(el)).toEqual([]);
  });
});

describe("ReleasePlan", () => {
  const plan = (): Workshop => validateWorkshop(structuredClone(releasePlan));

  it("ReleasePlanReadout reads each window's points and each dependency", () => {
    const value = plan();
    const el = mount(h(ReleasePlanReadout, { value }));
    for (const lane of value.lanes.filter((l) => l.capacity !== undefined)) {
      const out = el.querySelector(`output[aria-label="${lane.label} capacity"]`);
      expect(out?.textContent).toMatch(new RegExp(`^\\d+ / ${lane.capacity} points$`));
      expect(el.querySelector(`meter[aria-label="${lane.label} point budget"]`)?.getAttribute("max")).toBe(String(lane.capacity));
    }
    const needs = Array.from(el.querySelectorAll('section[aria-label="Feature dependencies"] li')).map((li) => li.textContent);
    expect(needs.length).toBe(value.cards.reduce((n, c) => n + (c.dependsOn?.length ?? 0), 0));
    expect(needs.every((t) => / needs .+ · .+/.test(t ?? ""))).toBe(true);
    expect(el.querySelector('[role="status"]')).toBeNull();
  });

  it("ReleaseMoveControls stages a move, the readout previews it, and Apply hands it back", () => {
    const value = plan();
    const feature = value.cards[0];
    const staged: { candidate: Workshop; move: WorkshopMove }[] = [];
    const apply = vi.fn();
    const cancel = vi.fn();
    const controls = (preview: WorkshopMove | null) =>
      h(ReleaseMoveControls, { value, preview, stage: (candidate, move) => staged.push({ candidate, move }), apply, cancel });
    const el = mount(controls(null));
    expect(el.querySelector("legend")?.textContent).toBe("Schedule a feature");
    expect((el.querySelector("select") as HTMLSelectElement).value).toBe(feature.id);
    const offers = buttons(el).filter((t) => t?.startsWith("Preview "));
    expect(offers.length).toBeGreaterThan(0);
    act(() => button(el, offers[0]!).click());
    expect(staged).toHaveLength(1);
    const { candidate, move } = staged[0];
    expect(move.cardId).toBe(feature.id);
    expect(candidate).toEqual(moveWorkshopCard(value, feature.id, move.laneId));
    // With the move staged: Apply and Cancel appear, and the readout names the move.
    act(() => root!.render(h("div", null, controls(move), h(ReleasePlanReadout, { value, preview: candidate }))));
    expect(buttons(el)).toContain("Apply move");
    const lane = value.lanes.find((l) => l.id === move.laneId)!;
    expect(el.querySelector('[role="status"]')?.textContent).toContain(`${feature.label} → ${lane.label}`);
    act(() => button(el, "Apply move").click());
    expect(apply).toHaveBeenCalledTimes(1);
    act(() => button(el, "Cancel preview").click());
    expect(cancel).toHaveBeenCalledTimes(1);
  });
});
