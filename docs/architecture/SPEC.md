# SlateboxJS architecture

It is the MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 90aa96e. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: These are the people who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Art and drawing tools | It contains the code for art and drawing in src/art and src/draw. |   |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the code for boards in src/boards. |   |
| [Design elements](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the code for design in src/design. |   |
| [Keys and shape handling](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the code for keys and shapes in src/operations/keys and src/shapes. |   |
| [Core operations](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the core code for operations in src/operations. |   |
| [Main public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the code in src and src/core for the main public interface. |   |
| [Solid foundation](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the solid core code in src/solid. |   |
| [Display and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the code for the view and stage in src/solid/view. |   |
| [Workshop areas](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the code for workshops and the darkroom in src/workshops and src/workshops/darkroom. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains the code for writing in src/solid/write. |   |

### Board handling

It contains the code for boards in src/boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design elements

It contains the code for design in src/design. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Keys and shape handling

It contains the code for keys and shapes in src/operations/keys and src/shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Core operations

It contains the core code for operations in src/operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Main public interface

It contains the code in src and src/core for the main public interface. 12 components.

- **Slate**: Provides the public canvas entry points, compatibility facade, animations, filters, and bird's-eye view.
- **Camera and navigation**: Implements the core editor, connectors, dragging, fonts, images, and line ends.
- **Camera and layout**: Handles camera, grid and layout, card appearance, comments, and the ink drawing tool.
- **Collaboration rooms**: Manages collaborative rooms, room tokens, slate deltas, and undo-redo synchronization.
- **Main parts**: Builds main slate parts, artwork drawing, context menus, media notes, and presentations.
- **Export**: Exports slates in multiple modes with faces, fonts, shape filtering, and media input handling.
- **Shapes and geometry**: Registers shapes and lines, shared registries, path geometry, and plug previews.
- **Turning and resizing**: Supports resizing, rotating, turning controls, alignment guides, and rotation knobs.
- **Notes and packages**: Stores artwork and notes as packages with type definitions and lazy-loaded extras.
- **Group selection**: Handles multi-selection, secondary press, and rotating grouped elements.
- **Legacy formats**: Keeps backward-compatible legacy sheets, held pictures, and legacy SVG handling.
- **Agent presence**: Shows agent presence and suggestions and positions notes for agents.

### Solid foundation

It contains the solid core code in src/solid. 8 components.

- **Geom**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 9 more.
- **Kernel**: Code in src/solid: engine.ts, escape.ts and index.ts and 2 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 2 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
- **Body**: Code in src/solid: body.ts, pictured.ts and standing.ts.
- **Types**: Code in src/solid: refusal.ts, triangulate.ts and types.ts.

### Display and stage

It contains the code for the view and stage in src/solid/view. 10 components.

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

### Workshop areas

It contains the code for workshops and the darkroom in src/workshops and src/workshops/darkroom. 12 components.

- **Learn**: Handles learning boards, hooks and models with axis scaling and layer animation for workshop exercises.
- **Model**: Defines board specs and core data models including offline handoff and quiz logic.
- **Hiring plan**: Provides calendar, numbers, plans and runway calculations for hiring and launch planning.
- **Fit lanes**: Renders moon gallery, native map and release plan boards with fit lanes layout and the darkroom view. Folders: `src/workshops/darkroom`.
- **Native**: Provides native appearance, board chrome, board layers, drop cues and map paths.
- **Nest**: Contains nesting, ordering, rules and sample data helpers for workshop boards.
- **Edits and catalog**: Supports editing behavior, saves, catalog entries and naming for boards.
- **Dragology candidates**: Draws boards and mounts dragology candidate interactions.
- **Grid**: Handles grid geometry and QR code generation.
- **Kinds**: Defines budgets, kinds and pipeline classification.
- **Listening room**: Implements the listening room board and its audio playback.
- **Rule controls**: Provides rule controls and lane headers for board controls.

### Writing tools

It contains the code for writing in src/solid/write. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Design elements → Display and stage: uses (import)
- Core operations → Display and stage: uses (import)
- Main public interface → Display and stage: uses (import)
- Display and stage → Board handling: uses (import)
- Developers → Main public interface: import it (npm)

Main links between components:

- Along → Types
- Artwork → Infographic
- Axis → Grid kit
- Axis → Model
- Axis → Native
- Axis → Shared
- Body → Geom
- Build → Layers
- Camera and layout → Camera and navigation
- Camera and navigation → Artwork
- Camera and navigation → Camera and layout
- Camera and navigation → Collaboration rooms

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
