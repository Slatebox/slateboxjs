# Slatebox canvas engine architecture

MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of c30b983. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains code for boards in the engine. |   |
| [Shape and key support](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains code for keys and shapes. |   |
| [Drawing operations](https://app.slatebox.com/canvas/df3ae61ec1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains code for drawing and operations. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main public code of the engine. |   |
| [Core engine](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the core solid code of the engine. |   |
| Display stage | Contains code for the display stage. |   |
| [Viewing and content](https://app.slatebox.com/canvas/fa28ffb1f0?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains code for viewing and bodies. |   |
| [Workshop tools](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains code for workshops and darkroom. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains code for writing. |   |

### Board handling

Contains code for boards in the engine. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Shape and key support

Contains code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Drawing operations

Contains code for drawing and operations. 5 components.

- **Apply JSON**: Code in src: apply-json.ts, contract.ts and layout.ts and 6 more.
- **SVG**: Code in src: geometry.ts, index.ts and artwork-sanitize.ts and 3 more. Folders: `src/draw`.
- **Errors**: Code in src: describe.ts, errors.ts and fallback.ts and 2 more.
- **Infographic**: Code in src: elevation.ts, infographic.ts and infographicBasics.ts.
- **Ink**: Code in src: ink-note.ts, ink.ts and summarize.ts.

### Public interface

Contains the main public code of the engine. 12 components.

- **Canvas core**: Handles canvas display, animation, filters, font loading and bird's-eye overview rendering.
- **Camera and navigation**: Provides core editor nodes, connectors, image and link handling, media notes and drag behavior.
- **Collaboration rooms**: Manages collaborative rooms, room tokens, slate deltas, undo/redo and room links for real-time sync.
- **Camera and note view**: Controls camera, card appearance, comments, grid layout, ink tools and note defaults.
- **Artwork and presentation**: Handles artwork drawing, context menus, media input, presentation mode, alignment guides and scoped definitions.
- **Shape registry**: Registers shapes, path geometry, line layers, previews and shared registries for drawing.
- **Slate package**: Packages artwork, notes, extras, paint and type definitions into slate packages including lazy-loaded modules.
- **Export and presentation**: Exports slates in different modes with font export, shape filtering and solid marks.
- **Selection and rotation**: Handles grouping, rotation knobs and their lazy-loaded and linked variants.
- **Legacy SVG support**: Provides legacy sheets, held pictures and legacy SVG compatibility with lazy loading.
- **Agent presence**: Shows agent presence and suggestions and positions notes for agent activity.
- **Line tools**: Provides keyboard shortcuts, line ends, line drawing tools and slate parts.

### Core engine

Contains the core solid code of the engine. 7 components.

- **Loops**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 11 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Types**: Code in src/solid: kernel.ts, manifoldModule.ts and refusal.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Engine**: Code in src/solid: engine.ts, escape.ts and index.ts.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and triangulate.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.

### Viewing and content

Contains code for viewing and bodies. 8 components.

- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Look**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more.
- **Rings**: Code in src/solid/view: forms.ts, relief.ts and rings.ts and 1 more.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Wear**: Code in src/solid/view: wear.ts, fills.ts and notes.ts.
- **Solid**: Code in src/solid/view: glsl.ts, solid-bodies.ts and solid-stage.ts.
- **Solid scenes**: Code in src/solid/view: back.ts, glsl.ts and solid-scenes.ts. Folders: `src/solid/view/scenes`.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.

### Workshop tools

Contains code for workshops and darkroom. 12 components.

- **Board rendering**: Provides learning workshop boards, hooks, models, axis scaling and layer animation for teaching and practice.
- **Workshop boards**: Defines board specifications and models for offline handoff, startup workshops and quizzes.
- **Planning boards**: Contains calendar, hiring, launch and runway planning calculations and plan data.
- **Gallery map release**: Renders moon gallery, native map and release plan boards with fit lanes and the workshop entry point.
- **Board appearance and maps**: Controls board appearance, chrome, layering, drop cues and map paths for the workshop surfaces.
- **Rules and nesting**: Handles nesting, ordering, rules, samples and learning kinds used to structure workshop content.
- **Edits and catalog**: Manages editing behavior, saved behavior, catalog entries and naming for workshop items.
- **Board drawing**: Provides board drawing, drag candidates and mounting logic for interactive workshop boards.
- **Grid pipeline types**: Defines grid geometry and QR layout together with budget, kinds and pipeline type definitions.
- **Listening room**: Implements the listening room board and its audio handling for shared listening sessions.
- **Rule controls**: Provides rule controls, lane headers and general controls for adjusting workshop rules.
- **Darkroom focus**: Contains the focus darkroom board and its model for focused darkroom work. Folders: `src/workshops/darkroom`.

### Writing tools

Contains code for writing. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Drawing operations → Core engine: uses (import)
- Core engine → Shape and key support: uses (import)
- Developers → Public interface: import it (npm)

Main links between components:

- Apply JSON → Artwork
- Apply JSON → Ink
- Apply JSON → Slate
- Apply JSON → Values
- Artwork and presentation → Canvas core
- Axis → Board appearance and maps
- Axis → Board rendering
- Axis → Grid kit
- Axis → Shared
- Axis → Workshop boards
- Board appearance and maps → Board rendering
- Board appearance and maps → Camera and navigation

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
