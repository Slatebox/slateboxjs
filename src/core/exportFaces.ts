/**
 * exportFaces.ts: the page's fonts written into a picture. A PNG is drawn from an SVG held in an <img>, which sees none
 * of the page's fonts, so its words came out in a stand-in. The faces it uses go into the SVG as data addresses first.
 * Its own chunk, fetched by the first PNG export (Export.ts). A face that cannot be read is left out, and its words are
 * drawn in the next font of their list.
 */
const LIMITS = Object.freeze({ faces: 24, bytes: 6 * 1024 * 1024, timeoutMs: 5000 });

const plain = (name: string) => name.replace(/&(?:quot|apos|#39);|['"]/g, "").trim().toLowerCase();

/** The families an SVG's text names, in lower case. */
function familiesIn(svg: string): Set<string> {
  const names = new Set<string>();
  for (const [, list] of svg.matchAll(/\bfont-family="([^"]*)"/g)) for (const name of list.split(",")) names.add(plain(name));
  return names;
}

/** Whether a unicode-range ("U+0-FF, U+131, U+4??") holds one of the letters; none given holds them all. */
function holds(range: string, letters: Set<number>): boolean {
  const parts = Array.from(range.matchAll(/u\+([0-9a-f?]+)(?:-([0-9a-f]+))?/gi), ([, from, to]) => [
    parseInt(from.replace(/\?/g, "0"), 16),
    parseInt(to ?? from.replace(/\?/g, "f"), 16),
  ]);
  return !parts.length || [...letters].some((code) => parts.some(([from, to]) => code >= from && code <= to));
}

/** Every @font-face the page's stylesheets hold (one from another address that does not allow it cannot be read). */
function pageFaces(): Array<{ rule: CSSFontFaceRule; base: string }> {
  const faces: Array<{ rule: CSSFontFaceRule; base: string }> = [];
  const walk = (sheet: any, base: string) => {
    let rules: any[] = [];
    try {
      rules = Array.from(sheet?.cssRules ?? []);
    } catch {
      return;
    }
    for (const rule of rules) {
      if (rule.type === 5) faces.push({ rule, base });
      else if (rule.styleSheet) walk(rule.styleSheet, rule.styleSheet.href || base);
      else if (rule.cssRules) walk(rule, base);
    }
  };
  for (const sheet of Array.from(document.styleSheets)) walk(sheet, sheet.href || document.baseURI);
  return faces;
}

// One copy of each file a page view: the second picture does not fetch it again.
const files = new Map<string, Promise<string | null>>();

async function read(url: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), LIMITS.timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    const blob = await response.blob();
    if (!response.ok || !blob.size || blob.size > LIMITS.bytes) return null;
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).replace(/^data:[^;,]*/, "data:font/opentype"));
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** The SVG with the page's faces its words are drawn in written into it; as it came when that cannot be done. */
export const withPageFaces = (svg: string): Promise<string> => withFaces(svg).catch(() => svg);

async function withFaces(svg: string): Promise<string> {
  if (!svg) return svg;
  const names = familiesIn(svg);
  const letters = new Set(Array.from(svg.replace(/<[^>]*>/g, ""), (letter) => letter.codePointAt(0)!));
  const wanted: Array<{ css: string; url: string }> = [];
  for (const { rule, base } of pageFaces()) {
    const get = (name: string) => rule.style.getPropertyValue(name).trim();
    const family = get("font-family");
    const range = get("unicode-range");
    const address = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/i.exec(get("src"));
    if (!address || !names.has(plain(family)) || !holds(range, letters)) continue;
    let url: string;
    try {
      url = new URL(address[1] ?? address[2] ?? address[3], base).href;
    } catch {
      continue;
    }
    const css = `font-family:${family};font-weight:${get("font-weight") || "400"};font-style:${get("font-style") || "normal"}${range ? `;unicode-range:${range}` : ""}`;
    if (wanted.length < LIMITS.faces) wanted.push({ css, url });
  }
  let room = LIMITS.bytes * 1.4;
  let rules = "";
  for (const { css, url } of await Promise.all(wanted.map(async (face) => {
    if (!files.has(face.url)) files.set(face.url, read(face.url));
    const data = await files.get(face.url)!;
    if (!data) files.delete(face.url);
    return { css: face.css, url: data };
  }))) {
    if (!url || url.length > room) continue;
    room -= url.length;
    rules += `@font-face{${css};src:url("${url}")}`;
  }
  // (CDATA cannot end early: neither a rule read back from the page nor base64 holds "]]>")
  return rules && !rules.includes("]]>") ? svg.replace(/<svg\b[^>]*>/, (open) => `${open}<style><![CDATA[${rules}]]></style>`) : svg;
}
