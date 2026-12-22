/**
 * What an SVG attribute's or a style's value may call: colors, transforms, filter effects, basic shapes, a page's own
 * custom property, and url(#id), a part of the same drawing. None of them takes an address. Every other call, whatever
 * its name (url() of anything else, image-set(), src(), one no browser has yet), and every escape is refused, so a value
 * never has to be recognized as a bad one. (SVG lets a transform's name stand apart from its bracket.) Pure, and linear in
 * the value's length.
 */
const CALLS =
  /\burl\(\s*["']?(#[^\s"'()\\]+)["']?\s*\)|\b(?:(?:rgb|hsl)a?|(?:ok)?l(?:ab|ch)|hwb|color(?:-mix)?|light-dark|(?:matrix|translate|scale|rotate|skew)[XY]?\s*|blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|opacity|saturate|sepia|circle|ellipse|inset|polygon|var|calc)\(/gi;

/** The value with the calls above taken out (url(#id) leaves its #id): what is left holds no "(" when it calls nothing else. */
export const withoutCalls = (value: string): string => value.replace(CALLS, "$1");

/** Whether a value loads nothing: it calls nothing but the above, and spells nothing with an escape. */
export const loadsNothing = (value: unknown): boolean => !/[\\(]/.test(withoutCalls(`${value}`));
