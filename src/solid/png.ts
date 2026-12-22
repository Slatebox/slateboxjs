/** A PNG file of 8-bit red, green and blue. */
import { zlibSync } from "fflate";

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
export const crc = (bytes: Uint8Array) => { let sum = -1; for (const byte of bytes) sum = TABLE[(sum ^ byte) & 255] ^ (sum >>> 8); return ~sum >>> 0; };

/** rgb: three bytes a pixel, row by row from the top. */
export function pngOf(rgb: Uint8Array, width: number, height: number): Uint8Array {
  // Each row as its difference from the one above: flat areas become zeros.
  const row = width * 3, lines = new Uint8Array(height * (row + 1));
  for (let y = 0, at = 0; y < height; y++) {
    lines[at++] = 2;
    for (let x = 0, from = y * row; x < row; x++, from++) lines[at++] = rgb[from] - (y ? rgb[from - row] : 0);
  }
  const chunk = (name: string, data: Uint8Array) => {
    const out = new Uint8Array(12 + data.length), view = new DataView(out.buffer);
    view.setUint32(0, data.length);
    for (let i = 0; i < 4; i++) out[4 + i] = name.charCodeAt(i);
    out.set(data, 8);
    view.setUint32(8 + data.length, crc(out.subarray(4, 8 + data.length)));
    return out;
  };
  const head = new Uint8Array(13), view = new DataView(head.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  head.set([8, 2], 8);
  const parts = [Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10), chunk("IHDR", head), chunk("IDAT", zlibSync(lines, { level: 6 })), chunk("IEND", new Uint8Array())];
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) { out.set(part, at); at += part.length; }
  return out;
}
