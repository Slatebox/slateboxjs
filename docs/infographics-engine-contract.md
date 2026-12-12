# Infographics engine contract (E1 to E5)

Status: contract for two parallel engine builders. Written 2026-12-02 on
`feat/infographics-engine-base` (from `origin/main` f40efe7d). The app side is in the app repo's
`docs/infographics-contract.md` (branch `feat/infographics-base`).

Infographics are ordinary slates. Every title, stat, bar, icon and illustration part is a real
note. The engine gains paint (gradients, elevation, glow, grain), typography, a first-class artwork
note, role tags and export modes. All of it goes **through operations keys**, so chat, exec, MCP,
the API and the canvas share one path. The app's compiler writes `add_nodes` and `update_nodes`
with these keys.

## 0. Ground rules

- **Branches.** Start from `feat/infographics-engine-base`:
  - Builder X (paint, E1 and E2): `feat/ig-engine-paint`.
  - Builder Y (type, artwork and export, E3 to E5): `feat/ig-engine-type-art-export`.
  - Fetch often. Rebase onto the latest `origin/main` before every handoff, never merge. Engine
    main will move to library-clean 6ca353f7, then connector-routing-r2.
  - Push your own branch only. Never push main and never run `ship`.
- **Worktrees** go under `/tmp` on roscoe. Link `node_modules` to the main checkout's. No
  `git stash`.
- **No `dist/` changes on feature branches.** The integrator rebuilds dist when the branch lands.
- **Shared code.** Never edit a file another builder owns (section 6). The seams in this commit
  exist so you don't need to:
  - `NODE_KEYS` spreads `PAINT_KEYS`, `TYPE_KEYS` and `ARTWORK_KEYS`.
  - `nodePackages` calls `paintPackages`, `typePackages` and `artworkPackages`.
  - `Invoker` delegates to `Paint.ts`, `Typography.ts` and `Artwork.ts`.
  - `NodeOptions` already declares every new option.
- **Structured values** use the new generic `ValueSpec` `{ type: "custom", check, schema }`
  (keys/values.ts), so no builder adds a case to `values.ts`. `check(value, label)` returns the
  error sentence or null. `schema` is the JSON Schema published by describeOperations and the
  model tool. Keep every schema free of `oneOf`, `anyOf` and `uniqueItems`, because some providers'
  constrained decoding refuses them. Check the namesOnly path in describe.ts still passes.
- **Dual-engine rule.** This work adds **no** host-callable `slateEngine.call` method. Live
  changes travel only as the Invoker packages below, which Collab.ts:1519 dispatches by name. If a
  builder finds they need a host method:
  - add it to `Slate` (SVG path) **and** the v1 facade (`compat-facade.ts`);
  - check the consumers with lsp_references first;
  - record it in the change log (section 9).
- **Round trip.** Every new option must survive `v1NodeToV2` → `v2NodeToV1` → save → load:
  - `Serialization` and `compat` spread unknown keys, but check it in a test;
  - `read.ts` `NOTE_READ_KEYS` / `readNote` must return the new keys, so agents can read what
    they set.
- **Pure where the server runs.** `src/operations/**` runs under plain Node on the app server,
  with no DOM and no DOMParser. That includes the artwork sanitizer.
- **Security.** Artwork and anything written into `<defs>` is sanitized:
  - no script;
  - no `on*` attributes;
  - no `href`/`xlink:href` other than `#local-id`;
  - no `url(...)` other than `url(#local-id)`;
  - no `foreignObject`, `image`, `style` element or attribute, `@import`, or `javascript:`;
  - no `data:` except the woff2 fonts E5 embeds.
  Refuse with a message; never strip silently.
- **Copy.** Code comments and error sentences use US spelling. Leave existing "colour" text as
  it is. No all-caps placeholder words.
- **Tests.** Add unit tests for every key (accept, refuse, store, read, package) and every
  renderer. Never loosen an existing test. Run before pushing:
  - `npx tsc --noEmit`
  - `npx vitest run`
  - the e2e specs you touched
  - the app's `scripts/engine-imports.test.mjs` with `SLATEBOX_ENGINE_DIR` pointing at your build,
    once the app branch imports your names.

## 1. Shared types (src/operations/infographic.ts, owned by the architect)

Already committed, and exported from `slateboxjs/operations`:

- **Gradients:** `NoteGradient`, `GradientStop`, `GRADIENT_LIMITS` (2 to 8 stops).
- **Elevation and glow:**
  - `ELEVATIONS` e0 to e4.
  - `ELEVATION_LAYERS`: the fixed two-layer shadow table, used by the canvas, the
    portable/design-tools export and the app's PPTX writer, so all of them draw the same shadow.
  - `NoteGlow`.
- **Background:** `BackgroundGrain`, `BackgroundGlow`, `BACKGROUND_GLOWS_MAX` (4).
- **Type:** `FONT_WEIGHTS`, `FONT_STYLES`, `TEXT_TRANSFORMS`, `NUMERIC_STYLES`, `TYPE_LIMITS`.
- **Artwork:** `ArtworkValue`, `StoredArtwork`, `ARTWORK_FITS`, `ARTWORK_ALIGNS`, `ARTWORK_LIMITS`,
  `ARTWORK_ELEMENTS`.
- **Roles:** `NOTE_ROLES`, `NotePart`.
- **Export:** `EXPORT_MODES`, `DESIGN_TOOLS_MAX_BYTES`, `EmbeddedFont`, `UsedFont`, `ExportA11y`,
  `ExportReport`.

To change one of these, add a change-log line in section 9 and tell the other builder and the app
architect.

## 2. E1 and E2: paint (builder X)

### 2.1 Note keys (src/operations/keys/paint.ts, `PAINT_KEYS`)

| key | value | stored as | read back |
|---|---|---|---|
| `fillGradient` | `NoteGradient` or null | `options.fillGradient` (null deletes it) | the object, or null |
| `elevation` | `"e0"`..`"e4"` or null | `options.elevation` | the level, or null |
| `shadowColor` | color or null (default `#0b1220`) | `options.shadowColor` | color or null |
| `glow` | `NoteGlow` or null | `options.glow` | the object, or null |

`fillGradient` check rules:
- `type` is linear or radial.
- Stops: 2 to 8, offsets 0 to 1 and non-decreasing, each color valid by the `color` spec,
  opacity 0 to 1.
- `angle` is a whole number 0 to 359, linear only.
- `center` x and y are each 0 to 1, radial only.
- `radius` is 0.05 to 1.5, radial only.
- Unknown fields are refused.

Behavior rules:
- `backgroundColor` stays a plain color: it is the fallback for text contrast, the server
  re-drawer and flat exports.
- A legacy `"a-b"` string fill keeps drawing as it does today.
- `fillGradient` wins over both.
- The text-contrast pick (`setColors` → `whiteOrBlack`) uses the gradient's mean stop color when
  a gradient is set.

`glow`: radius 1 to 60, opacity 0 to 1. Glow and elevation can both be set: one filter with the
glow layer, then the shadow layers. `effect` (dropShadow, postItNote and the others) stays as it
is.

### 2.2 Live package

When any paint key changes, `paintPackages` returns exactly one package:

```
{ type: "onNodePaintChanged",
  data: { id, fillGradient, elevation, shadowColor, glow } }   // values as stored, null when unset
```

`Invoker.onNodePaintChanged` → `applyPaintPackage(slate, pkg)` in src/core/Paint.ts. It stores the
options on the node and redraws the fill and filter.

### 2.3 Rendering (src/core/Paint.ts, Filters.ts)

- **Gradients** are real `<linearGradient>` or `<radialGradient>` elements in the canvas `<defs>`:
  - id `sb-g-<scope>-<noteId>` (see the 2026-12-11 entry in the change log: every def id carries its slate's scope);
  - `gradientUnits="objectBoundingBox"`;
  - linear angle drawn with `gradientTransform="rotate(a 0.5 0.5)"`.
- **Elevation** uses one shared `<filter id="sb-elev-e1..e4">` per canvas, with two
  `feDropShadow` layers from `ELEVATION_LAYERS`:
  - `flood-color` = shadowColor;
  - `filterUnits="userSpaceOnUse"`, or a region big enough that the wide layer isn't clipped;
  - a non-default `shadowColor` gets its own id, `sb-elev-e2-<hex>`.
- **dropShadow and postItNote** move from CSS filter strings to real `<filter>` elements with the
  same look, so they survive export. Update the CSS rule in `styles/slateboxjs.css`
  (`svg[data-sb-moving] [filter*="drop-shadow"]`) so dragging still drops the filter, matching
  `[filter^="url(#sb-"]`. Keep `blur` and `pencil` as they are.
- **Glow**: `<filter id="sb-glow-<noteId>">` (feGaussianBlur on a flood of the color, merged
  under the source).
- **Filter target.** Filters go on the note's shape (vect), never its text, unless the existing
  effect target says otherwise.
- **No leaks.** Remove defs when a note is deleted or its paint is cleared, and test this.

### 2.4 Slate background (keys/slate.ts background region, builder X)

`background` gains three optional fields. They are refused today as unknown fields; X updates
`checkBackground`.

```
gradient.stops?: GradientStop[]   // with offsets; when set it wins over gradient.colors
grain?: BackgroundGrain           // opacity 0..0.3, frequency 0.2..2, seed 0..9999 whole
glows?: BackgroundGlow[]          // at most 4 radial glows in canvas units
```

- **Stored** in `containerStyle` as `backgroundGradientStops`, `backgroundGrain` and
  `backgroundGlows`.
- **Live:** the existing `onSlateBackgroundColorChanged` package gains `gradientStops`, `grain`
  and `glows`. X owns that block of `packagesForOperation` `update_slate`.
- **Drawn behind the notes:**
  - grain is an feTurbulence fractalNoise rect at the given opacity, with **no mix-blend-mode**;
  - glows are radial gradients fading to transparent.
- **Export:** both appear in the exported SVG through the Export.ts background helper (lines
  about 35-120, X's region of Export.ts).

## 3. E3: typography (builder Y)

### 3.1 Note keys (src/operations/keys/type.ts, `TYPE_KEYS`)

| key | value | stored as | read back |
|---|---|---|---|
| `fontWeight` | 100..900, step 100 | `options.fontWeight` (number) | number (legacy "bold" reads 700, "normal" or none reads 400) |
| `fontStyle` | `"normal"` or `"italic"` | `options.fontStyle` | same |
| `letterSpacing` | em, -0.1..1 | `options.letterSpacing` | number (default 0) |
| `lineHeight` | multiple, 0.8..3 | `options.lineHeight` | number (default 1.3) |
| `textTransform` | none, uppercase, lowercase, capitalize | `options.textTransform` | same (default none) |
| `numeric` | proportional or tabular | `options.numeric` | same (default proportional) |

Rules:
- **Stored text never changes.** `textTransform` only changes how the text is drawn: the SVG
  `text-transform` presentation for the canvas, and characters written out in designTools export.
- **Wrapping** (`wrapText.ts`, `textLineHeight`) measures with weight, spacing, line height and
  transform applied, so text never overflows its box.
- **Fonts.** The weight loads through FontLoader (Google faces) or the self-hosted
  `@font-face` rules the app ships.

### 3.2 Live package

```
{ type: "onNodeTypeChanged",
  data: { id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric } }
```

`Invoker.onNodeTypeChanged` → `applyTypePackage` in src/core/Typography.ts. It stores the options,
redraws the text and refits it. Emit it only when a type key changed. Leave `onNodeTextChanged` as
it is.

## 4. E4: artwork note, roles and parts (builder Y)

### 4.1 Note keys (src/operations/keys/artwork.ts, `ARTWORK_KEYS`)

| key | value | stored as | read back |
|---|---|---|---|
| `artwork` | `ArtworkValue` or null | `options.svgContent` (sanitized) + `options.artwork` (`StoredArtwork`) | `{fit, align, tokens, viewBox, chars}` (never the markup in summaries; `readNote` with a detail flag may return it) |
| `role` | one of `NOTE_ROLES`, or null | `options.sbRole` | role or null |
| `part` | `NotePart` or null | `options.sbPart` | object or null |

### 4.2 Sanitizer

Export `sanitizeArtwork(svg: string): { ok: true; svg: string; viewBox: [n,n,n,n] } | { ok: false; message: string }`
from `slateboxjs/operations`. It is pure, with no DOM: a small tokenizer or parser of its own.

- One root `<svg>`.
- Elements only from `ARTWORK_ELEMENTS`. Attributes from an allowlist: geometry, presentation
  attributes, gradient, clip, mask and filter attributes, `id`, `viewBox`,
  `preserveAspectRatio`, `data-sb-token-fill|stroke|stop`.
- No `style` or `class` attributes, so the markup is design-tools safe as written.
- References: `href` and `xlink:href` only as `#id`; `url(#id)` only.
- Limits: `ARTWORK_LIMITS.maxChars` and `maxElements`; at most `maxTokens` distinct token names,
  each matching `tokenName`.
- The viewBox comes from the root's viewBox, or else from its width and height. Without either
  it is refused.
- The app server also calls it, through the operation, for the illustration kit and the agent's
  SVG spot art.

### 4.3 Rendering (src/core/Artwork.ts; Node.ts finishCreate artwork block)

- **Fit.** `preserveAspectRatio` is `"<align> <fit>"`, with `none` for fit none, replacing the
  hard-coded `"none"` at Node.ts:612. The viewBox comes from `StoredArtwork.viewBox`, with no
  timeout measuring.
- **Ids.** Rewritten per note on render (`sbart-<scope>-<noteId>-<id>`), together with every `#id` and
  `url(#id)` reference, so two copies of a scene never share gradients, on one slate or across slates.
- **Tokens.** Each element with `data-sb-token-fill`, `data-sb-token-stroke` or
  `data-sb-token-stop` gets `fill`, `stroke` or `stop-color` from `tokens`. A missing token keeps
  the markup's own color.
- **Shape changes.** A shape change keeps the artwork. `Invoker.onNodeShapeChanged` already drops
  markup from shape packages; it must not clear `options.svgContent` or `options.artwork`.
- **Resize.** Resize keeps the fit; Shift-resize is unchanged.
- **Roles and parts** render as attributes on the note's group: `data-sb-role="<role>"`, and
  `data-sb-section="<section>"` plus `data-sb-slot="<slot>"`.

### 4.4 Live packages

```
{ type: "onNodeArtworkChanged", data: { id, svgContent, artwork } }      // artwork key
{ type: "onNodeOptionsChanged", data: { id, options: { sbRole } } }      // role key
{ type: "onNodeOptionsChanged", data: { id, options: { sbPart } } }      // part key
```

For the role and part keys, Y adds `sbRole` and `sbPart` validators to `NOTE_DATA_KEYS` in
Invoker.ts. That small block is Y's.

### 4.5 Slate key `infographic` (keys/slate.ts, appended to SLATE_KEYS, builder Y)

- **Value:** an object or null, at most 200,000 characters as JSON. The engine checks only that
  it is a plain object of JSON values, and never reads it. The app validates its schema (app
  contract §2).
- **Stored** as `slate.options.infographic`.
- **Live:** `update_slate` sends
  `{ type: "onSlateInfographicChanged", data: { infographic } }`. The Invoker handler is already in
  this commit. Y adds the line in the `update_slate` case.

## 5. E5: export (builder Y; Export.ts other than X's background helper)

`ExportOptions` gains:

```ts
mode?: ExportMode;                 // "canvas" (default, today's output) | "portable" | "designTools"
embedFonts?: EmbeddedFont[];       // written as @font-face with data:font/woff2 (portable only)
a11y?: ExportA11y;                 // role="img", aria-labelledby, <title>, <desc>, lang
keepRoles?: boolean;               // default true in portable and designTools: keep data-sb-role/section/slot
```

New exports, from `slateboxjs` (DOM-side, beside exportSVG):

```ts
fontsUsed(slate, opts?: ExportOptions): UsedFont[]                    // what the app subsets (after transforms)
exportSVGReport(slate, opts?: ExportOptions): ExportReport            // sync: svg, bytes, warnings
exportSVGFile(slate, opts?: ExportOptions & { inlineImages?: boolean }): Promise<ExportReport>
                                                                      // inlineImages uses inlinePictures()
```

Mode rules:

- **portable:**
  - Fonts embedded from `embedFonts`. A face that is drawn but not supplied is a warning.
  - Real filters (X's defs travel with the clone).
  - a11y applied.
  - Editor cruft removed: every `data-*` except `data-sb-role`, `data-sb-section`,
    `data-sb-slot` and `data-sb-accent`; plus selection, handles and menus as today.
  - No mix-blend-mode anywhere, and no external `url()`.
- **designTools** (Canva and Illustrator safe):
  - No `<style>` and no CSS at all: presentation attributes only.
  - text-transform written as characters; letter-spacing as the `letter-spacing` attribute.
  - Line markers drawn as plain `<path>` arrowheads.
  - Elevation flattened to stacked translucent copies of the shape from `ELEVATION_LAYERS`.
  - Glow flattened to one blurred-looking translucent stroke. Grain dropped, with a warning.
  - Fonts not embedded (a warning lists the families the tool must have).
  - Over `DESIGN_TOOLS_MAX_BYTES` is a warning, never a silent cut.
- **PNG:** `exportPNG` passes `embedFonts` through, so the PNG is drawn from the font-embedded
  SVG.

The app server makes the woff2 subsets with fonttools or hb-subset, from `fontsUsed`. The engine
never fetches fonts for export.

## 6. File ownership

| path | owner |
|---|---|
| src/operations/infographic.ts | architect (change log, section 9) |
| src/operations/keys/paint.ts (new keys, checks, `paintPackages`) | X |
| src/core/Paint.ts (new), src/core/Filters.ts, styles/slateboxjs.css (filter rule) | X |
| src/core/Node.ts: `applyShapeFill`, `setColors` and the fill/filter calls they make | X |
| src/operations/keys/slate.ts: Background type, checkBackground, backgroundToContainerStyle, backgroundOf | X |
| src/core/SlateOperations.ts: the `update_slate` background block | X |
| src/core/Export.ts: the background helper (before `exportSVG`) | X |
| src/core/Slate.ts / containerBackground.ts: background painting | X |
| src/operations/keys/type.ts, src/core/Typography.ts (new), src/core/wrapText.ts | Y |
| src/core/Node.ts: `textWeight`, `textLineHeight`, createText and the text redraw path | Y |
| src/operations/keys/artwork.ts, src/core/Artwork.ts (new), the sanitizer (src/operations/artwork-sanitize.ts, new) | Y |
| src/core/Node.ts: the finishCreate svgContent block (about 580-625), role and part attributes on the group | Y |
| src/core/Invoker.ts: `NOTE_DATA_KEYS`, `onNodeShapeChanged` artwork handling | Y |
| src/operations/keys/slate.ts: the new `infographic` entry at the end of SLATE_KEYS | Y |
| src/core/SlateOperations.ts: the `update_slate` infographic line | Y |
| src/core/Export.ts (everything but the background helper), src/index.ts exports | Y |
| src/operations/read.ts / summarize.ts (read back the new keys) | Y (X sends Y its four read lines, or adds them in one commit after Y's lands) |
| src/operations/index.ts (new exports) | each builder appends its own export lines at the end; rebase resolves the rest |
| keys/node.ts, keys/values.ts, the Invoker seam handlers, NodeOptions fields | frozen by this commit; change only through the change log |
| tests: tests/unit/paint-*.test.ts and tests/e2e/paint-*.spec.ts | X |
| tests: tests/unit/type-*, artwork-*, export-modes-* and their e2e specs | Y |

If you must touch another builder's region, ask them first (SendMessage), or leave a seam call and
let them fill it.

## 7. What the app relies on (do not change without telling the app architect)

- The key names and value shapes in sections 2 to 5, and the package names.
- `sanitizeArtwork` and every name in `src/operations/infographic.ts`, exported from
  `slateboxjs/operations`.
- `fontsUsed`, `exportSVGReport` and `exportSVGFile` exported from `slateboxjs`.
- The `data-sb-role`, `data-sb-section`, `data-sb-slot` and `data-sb-accent` attributes in
  portable and designTools exports. The app's image hero sets `data-sb-accent="raster"` through
  role `hero` plus its own note data. Y writes `data-sb-accent` from `options.sbAccent` when it is
  a plain word.

The app does not import any of these names until the branch has landed on engine main and the
ship consumes it. `scripts/engine-imports.test.mjs` fails otherwise.

## 8. Done means

- Every key goes through `validatePlan` → `applyPlanToJSON` → `packagesForOperation` → Invoker,
  and through save and load, with unit tests.
- `describeOperations` lists the keys with descriptions.
- The model-tool schema has no combinators.
- Canvas e2e checks:
  - a gradient card with e2 elevation and a tracked uppercase 800-weight title render;
  - artwork keeps its aspect ratio on resize and survives a shape change;
  - a token recolor repaints the artwork.
- Export unit tests per mode:
  - portable has `<title>`, `<desc>`, `@font-face` and `<filter>`, and no `data-` cruft;
  - designTools has no `<style>`, no `filter=`, no `mix-blend-mode` and no `marker`.
- `npx tsc --noEmit` and `npx vitest run` are green. Pushed on your branch, rebased on the latest
  origin/main. Report the sha.

## 9. Change log

- 2026-12-02 architect: contract, shared types, seams (keys spread, package hooks, Invoker
  handlers, NodeOptions fields, generic `custom` ValueSpec, `onSlateInfographicChanged`).
- 2026-12-02 builder X (paint, branch `feat/infographics-engine-paint`):
  - **Elevation filters are per note**, `sb-elev-<noteId>` (and `sb-glow-<noteId>` as before),
    not one shared `sb-elev-eN` per level. A path shape is a nested `<svg>` whose viewBox
    stretches its inside, and Chrome runs a filter on it inside that stretch, so a shared
    userSpace filter drew e4 about three times too wide. Each filter is written in
    `primitiveUnits="objectBoundingBox"` for the note's size (rewritten on resize), so a shadow
    measures `ELEVATION_LAYERS` canvas units in any browser. The `shadowColor` sits in the note's
    own filter. Every paint filter still starts `url(#sb-elev-` or `url(#sb-glow-`.
  - Shadow layers are feGaussianBlur + feOffset + feFlood + feComposite merged under one
    SourceGraphic (the picture of two feDropShadows, with the source drawn once and readable by
    tools without feDropShadow).
  - **Linear angle** is drawn as computed x1/y1/x2/y2 (the line reaches the box's corners, as CSS
    does) instead of `gradientTransform="rotate(a 0.5 0.5)"`. Same angle meaning (degrees
    clockwise from left to right; 90 runs top to bottom). Radial `radius` is in bounding-box
    units, so it stretches with a non-square box.
  - **Paint wins over the effect on the shape**: with an elevation (e1 to e4) or a glow, the
    shape wears the paint filter; `options.filters.vect` is kept and comes back when the paint
    goes. Text effects are unchanged.
  - dropShadow and postItNote are `<filter id="sb-drop-shadow">` and `sb-postit-drop-shadow` in
    the canvas defs. The ids keep "drop-shadow", so the existing `[filter*="drop-shadow"]` rules
    and tests still find them; slateboxjs.css adds `[filter^="url(#sb-"]` to the moving rule and
    PanZoom counts sb-elev and sb-glow shapes.
  - Background: `gradient.colors` may be left out when `gradient.stops` is given (the stored
    `backgroundGradientColors` are then the stops' colors, for older readers). The canvas paints
    grain as a stitched feTurbulence tile layered on the container's CSS background
    (screen-fixed, no blend mode); the export draws it as a real `rect[data-background-grain]`
    with `filter="url(#sb-export-grain)"` over the background rect. Glows are
    `g[data-sb-backdrop]` circles with `sb-bg-glow-<i>` radial gradients, first in the canvas.
    The background package sends `gradientStops`, `grain` and `glows` only when set.
  - Touched outside X's regions, one line each: Export.ts `exportSVG` drops the backdrop when
    `noBackground`; Invoker `onSlateBackgroundColorChanged` stores the three new fields;
    Node.ts `remove`, `destroy` and `setSize` call the paint cleanup and resize; read.test.ts
    gains the four paint test values.
- 2026-12-02 builder Y (E3 to E5), additions only; no shared type or key name changed:
  - `textTransform` is drawn as transformed characters on the canvas too (not the CSS property),
    so canvas, measuring and every export show the same letters. Stored text is unchanged.
  - Tabular figures are `font-variant-numeric` on the text's own style (CSS only). designTools
    drops it with a warning.
  - A drawn artwork has no `<defs>`: its definitions sit in a plain group. SVG.js takes the first
    `<defs>` in the page for the canvas's, and an artwork's would swallow the line markers.
  - Role attributes also write `data-sb-index` from `part.index` on the canvas. Exports keep only
    the four listed attributes.
  - Extra exports from `slateboxjs/operations`: `parseArtwork`, `readFontWeight`, `checkArtwork`,
    `checkPart`, `SanitizeResult`, `ArtworkViewBox`. From `slateboxjs`: `exportSVG` and
    `exportPNG` by name, besides `fontsUsed`, `exportSVGReport` and `exportSVGFile`.
  - Serialization keeps `slate.options.infographic` through save and load (a document without
    one drops it), a two-line touch outside the ownership table.
  - Mode exports (portable, designTools) copy every definition the picture points at from the
    page into the file, so markers kept in the outer `<svg>` travel. canvas mode is unchanged.
- 2026-12-11 (branch `fix/engine-svg-ids-1211`): **every def id carries its slate's scope.** Two slates on one
  page (a gallery of infographic cards, looks side by side) both wrote `sb-g-<noteId>`, and a browser resolves
  `url(#id)` to the first element in the page with that id, so later slates drew with the first one's gradient.
  Each `Slate` now writes a random scope on its canvas (`data-sb-ids`, src/core/defsScope.ts), and every def and
  reference uses it: `sb-g-<scope>-<noteId>`, `sb-elev-<scope>-<noteId>`, `sb-glow-<scope>-<noteId>`,
  `sb-bg-glow-<scope>-<i>`, `sb-drop-shadow-<scope>`, `sb-postit-drop-shadow-<scope>`, `sb-pencil-filter-<scope>`
  (notes and pencil lines) and artwork's `sbart-<scope>-<noteId>-<id>`. The prefixes are unchanged, so
  `[filter*="drop-shadow"]` and `[filter^="url(#sb-elev-"]` still match. A canvas without the attribute (a bare
  svg.js canvas) keeps the old names. The v1 facade (`Slatebox.slate`) wraps the same `Slate`, so it is covered.
- 2026-12-12 (branch `fix/engine-ids-2-1212`): **arrowheads and svg.js's own ids carry the scope too.** A
  connector's arrowheads are `source-triangle-<scope>-<random>` and `target-triangle-<scope>-<random>`, and an id
  svg.js makes up itself (a two-color `a-b` fill's gradient, the connect-drag preview's marker) is
  `Svgjs<Type>-<scope>-<n>` inside a slate's canvas (src/core/svgjsIds.ts), so two copies of the engine on one page,
  each counting from the same start, never write the same one. An id set on purpose is never touched. A saved parent
  arrow (`showParentArrow`) now draws when the slate loads; before, it read the default end `"null"` and drew nothing
  until the line was edited.
