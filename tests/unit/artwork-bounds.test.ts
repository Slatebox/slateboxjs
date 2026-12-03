// Artwork that would freeze a viewer is refused, and a note's ghost never draws raw markup (security review 2026-12-02).
import { describe, expect, it } from "vitest";
import { sanitizeArtwork } from "../../src/operations";
import { ARTWORK_LIMITS } from "../../src/operations/infographic";
import { legacySvgDrawable, previewMarkup } from "../../src/core/Artwork";
import { provideSlateParts } from "../../src/core/slateParts";
import { artworkMarkup, applyArtworkData, drawArtwork } from "../../src/core/ArtworkDraw";

const NS = 'xmlns="http://www.w3.org/2000/svg"';
const withFilter = (inner: string) => `<svg ${NS} viewBox="0 0 10 10"><defs><filter id="f">${inner}</filter></defs><rect width="10" height="10" filter="url(#f)"/></svg>`;

describe("filter values a browser draws quickly", () => {
  it("keeps a soft blur and a little noise", () => {
    expect(sanitizeArtwork(withFilter('<feGaussianBlur stdDeviation="8"/>')).ok).toBe(true);
    expect(sanitizeArtwork(withFilter('<feTurbulence baseFrequency="0.8 0.6" numOctaves="3"/>')).ok).toBe(true);
  });
  it("refuses a blur thousands wide, a thousand octaves and huge frequencies", () => {
    for (const bad of ['<feGaussianBlur stdDeviation="5000"/>', '<feGaussianBlur stdDeviation="2 900"/>', '<feTurbulence numOctaves="1000"/>', '<feTurbulence baseFrequency="40"/>', '<feGaussianBlur stdDeviation="NaN"/>']) {
      const out = sanitizeArtwork(withFilter(bad));
      expect(out.ok).toBe(false);
      if (!out.ok) expect(out.message).toMatch(/must be from/);
    }
  });
  it("refuses more filter elements than the limit", () => {
    const many = '<feOffset dx="1"/>'.repeat(ARTWORK_LIMITS.maxFilterElements + 1);
    const out = sanitizeArtwork(withFilter(many));
    expect(out.ok).toBe(false);
    if (!out.ok) expect(out.message).toMatch(/filter elements/);
  });
});

describe("a note's ghost (drag or resize preview)", () => {
  const stored = { v: 1, viewBox: [0, 0, 10, 10], fit: "meet", align: "xMidYMid", tokens: {} };
  it("draws an artwork note's rebuilt markup, never what is stored", () => {
    provideSlateParts({ artworkDraw: { drawArtwork, applyArtworkData, artworkMarkup } } as any);
    const raw = `<svg ${NS} viewBox="0 0 10 10"><image href="x" onerror="alert(1)"/></svg>`;
    expect(previewMarkup({ id: "n1", options: { svgContent: raw, artwork: stored } })).toBeNull();
    const ok = `<svg ${NS} viewBox="0 0 10 10"><rect width="10" height="10" fill="#123456"/></svg>`;
    const drawn = previewMarkup({ id: "n1", options: { svgContent: ok, artwork: stored } });
    expect(drawn).toContain("<rect");
    expect(drawn).toContain('width="100%"');
  });
  it("draws a legacy shape only when nothing in it could run", () => {
    expect(legacySvgDrawable('<svg><path d="M0 0L1 1"/></svg>')).toBe(true);
    for (const bad of ['<svg><script>x()</script></svg>', '<svg><image onerror="x()"/></svg>', '<svg><svg:script/></svg>', '<svg><foreignObject/></svg>', '<svg><a href="javascript:x()"/></svg>', '<svg><set attributeName="href" to="x"/></svg>', '<svg><a href="&#106;avascript:x()"/></svg>'])
      expect(legacySvgDrawable(bad)).toBe(false);
    expect(previewMarkup({ id: "n2", options: { svgContent: "<svg><script>x()</script></svg>" } })).toBeNull();
  });
});
