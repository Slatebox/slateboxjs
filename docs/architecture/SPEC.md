# SlateboxJS engine architecture

The open-source whiteboard engine for teams and agents, licensed under MIT.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 71e9c4a. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on the system from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Drawing and art | Contains the code for drawing and artwork on the canvas. |   |
| [Boards](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for working with boards. |   |
| Scene contents | Contains the code for the bodies and scenes shown in the view. |   |
| [Design tools](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for design features. |   |
| [Shapes and keys](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for shapes and for the keys used in operations. |   |
| [Core operations](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the central code for handling operations. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main public code that other developers use. |   |
| [Main core code](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the central solid code of the engine. |   |
| [View and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code that shows the view and its stage. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for workshops and the darkroom feature. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for writing features. |   |

### Boards

Contains the code for working with boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design tools

Contains the code for design features. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Shapes and keys

Contains the code for shapes and for the keys used in operations. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Core operations

Contains the central code for handling operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 4 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public interface

Contains the main public code that other developers use. 12 components.

- **Slate**: Core canvas and rendering infrastructure for the slate editor.
- **Camera and navigation**: Editor node model with dragging, fonts, images, connectors and line ends.
- **Camera**: Camera, view layout, grid, card look, comments and ink tools for navigating the canvas.
- **Collaboration rooms**: Real-time collaboration room, room tokens and lazy or prefetched room links.
- **Legacy formats**: Legacy SVG import, sheets and slate package handling for older artwork.
- **Main parts**: Main editor assembly, presentation, context menu, media notes and scoped definitions.
- **Export**: Exporting artwork and media input with faces, fonts, modes and shape filters.
- **Shapes and geometry**: Shape and path geometry registry with shared registries, line layers and plug previews.
- **Turning and resizing**: Resize, rotate and turning controls with knobs and alignment guides.
- **Undo redo history**: Undo and redo history with slate deltas, host steps, own steps and pointers.
- **Group selection**: Multi-selection and group rotation handling with secondary press.
- **Agent presence**: Agent presence, suggestions and note positioning for collaborative assistance.

### Main core code

Contains the central solid code of the engine. 9 components.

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

Contains the code that shows the view and its stage. 7 components.

- **Solid stage**: Code in src/solid/view: solid-bodies.ts, solid-scenes.ts and solid-stage.ts and 5 more.
- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more. Folders: `src/solid/view/surfaces`.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Notes**: Code in src/solid/view: fills.ts, notes.ts and pile.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshops and darkroom

Contains the code for workshops and the darkroom feature. 11 components.

- **Learning boards**: Provides the learning boards, hooks, models, and axis and animation helpers that teach workshop content.
- **Board models and types**: Defines board specs, core models, kinds, budgets, and pipelines used by the workshop boards.
- **Hiring plan**: Calculates calendars, hiring and launch plans, numbers, and runways for workshop planning.
- **Workshop boards**: Renders the main gallery, map, and release boards and the package entry point.
- **Darkroom**: Provides the focus darkroom board and its model for focused viewing and editing. Folders: `src/workshops/darkroom`.
- **Native**: Handles board appearance, chrome, layers, drop cues, map paths, and grid geometry.
- **Nest**: Implements nesting, ordering, rules, samples, and learning kinds for organizing workshop items.
- **Edits and catalog**: Manages editing behavior, saved behavior, cataloging, edits, and naming.
- **Rule controls**: Provides lane headers, rule and studio controls, and the shared control definitions.
- **Dragology candidates**: Draws boards and handles drag-and-drop candidate mounting and interaction.
- **Listening room**: Runs the listening room board with its room state and audio handling.

### Writing tools

Contains the code for writing features. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Core operations → Main core code: uses (import)
- Main core code → Shapes and keys: uses (import)
- Developers → Public interface: import it (npm)

Main links between components:

- Along → Types
- Arrange → Mesh
- Arrange → Types
- Artwork → Infographic
- Axis → Board models and types
- Axis → Grid kit
- Axis → Native
- Axis → Shared
- Board models and types → Camera and navigation
- Board models and types → Edits and catalog
- Board models and types → Hiring plan
- Board models and types → Learning boards

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
