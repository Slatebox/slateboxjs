/**
 * People's words, made safe for each file format. A note's name is anything a person or an agent typed: quotes and
 * line breaks in it once ended a STEP string early and broke the file. Every writer passes every name through one of
 * these; layer names and ids that a file format reads as syntax are the writers' own.
 */

/** Half of a surrogate pair on its own: no text encoding holds it. */
const LONE_SURROGATE = /[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g;
/** Controls, line and paragraph separators, and the code points that are never characters in the first plane. */
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029\ufdd0-\ufdef\ufffe\uffff]+/g;

/** Any value as one clean line, at most `max` characters (whole ones: an emoji is never halved). */
export function plainName(value: unknown, fallback = "Part", max = 80): string {
  const line = String(value ?? "").replace(LONE_SURROGATE, "\ufffd").replace(CONTROL, " ").replace(/\s+/g, " ").trim();
  const points = Array.from(line);
  return (points.length > max ? points.slice(0, max).join("").trim() : line) || fallback;
}

const hex = (value: number, digits: number) => value.toString(16).toUpperCase().padStart(digits, "0");

/**
 * The inside of a STEP string (ISO 10303-21), without its quotes: ' and \ are doubled, and what is not printable ASCII
 * is written as \X2\…\X0\ (four hex digits a letter) or, past the first plane (emoji), \X4\…\X0\ (eight). So is a '
 * that comes before a bracket or a comma: OpenCascade, and all that reads STEP with it, ends the string there, doubled or not.
 */
export function stepText(value: unknown, fallback?: string): string {
  let out = "", open: 0 | 4 | 8 = 0;
  const letters = Array.from(plainName(value, fallback));
  letters.forEach((letter, i) => {
    const code = letter.codePointAt(0)!, ends = letter === "'" && /^ ?[),]/.test(letters.slice(i + 1, i + 3).join(""));
    const need = code >= 0x20 && code <= 0x7e && !ends ? 0 : code > 0xffff ? 8 : 4;
    if (need !== open) out += (open ? "\\X0\\" : "") + (need === 4 ? "\\X2\\" : need === 8 ? "\\X4\\" : "");
    open = need;
    out += need ? hex(code, need) : letter === "'" ? "''" : letter === "\\" ? "\\\\" : letter;
  });
  return out + (open ? "\\X0\\" : "");
}

/**
 * One value line of a DXF file (R2000, ASCII). Letters outside ASCII are \U+XXXX. So are the letters a DXF reader gives
 * a meaning of its own: \ (starts a code), ^ (a control letter) and % (%%c is a diameter sign).
 */
export function dxfText(value: unknown, fallback?: string): string {
  // By UTF-16 unit: \U+ takes four digits, so an emoji is its two halves.
  return plainName(value, fallback).replace(/[^\x20-\x7e]|[\\^%]/g, (unit) => `\\U+${hex(unit.charCodeAt(0), 4)}`);
}

const XML: Readonly<Record<string, string>> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
/** Text or an attribute's value in XML 1.0 (3MF, SVG). */
export const xmlText = (value: unknown, fallback?: string): string => plainName(value, fallback).replace(/[&<>"']/g, (letter) => XML[letter]);

/**
 * An identifier for OBJ and USDZ: a letter or _ first, then letters, digits and _, at most 60, plain ASCII. Accents are
 * dropped (é is e); a name with nothing left is `part`. Pass the same `used` set for a whole file: a second "Plate" is
 * Plate_2, whatever else is called Plate_2.
 */
export function safeId(value: unknown, used?: Set<string>, fallback = "part"): string {
  const ascii = plainName(value, fallback).normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 60).replace(/_+$/, "") || fallback;
  const base = /^[0-9]/.test(ascii) ? `_${ascii}` : ascii;
  if (!used) return base;
  // Without regard to case: files split on it on a Mac or Windows.
  let id = base;
  for (let n = 2; used.has(id.toLowerCase()); n++) id = `${base}_${n}`;
  used.add(id.toLowerCase());
  return id;
}

/** The start of a download's name: letters of any script kept, what a file system refuses made a dash. No extension. */
export function safeFileName(value: unknown, fallback = "slate"): string {
  const name = plainName(value, fallback).replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, "")
    .replace(/[<>:"/\\|?*]+/g, "-").replace(/^[\s.-]+|[\s.-]+$/g, "");
  return !name || /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(name) ? fallback : name;
}
