# SlateboxJS architecture

The MIT-licensed drawing engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of c0658f9. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Artwork and drawing | Handles the artwork and drawing parts of the canvas. |   |
| [Board features](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Handles the board features of the whiteboard. |   |
| [Design features](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Handles the design features of the canvas. |   |
| [Shape and key tools](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Handles the shape and key parts of the canvas. |   |
| [Main change handling](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Handles the main operations that make changes on the board. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Provides the main public interface others use to work with the engine. |   |
| [Core foundation](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Provides the solid core foundation of the engine. |   |
| Stage display | Handles the stage display part of the view. |   |
| [Display and body parts](https://app.slatebox.com/canvas/fa28ffb1f0?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Handles how things are viewed and their body parts. |   |
| [Workshop areas](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Handles the workshop areas including the darkroom. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Handles the writing tools for the board. |   |

### Board features

Handles the board features of the whiteboard. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design features

Handles the design features of the canvas. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Shape and key tools

Handles the shape and key parts of the canvas. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Main change handling

Handles the main operations that make changes on the board. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public interface

Provides the main public interface others use to work with the engine. 7 components.

- **Public API facade**: Exposes the library entry point, canvas creation, utilities and compatibility facade for consumers.
- **Collaboration rooms**: Handles collaborative rooms, presence, agent suggestions, slate deltas and undo for shared editing.
- **Drawing artwork and shapes**: Creates artwork, legacy SVG sheets and shape geometry through registries, line layers and line ends.
- **Editor canvas and camera**: Runs the editor canvas with camera, pan and zoom, grid, layout, keyboard, dragging, connectors and animation.
- **Export media and fonts**: Exports slates and faces, loads fonts and images, and handles media input, notes and packages.
- **Presentation UI and debug**: Provides presentation, context menus, comments and coordinate and debug readouts for the interface.
- **Camera and navigation**: Handles grouping, rotation knobs and transform helpers along with remaining core utilities.

### Core foundation

Provides the solid core foundation of the engine. 7 components.

- **Loops**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 11 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Types**: Code in src/solid: kernel.ts, manifoldModule.ts and refusal.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Engine**: Code in src/solid: engine.ts, escape.ts and index.ts.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and triangulate.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.

### Display and body parts

Handles how things are viewed and their body parts. 8 components.

- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Look**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more.
- **Rings**: Code in src/solid/view: forms.ts, relief.ts and rings.ts and 1 more.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Wear**: Code in src/solid/view: wear.ts, fills.ts and notes.ts.
- **Solid**: Code in src/solid/view: glsl.ts, solid-bodies.ts and solid-stage.ts.
- **Solid scenes**: Code in src/solid/view: back.ts, glsl.ts and solid-scenes.ts. Folders: `src/solid/view/scenes`.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshop areas

Handles the workshop areas including the darkroom. 10 components.

- **Learning workshops**: Provides the learn boards, their hooks and model, axis scaling and animation, quiz logic, and the startup workshop board.
- **Listening room**: Implements the listening-room board with its room model and audio handling.
- **Planning boards**: Covers calendars, hiring and launch plans, release planning, runway and numeric planning helpers, and budgeting.
- **Maps grids galleries**: Provides map surfaces and paths, grid geometry and QR generation, fit lanes, and the moon gallery board.
- **Board interaction dragging**: Handles board drawing, dragology candidates, mounting, drop cues, and board chrome and layering behavior.
- **Rules kinds ordering**: Defines rule controls, lane headers, workshop kinds, nesting, ordering, and sample data used to structure boards.
- **Edits and catalog**: Supports editing behavior and its saves, plus the catalog and naming used by workshop boards.
- **Workshop boards**: Contains the core workshop model, board specifications, pipeline, and the offline handoff board and logic.
- **Appearance and core**: Provides workshop appearance, layer animation, and the main workshops entry point.
- **Darkroom focus**: Provides the focused darkroom board and its model for the darkroom workshop. Folders: `src/workshops/darkroom`.

### Writing tools

Handles the writing tools for the board. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Main change handling → Core foundation: uses (import)
- Core foundation → Shape and key tools: uses (import)
- Developers → Public interface: import it (npm)

Main links between components:

- Along → Types
- Appearance and core → Board interaction dragging
- Appearance and core → Maps grids galleries
- Artwork → Infographic
- Axis → Board interaction dragging
- Axis → Grid kit
- Axis → Learning workshops
- Axis → Rules kinds ordering
- Axis → Shared
- Axis → Workshop boards
- Board interaction dragging → Appearance and core
- Board interaction dragging → Rules kinds ordering

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
