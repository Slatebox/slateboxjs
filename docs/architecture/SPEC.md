# SlateboxJS architecture

It is the MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 60404a0. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: They build on SlateboxJS from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Drawing and art | It holds the code for the art and drawing parts of the engine. |   |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for boards in the engine. |   |
| Scene bodies | It holds the code for the bodies and scenes shown in the view. |   |
| [Visual design](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for the design parts of the engine. |   |
| [Shape and key code](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for keys and shapes in the engine. |   |
| [Main operations](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the core code for operations in the engine. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the main public code in the engine that other code can use. |   |
| [Solid main code](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the main solid code of the engine. |   |
| [Display stage code](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for the view and stage parts of the engine. |   |
| [Workshop areas](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for workshops and the darkroom area of the engine. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for writing features in the engine. |   |

### Board handling

It holds the code for boards in the engine. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Visual design

It holds the code for the design parts of the engine. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Shape and key code

It holds the code for keys and shapes in the engine. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Main operations

It holds the core code for operations in the engine. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 4 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public interface

It holds the main public code in the engine that other code can use. 12 components.

- **Public API entry**: Exports the public API and compatibility facade for embedding the slate canvas.
- **Canvas and view**: Handles canvas animation, camera, grid and layout presentation.
- **Camera and navigation**: Provides the core editor, nodes, connectors, drag policy and drawing tools.
- **Collaboration rooms**: Manages real-time collaboration rooms, tokens and lazy room links.
- **Legacy formats**: Imports and preserves legacy SVG artwork and slate packages.
- **Main parts**: Assembles main slate parts, presentation, context menu and media notes.
- **Export**: Exports slates in multiple modes with faces, fonts and media inputs.
- **Shapes and geometry**: Registers shapes and paths and provides line geometry and previews.
- **Turning and resizing**: Handles resizing, rotating, turning knobs and alignment guides.
- **Undo redo history**: Records deltas and steps to undo and redo edits locally and from hosts.
- **Group selection**: Supports multi-selection and rotating groups of items together.
- **Agent presence**: Shows agent presence, suggestions and note positioning for collaborative editing.

### Solid main code

It holds the main solid code of the engine. 9 components.

- **Arrange**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 4 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 3 more.
- **Types**: Code in src/solid: kernel.ts, lineMesh.ts and manifoldModule.ts and 3 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Check**: Code in src/solid: check.ts, files.ts and units.ts.
- **Engine**: Code in src/solid: engine.ts, escape.ts and index.ts.
- **Picture**: Code in src/solid: body.ts, picture.ts and png.ts.
- **Profile**: Code in src/solid: pictured.ts, profile.ts and standing.ts.

### Display stage code

It holds the code for the view and stage parts of the engine. 7 components.

- **Solid stage**: Code in src/solid/view: solid-bodies.ts, solid-scenes.ts and solid-stage.ts and 5 more.
- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more. Folders: `src/solid/view/surfaces`.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Notes**: Code in src/solid/view: fills.ts, notes.ts and pile.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshop areas

It holds the code for workshops and the darkroom area of the engine. 12 components.

- **Fit lanes**: Learning boards, axes, layer animation, hooks and learning models.
- **Model**: Workshop board models, board specs, quiz and offline handoff logic.
- **Hiring plan**: Calendar, hiring and launch plans plus numbers and runway calculations.
- **Gallery and maps**: Moon gallery, native map and release boards with fit-lane layout.
- **Darkroom**: Focus darkroom board and its model. Folders: `src/workshops/darkroom`.
- **Native**: Native map appearance, board chrome and layers, and drop cues.
- **Nest**: Nesting, ordering, rules, kinds and sample data for workshops.
- **Edits and catalog**: Editing behavior, saves, catalog entries and names.
- **Dragology candidates**: Board drawing, drag candidates and board mounting.
- **Grid and kinds**: Grid geometry and QR codes plus budgets, kinds and pipeline.
- **Listening room**: Listening room board, audio and room logic.
- **Rule controls**: Controls, lane headers and rule control widgets.

### Writing tools

It holds the code for writing features in the engine. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Main operations → Solid main code: uses (import)
- Solid main code → Shape and key code: uses (import)
- Developers → Public interface: import it (npm)

Main links between components:

- Along → Types
- Arrange → Mesh
- Arrange → Types
- Artwork → Infographic
- Axis → Fit lanes
- Axis → Grid kit
- Axis → Model
- Axis → Native
- Axis → Shared
- Build → Layers
- Camera and navigation → Artwork
- Camera and navigation → Canvas and view

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
