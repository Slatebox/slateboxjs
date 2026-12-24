/**
 * A small TrueType font made here, so no font file is kept for the tests: every letter, digit and mark is one box a
 * whole em wide, which no font of a computer is. Words drawn in it are easy to tell from words in a stand-in.
 */
const u16 = (...values: number[]) => values.flatMap((v) => [(v >> 8) & 255, v & 255]);
const u32 = (...values: number[]) => values.flatMap((v) => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255]);
const ascii = (text: string) => Array.from(text, (c) => c.charCodeAt(0));

export function wideFont(family: string): Uint8Array {
  const [first, last] = [0x20, 0x7e];
  const glyphs = last - first + 2; // and .notdef
  const box = [...u16(1, 100, 0, 900, 700), ...u16(3), ...u16(0), 1, 1, 1, 1, ...u16(100, 0, 800, 0), ...u16(0, 700, 0, -700)];
  const names: Array<[number, string]> = [[1, family], [2, "Regular"], [3, family], [4, family], [5, "Version 1.0"], [6, family.replace(/\W/g, "")]];
  let at = 0;
  const records = names.flatMap(([id, text]) => {
    const record = u16(3, 1, 0x409, id, text.length * 2, at);
    at += text.length * 2;
    return record;
  });
  const tables: Record<string, number[]> = {
    "OS/2": [
      ...u16(4, 1000, 400, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 250, 0), ...Array(10).fill(0), ...u32(1, 0, 0, 0), ...ascii("TEST"),
      ...u16(0x40, first, last, 800, -200, 90, 900, 300), ...u32(1, 0), ...u16(500, 700, 0, first, 1),
    ],
    cmap: [...u16(0, 1, 3, 1), ...u32(12), ...u16(4, 32, 0, 4, 4, 1, 0, last, 0xffff, 0, first, 0xffff, 1 - first, 1, 0, 0)],
    glyf: Array(glyphs).fill(box).flat(),
    head: [...u32(0x10000, 0x10000, 0, 0x5f0f3cf5), ...u16(3, 1000), ...u32(0, 0, 0, 0), ...u16(100, 0, 900, 700, 0, 8, 2, 0, 0)],
    hhea: [...u32(0x10000), ...u16(800, -200, 90, 1000, 100, 100, 900, 1, 0, 0, 0, 0, 0, 0, 0, 1)],
    hmtx: [...u16(1000, 100), ...Array(glyphs - 1).fill(u16(100)).flat()],
    loca: Array.from({ length: glyphs + 1 }, (_, i) => u16((i * box.length) / 2)).flat(),
    maxp: [...u32(0x10000), ...u16(glyphs, 4, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)],
    name: [...u16(0, names.length, 6 + names.length * 12), ...records, ...names.flatMap(([, text]) => ascii(text).flatMap((c) => [0, c]))],
    post: [...u32(0x30000, 0), ...u16(-100, 50), ...u32(0, 0, 0, 0, 0)],
  };
  const tags = Object.keys(tables).sort();
  const sum = (bytes: number[]) => {
    let total = 0;
    for (let i = 0; i < bytes.length; i += 4) total = (total + (((bytes[i] << 24) | ((bytes[i + 1] || 0) << 16) | ((bytes[i + 2] || 0) << 8) | (bytes[i + 3] || 0)) >>> 0)) >>> 0;
    return total;
  };
  const out = [...u32(0x10000), ...u16(tags.length, 128, 3, tags.length * 16 - 128)];
  let offset = 12 + tags.length * 16;
  const body: number[] = [];
  for (const tag of tags) {
    const bytes = tables[tag];
    out.push(...ascii(tag), ...u32(sum(bytes), offset, bytes.length));
    const padded = [...bytes, ...Array((4 - (bytes.length % 4)) % 4).fill(0)];
    body.push(...padded);
    offset += padded.length;
  }
  return Uint8Array.from([...out, ...body]);
}
