/**
 * The part a note plays in an infographic section (keys/artwork.ts part): its check, with no
 * imports beyond the shared types, so the canvas's Invoker checks a room's package without the key
 * tables in its first load.
 */
import type { NotePart } from "../infographic";
/** The error sentence for a part value (null takes it off), or null. */
export declare function checkPart(value: unknown, label: string): string | null;
/** True when a stored part is one the engine draws (the Invoker's check for a room's package). */
export declare const isNotePart: (value: unknown) => value is NotePart;
