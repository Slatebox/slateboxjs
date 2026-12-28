# SlateboxJS architecture

The MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of e51b6aa. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: Developers build on SlateboxJS from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Drawing tools | Holds the code for art and drawing. |   |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for boards. |   |
| Scene content | Holds the code for bodies and scenes in the view. |   |
| [Design tools](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for design. |   |
| [Shape handling](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for keys and shapes. |   |
| [Core actions](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the core code for operations. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the public code that others can use. |   |
| [Core foundation](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the main solid code. |   |
| [View display](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for the view and stage. |   |
| [Workshop areas](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for workshops and the darkroom. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Holds the code for writing. |   |

### Board handling

Holds the code for boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design tools

Holds the code for design. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Shape handling

Holds the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Core actions

Holds the core code for operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 4 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public interface

Holds the public code that others can use. 12 components.

- **Slate**: Provides the canvas entry points and basic rendering, animation and interaction plumbing for the slate.
- **Camera and navigation**: Defines editing nodes, connectors, fonts, images and line ends used by shapes on the slate.
- **Camera**: Controls camera movement, grids, cards and layout tools for arranging content on the slate.
- **Collaboration rooms**: Connects the slate to shared collaboration rooms and manages room tokens and links.
- **Legacy formats**: Imports and handles legacy SVG artwork and older slate packages.
- **Main parts**: Handles artwork drawing, context menus, media notes and presentation of slate content.
- **Export**: Exports slate content and media in different formats, faces, fonts and modes.
- **Shapes and geometry**: Registers shapes and computes their path geometry and line layers.
- **Turning and resizing**: Implements resizing, rotating, alignment guides and rotation knobs for objects.
- **Undo redo history**: Tracks slate deltas and host and own steps to provide undo and redo history.
- **Group selection**: Supports multi-selection and rotating and manipulating grouped objects together.
- **Agent presence**: Shows agent presence and suggestions and positions notes for collaborative editing.

### Core foundation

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

### View display

Holds the code for the view and stage. 7 components.

- **Solid stage**: Code in src/solid/view: solid-bodies.ts, solid-scenes.ts and solid-stage.ts and 5 more.
- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more. Folders: `src/solid/view/surfaces`.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Notes**: Code in src/solid/view: fills.ts, notes.ts and pile.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshop areas

Holds the code for workshops and the darkroom. 12 components.

- **Learning boards**: Provides learning boards, hooks and models with axis scaling and layer animation for interactive workshops.
- **Board model and quizzes**: Defines the core workshop board model and specifications, including offline handoff and quiz logic.
- **Hiring plan**: Calculates calendars, hiring and launch plans, numbers and runway for workshop planning.
- **Workshop boards**: Renders moon gallery, native map and release plan boards with fit lane layout and the workshop entry point.
- **Darkroom**: Provides the focus darkroom board and its model for focused darkroom work. Folders: `src/workshops/darkroom`.
- **Native**: Handles board appearance, chrome, layering, drop cues and map paths for the native workshop surface.
- **Nest**: Defines nest rules, ordering, kinds and samples used to structure workshop content.
- **Editing and controls**: Manages edits, behavior and saves, catalog names, lane headers, rule controls and studio appearance.
- **Dragology candidates**: Supports board drawing, dragology candidates and mounting for interactive boards.
- **Grid geometry**: Provides grid layout, geometry and QR code support for workshop boards.
- **Kinds and pipeline**: Defines budget, kinds and pipeline used to classify and process workshop content.
- **Listening room**: Implements the listening room board with its audio and room logic.

### Writing tools

Holds the code for writing. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Core actions → Core foundation: uses (import)
- Core foundation → Shape handling: uses (import)
- Developers → Public interface: import it (npm)

Main links between components:

- Along → Types
- Arrange → Mesh
- Arrange → Types
- Artwork → Infographic
- Axis → Board model and quizzes
- Axis → Grid kit
- Axis → Native
- Axis → Shared
- Board model and quizzes → Editing and controls
- Board model and quizzes → Learning boards
- Board model and quizzes → Native
- Build → Layers

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
