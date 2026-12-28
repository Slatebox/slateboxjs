# SlateboxJS architecture

It is the open-source whiteboard engine behind Slatebox for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 3c1b1b1. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: These are the people who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Art and drawing | It holds the code for art and drawing. |   |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for boards. |   |
| Bodies and scenes | It holds the code for bodies and scenes. |   |
| [Design tools](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for design. |   |
| [Keys and shapes](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for keys and shapes. |   |
| [Core operations](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the core code for operations. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for the main public interface. |   |
| [Main engine](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the main engine code. |   |
| [View and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for the view and stage. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for workshops and the darkroom. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for writing. |   |

### Board handling

It holds the code for boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design tools

It holds the code for design. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Keys and shapes

It holds the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Core operations

It holds the core code for operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 4 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public interface

It holds the code for the main public interface. 12 components.

- **Slate**: Provides the core slate canvas, public entry points, compatibility facade, animations, filtering, invocation and birds-eye view.
- **Camera and navigation**: Handles node editing with connectors, drag policy, fonts, images, line ends and the editor core.
- **Camera**: Manages camera movement, card appearance, comments, grids, ink tools and layout.
- **Collaboration rooms**: Supports collaborative rooms with room tokens and lazy or prefetched room links.
- **Legacy formats**: Loads and maintains legacy artwork, slate packages, held pictures and legacy sheets and SVG content.
- **Main parts**: Builds main slate parts including artwork drawing, context menus, media notes, presentation and definition scopes.
- **Export**: Exports slates and media input across faces, fonts, modes and shape filtering.
- **Shapes and geometry**: Registers shapes and lines with path geometry, line layers, plug previews and shared registries.
- **Turning and resizing**: Handles resizing and rotating shapes with knobs, align guides and lazy turning logic.
- **Undo redo history**: Records and replays edits as deltas and host or own steps with pointer tracking for undo and redo.
- **Group selection**: Manages multi-selection and group rotation including lazy and linked rotation and secondary presses.
- **Agent presence**: Tracks agent presence and suggestions including presence text and note positioning.

### Main engine

It holds the main engine code. 9 components.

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

It holds the code for the view and stage. 7 components.

- **Solid stage**: Code in src/solid/view: solid-bodies.ts, solid-scenes.ts and solid-stage.ts and 5 more.
- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more. Folders: `src/solid/view/surfaces`.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Notes**: Code in src/solid/view: fills.ts, notes.ts and pile.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshops and darkroom

It holds the code for workshops and the darkroom. 12 components.

- **Learning boards**: Provides the learning-board data model, hooks and animated axes used to render workshop boards.
- **Model**: Defines core board specifications, the workshop model, quiz logic and offline handoff for startup boards.
- **Hiring plan**: Contains calendars, hiring and launch plans, numeric helpers and runway calculations for planning.
- **Fit lanes**: Renders gallery, map, release and darkroom board surfaces, fits content into lanes and provides the workshop entry point. Folders: `src/workshops/darkroom`.
- **Native**: Handles native appearance, board chrome and layers, drop cues and map paths for board presentation.
- **Nest**: Manages nesting, ordering, rules, samples and the kinds used by learning boards.
- **Edits and catalog**: Supports editing behavior and saves, the board catalog and naming.
- **Dragology candidates**: Draws boards and identifies drag candidates before mounting them on the board.
- **Grid and QR**: Provides grid geometry and QR code support for board layouts.
- **Types and budget**: Defines board kinds, budget handling and the content pipeline.
- **Listening room**: Implements the listening-room board and its audio playback.
- **Rule controls**: Provides controls and lane headers for board rules.

### Writing tools

It holds the code for writing. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Core operations → Main engine: uses (import)
- Main engine → Keys and shapes: uses (import)
- Developers → Public interface: import it (npm)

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
- Camera and navigation → Artwork
- Camera and navigation → Camera
- Camera and navigation → Content

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
