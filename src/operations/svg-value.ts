/**
 * What an SVG attribute's or a style's value may call: colors, transforms, filter effects, basic shapes, a page's own
 * custom property, and url(#id), a part of the same drawing. None of them takes an address. Every other call, whatever
 * its name (url() of anything else, image-set(), src(), one no browser has yet), and every escape is refused, so a value
 * never has to be recognized as a bad one. (SVG lets a transform's name stand apart from its bracket.) Pure, and linear in
 * the value's length.
 */
const CALLS =
  /\burl\(\s*["']?(#[^\s"'()\\]+)["']?\s*\)|\b(?:(?:rgb|hsl)a?|(?:ok)?l(?:ab|ch)|hwb|color(?:-mix)?|light-dark|(?:matrix|translate|scale|rotate|skew)[XY]?\s*|blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|opacity|saturate|sepia|circle|ellipse|inset|polygon|var|calc)\(/gi;

/**
 * Whether a value, a style or a sheet has more brackets than any drawing's, or more than eight color-mix() calls or escapes.
 * A browser reads each bracket in the one before and has room for only so many, and a color-mix() in a color-mix() takes
 * it far longer than its length. So it is seen from the text, before a browser has it, and every one counts: one in a
 * quote or a comment may only look closed.
 */
export const deep = (css: string): boolean => 444 in css.split(/[([{]/) || 9 in css.split(/mix\(|\\/i);

/** The value with the calls above taken out (url(#id) leaves its #id): what is left holds no "(" when it calls nothing else and is not deep. */
export const withoutCalls = (value: string): string => (deep(value) ? "(" : value.replace(CALLS, "$1"));

/** Whether a value loads nothing: it calls nothing but the above, and spells nothing with an escape. */
export const loadsNothing = (value: unknown): boolean => !/[\\(]/.test(withoutCalls(`${value}`));
