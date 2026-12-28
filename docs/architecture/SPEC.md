# SlateboxJS architecture

MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 4445e94. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Art and drawing | Holds the code for art and drawing. |   |
| [Board parts](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for boards. |   |
| Bodies and scenes | Holds the code for bodies and scenes. |   |
| [Design parts](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for design. |   |
| [Keys and shapes](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for keys and shapes. |   |
| [Operations main parts](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the main code for operations. |   |
| [Main public parts](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code in the main folders. |   |
| [Solid main parts](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the main solid code. |   |
| [View and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for the view and stage. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for workshops and the darkroom. |   |
| [Writing parts](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for writing. |   |

### Board parts

Holds the code for boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design parts

Holds the code for design. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Keys and shapes

Holds the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Operations main parts

Holds the main code for operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Main public parts

Holds the code in the main folders. 12 components.

- **Slate**: Provides the public canvas entry point with compatibility facade, animations, filters and view invocation.
- **Camera and navigation**: Handles the editor core, node connectors, drag policy, font loading, images and line ends.
- **Camera and layout**: Manages camera, card appearance, comments, grids, ink tooling and layout.
- **Collaboration rooms**: Implements collaborative rooms, room tokens, slate deltas, undo and redo synchronization.
- **Main parts**: Implements artwork drawing, context menus, media notes, presentation and shared definitions.
- **Export**: Handles exporting slates, media input, faces, fonts, export modes and shape filtering.
- **Shapes and geometry**: Registers shapes, path geometry, line layers and shared registries for previews.
- **Turning and resizing**: Handles resizing, rotating, alignment guides and knob interactions for objects.
- **Notes and packages**: Provides artwork, slate and type packages plus extra note handling.
- **Group selection**: Manages multi-selection, secondary press and group rotation.
- **Legacy formats**: Supports legacy sheets, held pictures and legacy SVG loading.
- **Agent presence**: Shows collaborator agent presence, suggestions and note positioning.

### Solid main parts

Holds the main solid code. 9 components.

- **Arrange**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 4 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 3 more.
- **Types**: Code in src/solid: kernel.ts, lineMesh.ts and manifoldModule.ts and 3 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Check**: Code in src/solid: check.ts, files.ts and units.ts.
- **Engine**: Code in src/solid: engine.ts, escape.ts and index.ts.
- **Picture**: Code in src/solid: body.ts, picture.ts and png.ts.
- **Profile**: Code in src/solid: pictured.ts, profile.ts and standing.ts.

### View and stage

Holds the code for the view and stage. 7 components.

- **Solid stage**: Code in src/solid/view: solid-bodies.ts, solid-scenes.ts and solid-stage.ts and 5 more.
- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more. Folders: `src/solid/view/surfaces`.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Notes**: Code in src/solid/view: fills.ts, notes.ts and pile.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshops and darkroom

Holds the code for workshops and the darkroom. 12 components.

- **Learn**: Provides the learning workshop boards with their model, hooks, axes, scales and layer animation.
- **Model**: Defines the core workshop model, board specifications and quiz, plus the offline handoff and startup workshop boards.
- **Hiring plan**: Calculates hiring and launch plans with calendar, numbers, plans and runway logic.
- **Fit lanes**: Contains the fit lanes logic and gallery, map, release and darkroom boards behind the workshops index. Folders: `src/workshops/darkroom`.
- **Native**: Handles native board appearance, chrome and layers, drop cues and map paths.
- **Nest**: Manages nesting, ordering, rules, samples and learning kinds for workshop structures.
- **Edits and catalog**: Supports editing behavior and saves, the catalog and naming of workshop items.
- **Dragology candidates**: Provides board drawing and mounting together with dragology candidate handling.
- **Grid**: Defines grid geometry and grid QR code generation.
- **Kinds**: Declares workshop kinds with their budget and pipeline definitions.
- **Listening room**: Implements the listening room board with its room state and audio handling.
- **Rule controls**: Provides rule controls and lane headers for configuring workshop rules.

### Writing parts

Holds the code for writing. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Operations main parts → Solid main parts: uses (import)
- Solid main parts → Keys and shapes: uses (import)
- Developers → Main public parts: import it (npm)

Main links between components:

- Along → Types
- Arrange → Mesh
- Arrange → Types
- Artwork → Infographic
- Axis → Grid kit
- Axis → Model
- Axis → Native
- Axis → Shared
- Build → Layers
- Camera and layout → Camera and navigation
- Camera and navigation → Artwork
- Camera and navigation → Camera and layout

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
