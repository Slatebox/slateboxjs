import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Invoker } from "../../src/core/Invoker";

describe("a note changed to a font that is not here yet", () => {
  let arrive: (() => void)[] = [];

  beforeEach(() => {
    arrive = [];
    (document as any).fonts = {
      check: () => true,
      forEach: () => {},
      load: () => new Promise<any[]>((resolve) => arrive.push(() => resolve([{}]))),
    };
    (globalThis as any).SLATEBOX_FONTS = (family: string) => `/fonts/lib/${family}.css`;
    vi.spyOn(document.head, "appendChild").mockImplementation((link: any) => {
      setTimeout(() => link.onload(), 0);
      return link;
    });
  });
  afterEach(() => {
    delete (document as any).fonts;
    delete (globalThis as any).SLATEBOX_FONTS;
    vi.restoreAllMocks();
  });

  const change = (data: Record<string, unknown>) => {
    const node: any = { options: { fontFamily: "Manrope", text: "Hello" }, setText: vi.fn(), applyTextStyle: vi.fn() };
    new Invoker({ nodes: { one: () => node } } as any).onNodeTextChanged({ type: "onNodeTextChanged", data: { id: "a", ...data } } as any);
    return node;
  };

  it("keeps its words as they are until the font comes, and then changes once", async () => {
    const node = change({ fontFamily: "Gloock" });
    expect(node.options.fontFamily).toBe("Gloock");
    expect(node.applyTextStyle).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(arrive.length).toBe(1));
    expect(node.applyTextStyle).not.toHaveBeenCalled();
    arrive[0]();
    await vi.waitFor(() => expect(node.applyTextStyle).toHaveBeenCalledTimes(1));
    expect(change({ fontFamily: "Gloock" }).applyTextStyle).toHaveBeenCalledTimes(1);
  });

  it("shows words or a size changed with it at once (the note draws itself again when the font comes)", () => {
    expect(change({ fontFamily: "Rye", fontSize: 40 }).applyTextStyle).toHaveBeenCalledTimes(1);
    expect(change({ fontFamily: "Rye", text: "Hi" }).applyTextStyle).toHaveBeenCalledTimes(1);
  });

  it("a change that names no font waits for none", async () => {
    vi.useFakeTimers();
    try {
      const node = change({ fontColor: "#123456" });
      expect(node.applyTextStyle).toHaveBeenCalledTimes(1);
      await vi.advanceTimersByTimeAsync(4000);
      expect(node.applyTextStyle).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not wait longer than three seconds", async () => {
    vi.useFakeTimers();
    try {
      const node = change({ fontFamily: "Limelight" });
      await vi.advanceTimersByTimeAsync(3000);
      expect(node.applyTextStyle).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("asks again for a font that was lost with the connection, when it is picked again", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    let online = false;
    let asked = 0;
    vi.spyOn(document.head, "appendChild").mockImplementation((link: any) => {
      asked += 1;
      setTimeout(() => (online ? link.onload() : link.onerror(new Error("offline"))), 0);
      return link;
    });
    const lost = change({ fontFamily: "Bungee" });
    await vi.waitFor(() => expect(lost.applyTextStyle).toHaveBeenCalledTimes(1));
    expect(asked).toBe(1);
    online = true;
    const back = change({ fontFamily: "Bungee" });
    await vi.waitFor(() => expect(arrive.length).toBe(1));
    expect(asked).toBe(2);
    expect(back.applyTextStyle).not.toHaveBeenCalled();
    arrive[0]();
    await vi.waitFor(() => expect(back.applyTextStyle).toHaveBeenCalledTimes(1));
  });
});
