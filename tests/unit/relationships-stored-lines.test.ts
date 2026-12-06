import { describe, it, expect, vi } from "vitest";
import { Relationships } from "../../src/core/Relationships";

/**
 * Owner bug 2026-12-06: the Living architecture's Overview opened on a phone showed its two repository
 * boxes without the line between them. A phone narrows every note to canConnect false (the app's
 * PHONE_NOTE_LIMITS: no new lines on a phone), and addAssociation refused every line, the stored ones
 * too, so a slate loaded on a phone had no lines at all. canConnect stops a person's NEW line only.
 */
const nodeOn = (slate: any, id: string) => ({
  id,
  slate,
  connector: { isEnabled: vi.fn().mockReturnValue(true), enable: vi.fn(), connectTo: vi.fn(), getConnections: vi.fn().mockReturnValue([]) },
});

describe("a note that may not connect still shows the lines the slate holds", () => {
  const phone = { nodes: { one: vi.fn() }, capabilitiesOf: () => ({ canConnect: false }), broadcast: vi.fn() };
  vi.spyOn(console, "log").mockImplementation(() => {});

  it("a stored line (it arrives with its id: a load, a collaborator's add) is kept and drawn", () => {
    const a = nodeOn(phone, "a");
    const b = nodeOn(phone, "b");
    const rels = new Relationships(a as any);
    rels.addAssociation(b, { id: "a->b", label: "builds on (npm)" } as any);
    expect(rels.count()).toBe(1);
    expect(a.connector.connectTo).toHaveBeenCalledTimes(1);
  });

  it("a new line (no id) between notes that may not connect is still refused", () => {
    const a = nodeOn(phone, "a");
    const b = nodeOn(phone, "b");
    const rels = new Relationships(a as any);
    rels.addAssociation(b);
    rels.addAssociation(b, { targetAnchor: { x: 0.5, y: 0 } } as any);
    expect(rels.count()).toBe(0);
    expect(a.connector.connectTo).not.toHaveBeenCalled();
  });

  it("only one end that may not connect is enough to refuse a new line", () => {
    const one = { ...phone, capabilitiesOf: (n: any) => ({ canConnect: n.id !== "b" }) };
    const a = nodeOn(one, "a");
    const b = nodeOn(one, "b");
    const rels = new Relationships(a as any);
    rels.addAssociation(b);
    expect(rels.count()).toBe(0);
    rels.addAssociation(b, { id: "a->b" } as any);
    expect(rels.count()).toBe(1);
  });
});
