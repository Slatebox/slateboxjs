# SlateboxJS architecture

The MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 8aba174. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Drawing tools | Contains the code for art and drawing in SlateboxJS. |   |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for boards in SlateboxJS. |   |
| [Design features](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for design in SlateboxJS. |   |
| [Shapes support](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for keys and shapes in SlateboxJS. |   |
| [Basic operations](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the core code for operations in SlateboxJS. |   |
| [Main interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main interface code that developers use to build on SlateboxJS. |   |
| [Main foundation](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main foundation code for SlateboxJS. |   |
| [Canvas view](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for the view and stage in SlateboxJS. |   |
| [Workshops area](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for workshops and darkroom in SlateboxJS. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for writing in SlateboxJS. |   |

### Board handling

Contains the code for boards in SlateboxJS. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design features

Contains the code for design in SlateboxJS. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Shapes support

Contains the code for keys and shapes in SlateboxJS. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Basic operations

Contains the core code for operations in SlateboxJS. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Main interface

Contains the main interface code that developers use to build on SlateboxJS. 10 components.

- **Public API entry points**: Provides the public entry points, canvas bootstrap, compatibility facade and shared utilities for the library.
- **Canvas and drawing core**: Implements the slate canvas surface, rendering, animation, presentation and main composition of the drawing scene.
- **Camera and navigation**: Handles editing interaction, camera and layout, tools such as ink and connectors, and supporting resources like fonts and images.
- **Collaboration rooms**: Provides collaborative rooms, room tokens and links, delta sync and undo-redo for multi-user slate sessions.
- **Export and media**: Exports slate content and media in various modes, including face and font handling and media input and notes.
- **Shapes and geometry**: Defines shape and path geometry, registries for shapes and lines, and preview rendering for plugs and lines.
- **Selection resize rotate**: Manages multi-selection, grouping, resizing, rotation knobs, alignment guides and turning interactions.
- **Notes and packages**: Stores artwork and note extras and packages slate content into typed, reusable packages.
- **Agent presence**: Tracks agent presence and suggestions and positions notes for agent-assisted editing.
- **Legacy formats**: Retains legacy sheet and SVG handling and held pictures for backward compatibility.

### Main foundation

Contains the main foundation code for SlateboxJS. 8 components.

- **Geom**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 9 more.
- **Kernel**: Code in src/solid: engine.ts, escape.ts and index.ts and 2 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 2 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
- **Body**: Code in src/solid: body.ts, pictured.ts and standing.ts.
- **Types**: Code in src/solid: refusal.ts, triangulate.ts and types.ts.

### Canvas view

Contains the code for the view and stage in SlateboxJS. 10 components.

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

### Workshops area

Contains the code for workshops and darkroom in SlateboxJS. 12 components.

- **Workshop boards**: Provides the learning boards, their hooks, axis and scale handling, layer animation, and underlying learning model.
- **Model**: Defines the core workshop board model, board specifications, quizzes, and offline handoff and startup workshop boards.
- **Hiring plan**: Contains planning logic and calculations for calendars, hiring and launch plans, numbers, plans, and runway.
- **Gallery and maps**: Provides the main workshop boards including Moon Gallery, native map surface, release plan, and fit lanes entry point.
- **Native**: Handles native appearance, board chrome and layering, drop cues, and map path rendering.
- **Rules and kinds**: Contains nested workshop kinds, ordering, rules, and sample data for nested boards.
- **Edits and catalog**: Manages board behavior, behavior saves, catalog, editing state, and naming.
- **Dragology candidates**: Provides board drawing, dragology candidate selection, and mounting for draggable workshop boards.
- **Grid and kinds**: Defines grids, grid geometry and QR codes together with board kinds, budgets, and pipelines.
- **Listening room**: Implements the listening room board with its room state and audio handling.
- **Rule controls**: Provides controls, lane headers, and rule controls for workshop boards.
- **Darkroom**: Contains the focus darkroom board and its model for focused darkroom work. Folders: `src/workshops/darkroom`.

### Writing tools

Contains the code for writing in SlateboxJS. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Design features → Canvas view: uses (import)
- Basic operations → Canvas view: uses (import)
- Main interface → Canvas view: uses (import)
- Canvas view → Board handling: uses (import)
- Developers → Main interface: import it (npm)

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
- Camera and navigation → Canvas and drawing core
- Camera and navigation → Collaboration rooms

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
