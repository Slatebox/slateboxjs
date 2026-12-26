# Team whiteboard engine architecture

It is the open-source whiteboard engine behind Slatebox for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of fa01a13. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: These are the people who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Drawing tools | It provides the code for art and drawing features. |   |
| [Board features](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the code that handles boards. |   |
| [Design tools](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the code for design features. |   |
| [Shape and key handling](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the code for keys and shapes. |   |
| [Main actions](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the main code for operations. |   |
| [Main entry point](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the main public code that others use to work with the system. |   |
| [Core foundation](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the core foundation code. |   |
| [Display and stage](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the code for the view and stage. |   |
| [Workshop areas](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the code for workshops and the darkroom. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It provides the code for writing features. |   |

### Board features

It provides the code that handles boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design tools

It provides the code for design features. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Shape and key handling

It provides the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Main actions

It provides the main code for operations. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Main entry point

It provides the main public code that others use to work with the system. 9 components.

- **Public entry and canvas**: Provides the public canvas entry point, compatibility facade and shared utilities for using Slatebox.
- **Canvas and view**: Handles camera, grid, card layout and presentation view for navigating and arranging the canvas.
- **Collaboration rooms**: Powers real-time collaborative rooms, agent presence and suggestions, and sync deltas.
- **Drawing and artwork**: Implements ink drawing, artwork rendering and image and media notes on the canvas.
- **Shapes and geometry**: Defines shape and line geometry, registries for shapes and plugs, and line layers and ends.
- **Camera and navigation**: Provides editor interactions, connectors, drag policy, multi-selection and resize and rotate controls.
- **Export and media**: Exports the slate in different modes and faces and loads fonts needed for rendering.
- **Notes and document parts**: Assembles note packages, main document parts, definitions and context menus.
- **Legacy formats**: Contains legacy sheets, SVG and picture handling kept for older documents.

### Core foundation

It provides the core foundation code. 8 components.

- **Geom**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 9 more.
- **Kernel**: Code in src/solid: engine.ts, escape.ts and index.ts and 2 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 2 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
- **Body**: Code in src/solid: body.ts, pictured.ts and standing.ts.
- **Types**: Code in src/solid: refusal.ts, triangulate.ts and types.ts.

### Display and stage

It provides the code for the view and stage. 10 components.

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

It provides the code for workshops and the darkroom. 12 components.

- **Learn**: Provides learning boards, hooks, models, axes, scales and layer animation for workshop lessons.
- **Model**: Defines workshop boards for offline handoff and startups along with board specs, core models and quizzes.
- **Workshop boards**: Handles calendars, hiring, launch and release plans, numbers, budgets and runway scheduling.
- **Gallery and maps**: Renders the moon gallery and native map surface, fits lanes into boards and exports the workshops entry point.
- **Darkroom**: Contains the focus darkroom board and its model for focused image review. Folders: `src/workshops/darkroom`.
- **Native**: Controls board appearance, chrome and layers, drop cues and map paths.
- **Rules and kinds**: Manages learning kinds, nesting, ordering, rules and sample data.
- **Edits and catalog**: Handles edit behavior and saves, the catalog and naming.
- **Drawing and controls**: Provides board drawing, drag candidates and mounting, plus general and rule controls with lane headers.
- **Grid**: Defines grid layout and geometry and generates grid QR codes.
- **Kinds**: Defines item kinds, budgets and pipeline stages.
- **Listening room**: Runs the listening room board with its audio and room logic.

### Writing tools

It provides the code for writing features. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Design tools → Display and stage: uses (import)
- Main actions → Display and stage: uses (import)
- Main entry point → Display and stage: uses (import)
- Display and stage → Board features: uses (import)
- Developers → Main entry point: import it (npm)

Main links between components:

- Along → Types
- Artwork → Infographic
- Axis → Grid kit
- Axis → Model
- Axis → Native
- Axis → Shared
- Axis → Workshop boards
- Body → Geom
- Build → Layers
- Camera and navigation → Artwork
- Camera and navigation → Canvas and view
- Camera and navigation → Collaboration rooms

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
