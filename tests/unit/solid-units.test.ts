import { describe, expect, it } from "vitest";
import { MM_PER, SOLID_LIMITS, SUGGESTED_SCALES, formatLength, formatSize, fromMm, hasRealSize, isUnit, mmPerUnitFor, numberText, parseLength, toMm } from "../../src/solid/units";

describe("real units", () => {
  it("turns each unit into millimeters and back", () => {
    expect(MM_PER).toEqual({ mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 });
    expect(toMm(2, "in")).toBe(50.8);
    expect(fromMm(609.6, "ft")).toBe(2);
    expect(isUnit("in")).toBe(true);
    for (const bad of ["yd", "toString", "", null, 3]) expect(isUnit(bad)).toBe(false);
  });

  it("gives the scale that makes a note as long as a person says", () => {
    expect(mmPerUnitFor(1200, 120, "mm")).toBeCloseTo(0.1, 12);
    expect(mmPerUnitFor(100, 1, "ft")).toBeCloseTo(3.048, 12);
    for (const [units, length] of [[0, 10], [-5, 10], [100, 0], [NaN, 10], [100, 1e9], [5000, 0.0001]]) expect(mmPerUnitFor(units, length, "mm")).toBeNull();
    expect([undefined, null, {}, { mmPerUnit: 0 }, { mmPerUnit: NaN }, { mmPerUnit: 1e6 }].map((s) => hasRealSize(s as any))).toEqual(Array(6).fill(false));
    expect(hasRealSize({ mmPerUnit: 0.1 })).toBe(true);
  });

  it("states what each suggested scale allows, from the largest note of 5000 units", () => {
    expect(SUGGESTED_SCALES.map((s) => [s.mmPerUnit, s.mmPerUnit * 5000])).toEqual([[0.1, 500], [0.5, 2500], [10, 50000]]);
    expect(SUGGESTED_SCALES.map((s) => s.limit)).toEqual(["One note up to 500 mm", "One note up to 2.5 m", "One note up to 50 m"]);
    for (const s of SUGGESTED_SCALES) expect(s.mmPerUnit).toBeGreaterThanOrEqual(SOLID_LIMITS.mmPerUnit.min);
  });

  it("writes numbers as files take them", () => {
    expect([0, -0, 1, -1.5, 0.1 + 0.2, 1e-7, -1e-9, 1 / 3, 100, 1e6, 123456.7891234].map((n) => numberText(n)))
      .toEqual(["0", "0", "1", "-1.5", "0.3", "0", "0", "0.333333", "100", "1000000", "123456.789123"]);
    expect(numberText(100, 0)).toBe("100");
    for (const bad of [NaN, Infinity, 1e21]) expect(() => numberText(bad)).toThrow(RangeError);
  });

  it("shows sizes as people read them", () => {
    expect(formatSize({ x: 120, y: 80, z: 3 }, "mm")).toBe("120 x 80 x 3 mm");
    expect(formatSize({ x: 120.004, y: 80.126 }, "mm")).toBe("120 x 80.13 mm");
    expect(formatLength(120, "in")).toBe("4.724 in");
    expect(formatLength(2500, "m")).toBe("2.5 m");
  });

  it("reads a length as people type it", () => {
    const mm = (text: string, unit: "mm" | "in" = "mm") => { const found = parseLength(text, unit); return found && Math.round(found.mm * 1e6) / 1e6; };
    expect(["120", " 3.5 mm ", "3.5mm", ".5 cm", "1.2m", "4 1/2 in", "1/4\"", "5' 3\"", "5 ft 3 1/2 in", "2 feet", "5’"].map((t) => mm(t)))
      .toEqual([120, 3.5, 3.5, 5, 1200, 114.3, 6.35, 1600.2, 1612.9, 609.6, 1524]);
    expect(mm("2", "in")).toBe(50.8);
    expect(parseLength("2 IN", "mm")).toMatchObject({ value: 2, unit: "in" });
    for (const bad of ["", "0", "-3", "3 yd", "1,200", "1/0", "3 mm 4", "abc", "constructor", "3 constructor", "1e5", "9".repeat(50)]) expect(parseLength(bad, "mm"), bad).toBeNull();
  });
});
