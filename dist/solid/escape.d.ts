/**
 * People's words, made safe for each file format. A note's name is anything a person or an agent typed: quotes and
 * line breaks in it once ended a STEP string early and broke the file. Every writer passes every name through one of
 * these; layer names and ids that a file format reads as syntax are the writers' own.
 */
/** Any value as one clean line, at most `max` characters (whole ones: an emoji is never halved). */
export declare function plainName(value: unknown, fallback?: string, max?: number): string;
/**
 * The inside of a STEP string (ISO 10303-21), without its quotes: ' and \ are doubled, and what is not printable ASCII
 * is written as \X2\…\X0\ (four hex digits a letter) or, past the first plane (emoji), \X4\…\X0\ (eight). So is a '
 * that comes before a bracket or a comma: OpenCascade, and all that reads STEP with it, ends the string there, doubled or not.
 */
export declare function stepText(value: unknown, fallback?: string): string;
/**
 * One value line of a DXF file (R2000, ASCII). Letters outside ASCII are \U+XXXX. So are the letters a DXF reader gives
 * a meaning of its own: \ (starts a code), ^ (a control letter) and % (%%c is a diameter sign).
 */
export declare function dxfText(value: unknown, fallback?: string): string;
/** Text or an attribute's value in XML 1.0 (3MF, SVG). */
export declare const xmlText: (value: unknown, fallback?: string) => string;
/**
 * An identifier for OBJ and USDZ: a letter or _ first, then letters, digits and _, at most 60, plain ASCII. Accents are
 * dropped (é is e); a name with nothing left is `part`. Pass the same `used` set for a whole file: a second "Plate" is
 * Plate_2, whatever else is called Plate_2.
 */
export declare function safeId(value: unknown, used?: Set<string>, fallback?: string): string;
/** The start of a download's name: letters of any script kept, what a file system refuses made a dash. No extension. */
export declare function safeFileName(value: unknown, fallback?: string): string;
