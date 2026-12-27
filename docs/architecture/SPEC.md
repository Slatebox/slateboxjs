# SlateboxJS architecture

SlateboxJS is the MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of f8d19de. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on SlateboxJS from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Art and drawing | Contains the code for art and drawing. |   |
| [Boards](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for boards. |   |
| [Design](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for design. |   |
| [Keys and shapes](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for keys and shapes. |   |
| [Main operations](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main code for operations. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main code that other code can use from the outside. |   |
| [Solid foundation](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the foundational code for the solid part. |   |
| [View and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for the view and stage. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for workshops and darkroom. |   |
| [Writing](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for writing. |   |

### Boards

Contains the code for boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design

Contains the code for design. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Keys and shapes

Contains the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Main operations

Contains the main code for operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public interface

Contains the main code that other code can use from the outside. 12 components.

- **Slate**: Provides the core slate canvas, compatibility facade, animations, filters and invocation handling.
- **Camera and navigation**: Handles node editing, connectors, drag policies, fonts, images and line ends.
- **Camera and layout**: Manages camera view, card layout, grid, ink tool and comments display.
- **Collaboration rooms**: Provides real-time collaboration rooms, room tokens, slate deltas and undo/redo.
- **Main parts**: Builds main artwork drawing, context menus, media notes, presentation and definitions.
- **Export**: Exports slates and media with font, mode and shape-filter handling.
- **Shapes and geometry**: Registers shapes, path geometry, line layers and shared drawing registries.
- **Turning and resizing**: Handles resizing, rotating, turn knobs and alignment guides.
- **Notes and packages**: Provides artwork, slate and type packages and extra note features.
- **Group selection**: Manages multi-selection, group rotation and secondary press interactions.
- **Legacy formats**: Supports legacy sheets, held pictures and legacy SVG handling.
- **Agent presence**: Shows agent presence and suggestions and tracks note positions.

### Solid foundation

Contains the foundational code for the solid part. 8 components.

- **Geom**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 9 more.
- **Kernel**: Code in src/solid: engine.ts, escape.ts and index.ts and 2 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 2 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
- **Body**: Code in src/solid: body.ts, pictured.ts and standing.ts.
- **Types**: Code in src/solid: refusal.ts, triangulate.ts and types.ts.

### View and stage

Contains the code for the view and stage. 10 components.

- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Rings**: Code in src/solid/view: forms.ts, relief.ts and rings.ts and 1 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 1 more.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Solid scenes**: Code in src/solid/view: back.ts, glsl.ts and solid-scenes.ts and 1 more. Folders: `src/solid/view/scenes`.
- **Solid stage**: Code in src/solid/view: solid-stage.ts, cast.ts and frame.ts and 1 more.
- **Wear**: Code in src/solid/view: wear.ts, fills.ts and notes.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **Solid bodies**: Code in src/solid/view: glsl.ts, solid-bodies.ts and pile.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshops and darkroom

Contains the code for workshops and darkroom. 11 components.

- **Workshop boards**: Provides learning boards, hooks, models, axis handling, animation and quiz logic for workshop lessons.
- **Board rendering**: Renders the main workshop boards and their chrome, layers, drawing, appearance and mounting.
- **Listening room**: Implements the listening room board together with its room state and audio handling.
- **Hiring plan**: Covers calendars, hiring and launch plans, release planning, runway numbers and budgets.
- **Maps grid gallery**: Provides the native map surface, map paths, grid geometry and QR code, gallery and lane fitting.
- **Offline handoff**: Handles offline handoff state and its board for workshops continuing without a connection.
- **Edits and catalog**: Manages cataloging, naming, editing and saved behavior for workshop content.
- **Rules and controls**: Defines ordering and nested rules and the controls and lane headers that apply them.
- **Models and kinds**: Holds the core workshop model, content kinds, processing pipeline and samples.
- **Drag and drop**: Supplies drag candidates and lazy and eager drop cues for board interactions.
- **Darkroom**: Contains the focus darkroom board and its model for focused darkroom work. Folders: `src/workshops/darkroom`.

### Writing

Contains the code for writing. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Design → View and stage: uses (import)
- Main operations → View and stage: uses (import)
- Public interface → View and stage: uses (import)
- View and stage → Boards: uses (import)
- Developers → Public interface: import it (npm)

Main links between components:

- Along → Types
- Artwork → Infographic
- Axis → Board rendering
- Axis → Grid kit
- Axis → Models and kinds
- Axis → Shared
- Axis → Workshop boards
- Board rendering → Maps grid gallery
- Board rendering → Models and kinds
- Board rendering → Workshop boards
- Body → Geom
- Build → Layers

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
