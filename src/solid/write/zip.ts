import { zlibSync } from "fflate";
import { crc } from "../png";

export interface ZipOptions {
  /** Kept as they are, each file's bytes starting at a multiple of 64: what USDZ asks. */
  aligned?: boolean;
  /** ISO time. Absent: a fixed one. */
  savedAt?: string;
}

/** The files as a zip, in this order; the same files give the same bytes on any day, in any time zone. */
export function zip(files: Array<[name: string, bytes: Uint8Array]>, { aligned, savedAt }: ZipOptions = {}): Uint8Array {
  const given = new Date(savedAt ?? NaN), time = given.getTime() >= Date.UTC(1980, 0, 2) && given.getUTCFullYear() < 2100 ? given : new Date(Date.UTC(1980, 0, 2));
  // A zip holds a wall clock and no zone: UTC's.
  const clock = (time.getUTCHours() << 11) | (time.getUTCMinutes() << 5) | (time.getUTCSeconds() >> 1), day = ((time.getUTCFullYear() - 1980) << 9) | ((time.getUTCMonth() + 1) << 5) | time.getUTCDate();
  const parts: Uint8Array[] = [], list: Uint8Array[] = [];
  let at = 0;
  /** A record: numbers of two bytes, and of four where they stand in a list of their own, then bytes. */
  const record = (into: Uint8Array[], mark: number, numbers: Array<number | [number]>, ...more: Uint8Array[]) => {
    const out = [0x50, 0x4b, mark, mark + 1];
    for (const n of numbers) for (let k = 0, value = +n; k < (typeof n === "number" ? 2 : 4); k++, value /= 256) out.push(value & 255);
    for (const bytes of [Uint8Array.from(out), ...more]) { into.push(bytes); if (into === parts) at += bytes.length; }
  };
  for (const [file, bytes] of files) {
    const name = new TextEncoder().encode(file), from = at, pad = aligned ? (64 - ((at + 34 + name.length) % 64)) % 64 : 0, extra = aligned ? Uint8Array.of(0x86, 0x19, pad, 0, ...new Uint8Array(pad)) : new Uint8Array();
    // What zlib packs is a zip's packing between two bytes and a sum.
    const body = aligned ? bytes : zlibSync(bytes, { level: 6 }).subarray(2, -4), head: Array<number | [number]> = [20, 0x800, aligned ? 0 : 8, clock, day, [crc(bytes)], [body.length], [bytes.length], name.length, extra.length];
    record(parts, 3, head, name, extra, body);
    record(list, 1, [20, ...head, 0, 0, 0, [0], [from]], name, extra);
  }
  const start = at, names = list.reduce((sum, bytes) => sum + bytes.length, 0);
  parts.push(...list);
  record(parts, 5, [0, 0, files.length, files.length, [names], [start], 0]);
  const out = new Uint8Array(parts.reduce((sum, bytes) => sum + bytes.length, 0));
  parts.reduce((from, bytes) => (out.set(bytes, from), from + bytes.length), 0);
  return out;
}
