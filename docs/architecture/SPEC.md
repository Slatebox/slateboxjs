# SlateboxJS architecture

SlateboxJS: the MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 8c26f63. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Art and draw | Code in src/art and src/draw. |   |
| [Boards](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/boards. |   |
| Bodies and scenes | Code in src/solid/view/bodies and src/solid/view/scenes. |   |
| [Design](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/design. |   |
| [Keys and shapes](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/operations/keys and src/shapes. |   |
| [Operations core](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/operations. |   |
| [Public API](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src and src/core. |   |
| [Solid core](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/solid. |   |
| [View and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/solid/view and src/solid/view/stage and more. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/workshops and src/workshops/darkroom. |   |
| [Write](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Code in src/solid/write. |   |

### Boards

Code in src/boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design

Code in src/design. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Keys and shapes

Code in src/operations/keys and src/shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Operations core

Code in src/operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 4 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public API

Code in src and src/core. 8 components.

- **Public API entry**: Provides the package entry points, canvas facade, compatibility facade and shared utilities for consumers of the library.
- **Core editing engine**: Contains the main editor, invocation and context-menu handling, dragging policy, connectors, font loading and definition scoping.
- **Shapes and geometry**: Handles drawing artwork, shape and line registries, path geometry, ink tools, images and line ends used to render slate content.
- **Camera layout presentation**: Manages camera and bird's-eye views, grid and layout, card appearance, animations, filters and presentation display.
- **Camera and navigation**: Implements multi-selection, resizing and rotation handles, alignment guides, turning controls and pointer handling for manipulating objects.
- **Undo redo history**: Provides undo and redo support through slate deltas and host and own edit steps.
- **Collaboration and agents**: Supports real-time collaboration rooms and tokens, agent presence and suggestions, comments and media notes.
- **Import export legacy**: Handles exporting and media input, artwork packages and legacy SVG and sheets compatibility.

### Solid core

Code in src/solid. 9 components.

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

Code in src/solid/view and src/solid/view/stage and more. 7 components.

- **Solid stage**: Code in src/solid/view: solid-bodies.ts, solid-scenes.ts and solid-stage.ts and 6 more.
- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more. Folders: `src/solid/view/surfaces`.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Notes**: Code in src/solid/view: fills.ts, notes.ts and pile.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshops and darkroom

Code in src/workshops and src/workshops/darkroom. 12 components.

- **Learning boards**: Provides the learning workshop boards, their hooks, models, axes and layer animations.
- **Board model and quizzes**: Defines board specifications and models for offline handoff, startup workshops and quizzes.
- **Hiring plan**: Handles calendars, hiring and launch plans, numbers, plans and runway calculations.
- **Boards and darkroom**: Collects the main boards including moon gallery, native map, release plan, fit lanes and the darkroom. Folders: `src/workshops/darkroom`.
- **Native**: Controls board appearance, chrome, layers, drop cues and map paths for the native surface.
- **Nest**: Manages learning kinds, nesting, ordering, rules and samples used to arrange items on boards.
- **Editing and saves**: Implements editing behavior, behavior saves, the catalog and naming for board items.
- **Controls and headers**: Provides lane headers, controls, rule controls and studio look styling.
- **Dragology candidates**: Draws boards, generates dragology candidates and mounts board components.
- **Grid geometry**: Defines grid layout, geometry and QR code generation for board placement.
- **Kinds and pipeline**: Defines item kinds, budgets and pipelines that classify and process workshop content.
- **Listening room**: Runs the listening room board with its audio handling and room logic.

### Write

Code in src/solid/write. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Operations core → Solid core: uses (import)
- Solid core → Keys and shapes: uses (import)
- Developers → Public API: import it (npm)

Main links between components:

- Along → Types
- Arrange → Mesh
- Arrange → Types
- Artwork → Infographic
- Axis → Board model and quizzes
- Axis → Grid kit
- Axis → Native
- Axis → Shared
- Board model and quizzes → Boards and darkroom
- Board model and quizzes → Editing and saves
- Board model and quizzes → Learning boards
- Board model and quizzes → Native

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
