// E4 artwork sanitizer (docs/infographics-engine-contract.md 4.2): pure, no DOM; refuses with a
// message, never strips silently; canonical and idempotent output.
import { describe, expect, it, vi } from "vitest";
import { sanitizeArtwork, parseArtwork } from "../../src/operations";
import { ARTWORK_LIMITS } from "../../src/operations/infographic";

const SCENE = `<?xml version="1.0"?>
<!-- a hill scene -->
<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>Hills &amp; sun</title>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bfe3ff" data-sb-token-stop="sky-top"/>
      <stop offset="1" stop-color="#ffffff"/>
    </linearGradient>
    <clipPath id="frame"><rect width="200" height="100" rx="12"/></clipPath>
    <filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="200" height="100" fill="url(#sky)"/>
    <circle cx="160" cy="28" r="14" fill="#ffd166" data-sb-token-fill="sun" filter="url(#soft)"/>
    <path d="M0 80 Q50 40 100 80 T200 80 V100 H0Z" fill="#2a9d8f" data-sb-token-fill="hill"/>
    <use xlink:href="#frame"/>
  </g>
</svg>`;

describe("sanitizeArtwork accepts real artwork", () => {
  it("keeps paths, gradients, clip paths, filters and token slots; reads the viewBox", () => {
    // <use> is not on the element list: a scene with it is refused (see below). Without it:
    const result = sanitizeArtwork(SCENE.replace(`<use xlink:href="#frame"/>`, ""));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.viewBox).toEqual([0, 0, 200, 100]);
    expect(result.svg.startsWith(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100">`)).toBe(true);
    expect(result.svg).toContain(`fill="url(#sky)"`);
    expect(result.svg).toContain(`data-sb-token-fill="sun"`);
    expect(result.svg).toContain("<title>Hills &amp; sun</title>");
    expect(result.svg).not.toContain("<!--");
    expect(result.svg).not.toContain("<?xml");
  });

  it("is idempotent", () => {
    const once = sanitizeArtwork(SCENE.replace(`<use xlink:href="#frame"/>`, ""));
    if (!once.ok) throw new Error(once.message);
    const twice = sanitizeArtwork(once.svg);
    expect(twice).toEqual(once);
  });

  it("takes the viewBox from width and height when there is none", () => {
    const result = sanitizeArtwork(`<svg width="48" height="24px"><rect width="48" height="24"/></svg>`);
    expect(result.ok && result.viewBox).toEqual([0, 0, 48, 24]);
  });

  it("takes a bare & as an &, and writes it escaped", () => {
    const result = sanitizeArtwork('<svg viewBox="0 0 1 1"><title>Salt & pepper &amp; R&D</title><rect width="1" height="1"/></svg>');
    expect(result.ok && result.svg).toContain("<title>Salt &amp; pepper &amp; R&amp;D</title>");
    expect(result.ok && sanitizeArtwork(result.svg)).toEqual(result);
  });

  it("takes a color mixed from others, up to eight in one value", () => {
    const fill = (times: number) => sanitizeArtwork(`<svg viewBox="0 0 1 1"><rect fill="${"color-mix(in srgb, ".repeat(times)}red${", blue)".repeat(times)}" width="1" height="1"/></svg>`).ok;
    expect([fill(1), fill(8), fill(9)]).toEqual([true, true, false]);
  });

  it("keeps xlink:href to its own parts and adds the namespace it needs", () => {
    const result = sanitizeArtwork(`<svg viewBox="0 0 10 10"><defs><linearGradient id="a"><stop offset="0"/></linearGradient><linearGradient id="b" xlink:href="#a"/></defs></svg>`);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.svg).toContain(`xmlns:xlink="http://www.w3.org/1999/xlink"`);
  });

  it("runs without a DOM", () => {
    vi.stubGlobal("DOMParser", undefined);
    vi.stubGlobal("document", undefined);
    try {
      expect(sanitizeArtwork(`<svg viewBox="0 0 1 1"><g><path d="M0 0h1"/></g></svg>`).ok).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
    expect(parseArtwork(`<svg viewBox="0 0 1 1"><g><path d="M0 0h1"/></g></svg>`)?.children[0]).toMatchObject({ name: "g" });
  });
});

describe("sanitizeArtwork refuses, with a message", () => {
  const cases: Array<[string, string, RegExp]> = [
    ["script", `<svg viewBox="0 0 1 1"><script>alert(1)</script></svg>`, /<script>/],
    ["event attribute", `<svg viewBox="0 0 1 1"><rect onload="alert(1)" width="1" height="1"/></svg>`, /event attributes/],
    ["style attribute", `<svg viewBox="0 0 1 1"><rect style="fill:red" width="1" height="1"/></svg>`, /style attributes/],
    ["class attribute", `<svg viewBox="0 0 1 1"><rect class="a" width="1" height="1"/></svg>`, /class attributes/],
    ["style element", `<svg viewBox="0 0 1 1"><style>@import url(x)</style></svg>`, /<style>/],
    ["foreignObject", `<svg viewBox="0 0 1 1"><foreignObject><div/></foreignObject></svg>`, /<foreignObject>/],
    ["image", `<svg viewBox="0 0 1 1"><image href="https://x.test/a.png"/></svg>`, /<image>/],
    ["use", `<svg viewBox="0 0 1 1"><use href="#a"/></svg>`, /<use>/],
    ["text", `<svg viewBox="0 0 1 1"><text>Hi</text></svg>`, /<text>/],
    ["animate", `<svg viewBox="0 0 1 1"><animate attributeName="x"/></svg>`, /<animate>/],
    ["outside href", `<svg viewBox="0 0 1 1"><linearGradient href="https://x.test/g.svg#a"/></svg>`, /own parts/],
    ["javascript href", `<svg viewBox="0 0 1 1"><linearGradient xlink:href="javascript:alert(1)"/></svg>`, /own parts/],
    ["outside url()", `<svg viewBox="0 0 1 1"><rect fill="url(https://x.test/a.svg#g)" width="1" height="1"/></svg>`, /url\(\) only/],
    ["data url", `<svg viewBox="0 0 1 1"><rect fill="url(data:image/svg+xml,abc)" width="1" height="1"/></svg>`, /script, data or import/],
    ["entity-hidden javascript", `<svg viewBox="0 0 1 1"><rect fill="&#106;avascript:x" width="1" height="1"/></svg>`, /script, data or import/],
    ["unknown entity", `<svg viewBox="0 0 1 1"><title>&nbsp;</title></svg>`, /entity/],
    ["doctype", `<!DOCTYPE svg [<!ENTITY x "y">]><svg viewBox="0 0 1 1"/>`, /doctype/],
    ["cdata", `<svg viewBox="0 0 1 1"><title><![CDATA[x]]></title></svg>`, /CDATA/],
    ["two roots", `<svg viewBox="0 0 1 1"/><svg viewBox="0 0 1 1"/>`, /one <svg>/],
    ["not svg", `<g><path d="M0 0"/></g>`, /start with <svg>/],
    ["no viewBox", `<svg><path d="M0 0"/></svg>`, /viewBox/],
    ["bad viewBox", `<svg viewBox="0 0 0 10"/>`, /viewBox/],
    ["unclosed", `<svg viewBox="0 0 1 1"><g>`, /never closes/],
    ["unknown attribute", `<svg viewBox="0 0 1 1"><rect inkscape:label="x" width="1" height="1"/></svg>`, /attribute inkscape:label/],
    ["stray words", `<svg viewBox="0 0 1 1"><g>words</g></svg>`, /words/],
    ["bad token name", `<svg viewBox="0 0 1 1"><rect data-sb-token-fill="Sky Top" width="1" height="1"/></svg>`, /token name/],
    ["stop token off a stop", `<svg viewBox="0 0 1 1"><rect data-sb-token-stop="sky" width="1" height="1"/></svg>`, /<stop> only/],
    ["wrong namespace", `<svg xmlns="http://evil.test/ns" viewBox="0 0 1 1"/>`, /xmlns/],
    ["unquoted attribute", `<svg viewBox=0 0 1 1/>`, /quoted/],
  ];
  for (const [name, svg, message] of cases) {
    it(name, () => {
      const result = sanitizeArtwork(svg);
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.message).toMatch(message);
    });
  }

  it("too many token names", () => {
    const rects = Array.from({ length: ARTWORK_LIMITS.maxTokens + 1 }, (_, i) => `<rect data-sb-token-fill="t${i}" width="1" height="1"/>`).join("");
    const result = sanitizeArtwork(`<svg viewBox="0 0 1 1">${rects}</svg>`);
    expect(result.ok).toBe(false);
  });

  it("too many elements", () => {
    const rects = `<rect width="1" height="1"/>`.repeat(ARTWORK_LIMITS.maxElements + 1);
    const result = sanitizeArtwork(`<svg viewBox="0 0 1 1">${rects}</svg>`);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toMatch(/elements/);
  });

  it("empty and non-string input", () => {
    expect(sanitizeArtwork("").ok).toBe(false);
    expect(sanitizeArtwork(undefined as any).ok).toBe(false);
  });
});
