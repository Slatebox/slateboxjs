/** Outlines as Slatebox's own shape menu stores them (app: architecture/roles.mjs, shape-packs.mjs). */
export const DRAWN = {
  cylinder: "M0 14A50 14 0 0 1 100 14V86A50 14 0 0 1 0 86ZM0 14A50 14 0 0 1 100 14A50 14 0 0 1 0 14Z",
  disk: "M0 12A50 12 0 0 1 100 12V48A50 12 0 0 1 0 48ZM0 12A50 12 0 0 1 100 12A50 12 0 0 1 0 12Z",
  node: "M0 20L80 20L80 100L0 100ZM0 20L20 0L100 0L80 20ZM80 20L100 0L100 80L80 100Z",
} as const;
/** Drawings that stand in a later step, or never: they keep their outline. */
export const FLAT = {
  bucket: "M0 10A50 10 0 0 1 100 10L86 90A36 10 0 0 1 14 90ZM0 10A50 10 0 0 1 100 10A50 10 0 0 1 0 10Z",
  pipe: "M10 0H90A10 20 0 0 1 90 40H10A10 20 0 0 1 10 0ZM90 0A10 20 0 0 1 90 40A10 20 0 0 1 90 0Z",
  cloud: "M18 84H82A18 18 0 0 0 88 49A24 24 0 0 0 58 22A26 26 0 0 0 16 42A21 21 0 0 0 18 84Z",
  oval: "M50 0A50 30 0 1 1 50 60A50 30 0 1 1 50 0Z",
  ring: "M0 25A50 25 0 1 1 100 25A50 25 0 1 1 0 25ZM6 25A44 19 0 1 1 94 25A44 19 0 1 1 6 25Z",
  header: "M0 0L100 0L100 100L0 100ZM0 0L100 0L100 25L0 25Z",
  package: "M0 20L100 20L100 100L0 100ZM0 0L45 0L45 20L0 20Z",
} as const;
