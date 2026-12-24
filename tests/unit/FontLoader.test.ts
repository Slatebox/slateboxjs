import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { drawnFamily, fontWait, loadFont, loadAllFonts, isFontLoaded } from "../../src/core/FontLoader";

describe("FontLoader", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  describe("loadFont", () => {
    it("should resolve immediately for system fonts", async () => {
      await expect(loadFont("Arial")).resolves.toBeUndefined();
      await expect(loadFont("sans-serif")).resolves.toBeUndefined();
      await expect(loadFont("Courier New")).resolves.toBeUndefined();
    });

    it("should create a link element for Google Fonts", async () => {
      const originalAppend = document.head.appendChild.bind(document.head);
      const spy = vi.spyOn(document.head, "appendChild").mockImplementation((child: any) => {
        // Simulate successful load
        setTimeout(() => child.onload?.(), 0);
        return originalAppend(child);
      });

      await loadFont("Roboto");
      expect(spy).toHaveBeenCalled();

      spy.mockRestore();
    });

    it("should resolve even on font load error", async () => {
      vi.spyOn(document.head, "appendChild").mockImplementation((child: any) => {
        setTimeout(() => child.onerror?.(), 0);
        return child;
      });

      await expect(loadFont("NonexistentFont12345")).resolves.toBeUndefined();
    });
  });

  describe("loadAllFonts", () => {
    it("should load unique fonts from all nodes", async () => {
      const mockSlate = {
        nodes: {
          allNodes: [
            { options: { fontFamily: "Arial" } },
            { options: { fontFamily: "Roboto" } },
            { options: { fontFamily: "Roboto" } }, // Duplicate
            { options: {} }, // No font
          ],
        },
      };

      // System fonts (Arial) resolve immediately, so this should complete
      await expect(loadAllFonts(mockSlate)).resolves.toBeUndefined();
    });

    it("should handle missing nodes", async () => {
      const mockSlate = { nodes: {} };
      await expect(loadAllFonts(mockSlate)).resolves.toBeUndefined();
    });
  });

  describe("isFontLoaded", () => {
    it("should return false for never-loaded fonts", () => {
      expect(isFontLoaded("NeverLoadedFont")).toBe(false);
    });
  });
});

describe("a font is here only when it really is", () => {
  let faces: any[] = [];
  let links: any[] = [];
  let load: any;
  let sheet: (link: any) => void;

  beforeEach(() => {
    faces = [];
    links = [];
    load = vi.fn(async () => [{}]);
    sheet = (link) => link.onload();
    // What every browser answers for a family nobody declares (tests/e2e/fonts-really-here.spec.ts): yes.
    (document as any).fonts = { check: vi.fn(() => true), forEach: (fn: any) => faces.forEach(fn), load: (...args: any[]) => load(...args) };
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(document.head, "appendChild").mockImplementation((link: any) => {
      links.push(link);
      setTimeout(() => sheet(link), 0);
      return link;
    });
  });
  afterEach(() => {
    delete (document as any).fonts;
    delete (globalThis as any).SLATEBOX_FONTS;
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("asks for a family nobody declared though the browser says it is there; loaded once its file is", async () => {
    let arrive: (faces: any[]) => void = () => {};
    load = vi.fn(() => new Promise((resolve) => { arrive = resolve; }));
    const first = loadFont("Poppins");
    expect(loadFont("'poppins', sans-serif")).toBe(first);
    await vi.waitFor(() => expect(load).toHaveBeenCalledWith('12px "Poppins"'));
    expect(links.map((link) => link.href)).toEqual(["https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"]);
    // Readable by the page's exports, which carry the font.
    expect(links[0].crossOrigin).toBe("anonymous");
    // Holds up no other font's stylesheet while it loads (Safari's engine).
    expect(links[0].media).toBe("print");
    expect(isFontLoaded("Poppins")).toBe(false);
    arrive([{}]);
    await first;
    expect(isFontLoaded("Poppins")).toBe(true);
    expect(fontWait("Poppins")).toBeNull();
    expect(drawnFamily("Poppins")).toBe("'Poppins', Arial, sans-serif");
    await loadFont("Poppins");
    expect(links.length).toBe(1);
  });

  it("a face the page declares is loaded from there; one whose file does not come is not here", async () => {
    faces = [{ family: "'Own Face'" }, { family: "No File" }];
    await loadFont("Own Face");
    expect(isFontLoaded("own face")).toBe(true);
    load = vi.fn(async () => { throw new Error("404"); });
    await loadFont("No File");
    expect(isFontLoaded("No File")).toBe(false);
    expect(links).toEqual([]);
  });

  it("a font this device has is used as it is", async () => {
    const real = HTMLCanvasElement.prototype.getContext;
    (HTMLCanvasElement.prototype as any).getContext = () => ({ font: "", measureText(this: any) { return { width: this.font.includes("On This Device") ? 80 : this.font.length } } });
    try {
      await loadFont("On This Device");
    } finally {
      HTMLCanvasElement.prototype.getContext = real;
    }
    expect(isFontLoaded("On This Device")).toBe(true);
    expect(links).toEqual([]);
  });

  it("one that cannot be had is drawn in the font named in its place, and is asked for again only when it is loaded by name", async () => {
    sheet = (link) => link.onerror();
    expect(await fontWait("Gone Slab")).toEqual(["Georgia, serif", undefined]);
    expect(drawnFamily("Gone Slab")).toBe("Georgia, serif");
    expect(isFontLoaded("Gone Slab")).toBe(false);
    // (known by now: nobody was asked)
    expect(await fontWait("Gone Slab")).toEqual(["Georgia, serif", true]);
    expect(links.length).toBe(1);
    sheet = (link) => link.onload();
    await loadFont("Gone Slab");
    expect(links.length).toBe(2);
    expect(drawnFamily("Gone Slab")).toBe("'Gone Slab', Georgia, serif");
  });

  it("a request nobody answers is given up after fifteen seconds", async () => {
    sheet = () => {};
    await import("../../src/core/fontFiles");
    vi.useFakeTimers();
    const wait = fontWait("Firewalled Mono");
    await vi.advanceTimersByTimeAsync(14000);
    expect(drawnFamily("Firewalled Mono")).toBe("'Firewalled Mono', Courier New, monospace");
    await vi.advanceTimersByTimeAsync(1100);
    expect(await wait).toEqual(["Courier New, monospace", undefined]);
  });

  it("a host that serves its fonts is asked, and nobody else", async () => {
    (globalThis as any).SLATEBOX_FONTS = async (family: string) => (family === "Served Here" ? "/fonts/served-here.css" : null);
    await loadFont("Served Here");
    await loadFont("Not Served");
    expect(links.map((link) => new URL(link.href).pathname)).toEqual(["/fonts/served-here.css"]);
    expect([isFontLoaded("Served Here"), isFontLoaded("Not Served")]).toEqual([true, false]);
  });

  it("words are drawn in a list that names what follows their font; a computer's own font and a list are kept", () => {
    expect(drawnFamily("Arial, sans-serif")).toBe("Arial, sans-serif");
    expect(drawnFamily("Georgia")).toBe("Georgia");
    expect(drawnFamily("Seen Nowhere, cursive")).toBe("Seen Nowhere, cursive");
    expect(drawnFamily("Baloo 2")).toBe("'Baloo 2', Arial, sans-serif");
    expect(drawnFamily("Source Serif 4")).toBe("'Source Serif 4', Georgia, serif");
    expect(drawnFamily("")).toBe("");
  });

  it("a list that brings its own fallbacks is drawn in those when its first font cannot be had", async () => {
    sheet = (link) => link.onerror();
    expect(await fontWait("Gone Sans, 'Courier New', monospace")).toEqual(["'Courier New', monospace", undefined]);
    expect(drawnFamily("Gone Sans, 'Courier New', monospace")).toBe("'Courier New', monospace");
    expect(drawnFamily("'Gone Sans'")).toBe("Arial, sans-serif");
  });

  it("the names for a system's own font need no loading", () => {
    for (const list of ["-apple-system, BlinkMacSystemFont, sans-serif", "BlinkMacSystemFont", "ui-monospace, Menlo, monospace", "ui-sans-serif", "system-ui"]) {
      expect(isFontLoaded(list)).toBe(true);
      expect(fontWait(list)).toBeNull();
      expect(drawnFamily(list)).toBe(list);
    }
    expect(links).toEqual([]);
  });

  it("a stylesheet that has loaded before the page has its faces is waited for", async () => {
    load = vi.fn(async () => faces.filter((face) => face.family === "Late Faces"));
    setTimeout(() => { faces = [{ family: "Late Faces" }]; }, 60);
    await loadFont("Late Faces");
    expect(isFontLoaded("Late Faces")).toBe(true);
    // Asked once more after the page had them: a face is not here until its own file is.
    expect(load.mock.results.length).toBeGreaterThan(1);
    expect(links.length).toBe(1);
  });

  it("one that could not be had is asked for again when told to, with a stylesheet of its own", async () => {
    sheet = (link) => { link.remove = vi.fn(); link.onload(); };
    load = vi.fn(async () => { throw new Error("no file"); });
    await loadFont("Lost Once");
    expect(links[0].remove).toHaveBeenCalled();
    expect(await fontWait("Lost Once")).toEqual(["Arial, sans-serif", true]);
    expect(links.length).toBe(1);
    load = vi.fn(async () => [{}]);
    expect(await fontWait("Lost Once", true)).toEqual(["'Lost Once', Arial, sans-serif", undefined]);
    expect(links.length).toBe(2);
    expect(fontWait("Lost Once", true)).toBeNull();
  });
});
