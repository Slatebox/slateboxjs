# SlateboxJS architecture

SlateboxJS is the MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of cfd7517. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers building on it**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Drawing and art tools | Holds the code for the drawing and art parts of the canvas engine. |   |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for boards in the canvas engine. |   |
| [Design features](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for design features in the canvas engine. |   |
| [Shapes and key handling](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for shapes and key operations in the canvas engine. |   |
| [Core operations](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the core code for operations in the canvas engine. |   |
| [Public entry point](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Provides the main public entry point for using the canvas engine. |   |
| [Solid core code](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the solid core code of the canvas engine. |   |
| [View and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for the view and stage of the canvas engine. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for workshops and the darkroom part of the canvas engine. |   |
| [Writing features](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for writing features in the canvas engine. |   |

### Board handling

Holds the code for boards in the canvas engine. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design features

Holds the code for design features in the canvas engine. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Shapes and key handling

Holds the code for shapes and key operations in the canvas engine. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Core operations

Holds the core code for operations in the canvas engine. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public entry point

Provides the main public entry point for using the canvas engine. 11 components.

- **Public API**: Provides the public entry points and core invocation, definitions and visual effects for the slate canvas.
- **Camera and layout**: Controls the camera, bird's-eye view, grid, card look, layout and presentation display.
- **Editing tools**: Handles the editor, ink tool, dragging, connectors, line ends, artwork drawing and context menus.
- **Collaboration rooms**: Manages collaborative rooms, room tokens, slate deltas, room links and undo or redo synchronization.
- **Camera and navigation**: Imports images and fonts and exports slates with faces, modes and shape filtering.
- **Shapes and geometry**: Registers shapes, path geometry, lines, plug previews and shared registries.
- **Turning and resizing**: Handles resizing, rotating, rotation knobs, knob basics and alignment guides.
- **Notes and packages**: Stores artwork, media notes and comments in slate and type packages with extra note features.
- **Group selection**: Manages multi-selection, secondary press and group rotation and its links.
- **Legacy formats**: Keeps backward compatibility for legacy sheets, held pictures and legacy SVG handling.
- **Agent presence**: Shows agent presence, presence text, suggestions and note positioning in the slate.

### Solid core code

Holds the solid core code of the canvas engine. 8 components.

- **Geom**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 9 more.
- **Kernel**: Code in src/solid: engine.ts, escape.ts and index.ts and 2 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 2 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
- **Body**: Code in src/solid: body.ts, pictured.ts and standing.ts.
- **Types**: Code in src/solid: refusal.ts, triangulate.ts and types.ts.

### View and stage

Holds the code for the view and stage of the canvas engine. 10 components.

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

Holds the code for workshops and the darkroom part of the canvas engine. 12 components.

- **Workshop boards**: Runs learning boards with their model, hooks, kinds, quiz, axis scaling and layer animation.
- **Model**: Defines the core workshop model and board specs, catalog, and startup and offline-handoff boards.
- **Hiring plan**: Provides hiring, launch, release, runway, calendar and numbers planning boards and templates.
- **Gallery and maps**: Presents gallery and native-map boards using fit lanes and map paths from the workshops entry point.
- **Board rendering**: Renders and mounts boards with appearance, chrome, layers and drawing.
- **Drag and drop**: Handles drag sources and lazy drop cues for placing items on boards.
- **Grid and QR**: Computes grid geometry and generates QR codes for board layouts.
- **Kinds nesting order**: Defines board kinds, budgets, pipelines, nesting and item ordering.
- **Listening room**: Implements the listening-room board with its room logic and audio handling.
- **Edits and catalog**: Edits board names and behaviors, including saving behavior changes.
- **Rule controls**: Provides rule controls and lane headers, with rules and samples for workflows.
- **Darkroom**: Provides the focus darkroom board and its supporting model in the darkroom folder. Folders: `src/workshops/darkroom`.

### Writing features

Holds the code for writing features in the canvas engine. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Design features → View and stage: uses (import)
- Core operations → View and stage: uses (import)
- Public entry point → View and stage: uses (import)
- View and stage → Board handling: uses (import)
- Developers building on it → Public entry point: import it (npm)

Main links between components:

- Along → Types
- Artwork → Infographic
- Axis → Board rendering
- Axis → Grid kit
- Axis → Model
- Axis → Shared
- Axis → Workshop boards
- Board rendering → Model
- Board rendering → Workshop boards
- Body → Geom
- Build → Layers
- Camera and layout → Camera and navigation

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
