// People's names in files. Each format's own reading of the escaped text is written out here, so what is checked is that
// a name comes back as it was and cannot end the string, line or tag it sits in.
import { describe, expect, it } from "vitest";
import { dxfText, plainName, safeFileName, safeId, stepText, xmlText } from "../../src/solid/escape";
import { fixture } from "../fixtures/solid/index.mjs";

const HOSTILE = [
  "O'Brien\\'s \"plate\"", "'''", "\\", "\\\\X2\\0041\\X0\\", "');\nENDSEC;", "it's (5'), '  ,x", "</name><x a=\"1\">&amp;", "]]>", "0\nSECTION\r\n2", "\u0000\u0007bell\u001b[31m", "line\u2028two",
  "لوحة القاعدة", "底板", "Ø 5 mm — café", "🚀 Rocket 👩‍🚀", "a🚀b底c'd", "%%c ^J \\U+0041 100%", "\ud800 half \udc00", "x".repeat(500),
];

const readStep = (text: string) => text.replace(/''|\\\\|\\X2\\((?:[0-9A-F]{4})+)\\X0\\|\\X4\\((?:[0-9A-F]{8})+)\\X0\\/g, (all, two, four) =>
  two ? two.replace(/.{4}/g, (h: string) => String.fromCharCode(parseInt(h, 16))) : four ? four.replace(/.{8}/g, (h: string) => String.fromCodePoint(parseInt(h, 16))) : all[0]);
const readDxf = (text: string) => text.replace(/\\U\+([0-9A-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));

describe("names in files", () => {
  it("are one clean line, cut without halving a letter", () => {
    expect(plainName("  Base \r\n\t plate ")).toBe("Base plate");
    expect([plainName(""), plainName(null), plainName("\u0000\n"), plainName(undefined, "Slate")]).toEqual(["Part", "Part", "Part", "Slate"]);
    expect(plainName("🚀".repeat(100))).toBe("🚀".repeat(80));
    expect(plainName("a\ud800b")).toBe("a\ufffdb");
    const names = fixture("names");
    expect(names.slate.nodes.map((n: any) => plainName(n.options.text))).toEqual(names.model.solids.map((s) => s.name));
  });

  it("come back whole from a STEP string, and cannot end it", () => {
    expect(stepText("O'B \\ é")).toBe("O''B \\\\ \\X2\\00E9\\X0\\");
    expect(stepText("底板")).toBe("\\X2\\5E95677F\\X0\\");
    expect(stepText("🚀")).toBe("\\X4\\0001F680\\X0\\");
    for (const name of HOSTILE) {
      const text = stepText(name);
      expect(text).toMatch(/^[\x20-\x7e]*$/);
      expect(text.replace(/''/g, "")).not.toContain("'");
      // OpenCascade ends a string at any quote before a bracket or a comma.
      expect(text).not.toMatch(/'\s*[),]/);
      expect(readStep(text)).toBe(plainName(name));
    }
  });

  it("come back whole from a DXF value, on one line with no codes of its own", () => {
    expect(dxfText("é")).toBe("\\U+00E9");
    for (const name of HOSTILE) {
      const text = dxfText(name);
      expect(text).toMatch(/^[\x20-\x7e]*$/);
      expect(text.replace(/\\U\+[0-9A-F]{4}/g, "")).not.toMatch(/[\\^%]/);
      expect(readDxf(text)).toBe(plainName(name));
    }
  });

  it("come back whole from XML, as text and as an attribute", () => {
    for (const name of HOSTILE) {
      const read = new DOMParser().parseFromString(`<m n="${xmlText(name)}" o='${xmlText(name)}'><t>${xmlText(name)}</t></m>`, "application/xml");
      expect(read.querySelector("parsererror")).toBeNull();
      expect(read.documentElement.children).toHaveLength(1);
      expect([read.documentElement.getAttribute("n"), read.documentElement.getAttribute("o"), read.querySelector("t")!.textContent]).toEqual(Array(3).fill(plainName(name)));
    }
  });

  it("become identifiers for OBJ and USDZ, never the same twice", () => {
    const used = new Set<string>(), ids = [...HOSTILE, ...HOSTILE, "Plate", "plate", "Plate 2", "Plate", "3 mm", "", "底"].map((name) => safeId(name, used));
    for (const id of ids) expect(id).toMatch(/^[A-Za-z_][A-Za-z0-9_]*$/);
    expect(new Set(ids.map((id) => id.toLowerCase())).size).toBe(ids.length);
    expect([safeId("Café plate"), safeId("3 mm"), safeId("底板"), safeId("a/b\\c")]).toEqual(["Cafe_plate", "_3_mm", "part", "a_b_c"]);
  });

  it("become file names that every system takes", () => {
    expect([safeFileName("Bracket: v2/final?"), safeFileName("../../etc"), safeFileName("CON"), safeFileName(""), safeFileName("底板 🚀"), safeFileName("a\u202egpj.exe")])
      .toEqual(["Bracket- v2-final", "etc", "slate", "slate", "底板 🚀", "agpj.exe"]);
    for (const name of HOSTILE) expect(safeFileName(name)).not.toMatch(/[\u0000-\u001f<>:"/\\|?*]|^\.|^$/);
  });
});
