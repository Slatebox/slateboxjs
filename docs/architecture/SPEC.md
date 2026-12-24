# SlateboxJS architecture

The MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 5e1b5cd. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| [Board features](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for boards. |   |
| [Key and shape handling](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for keys and shapes. |   |
| [Drawing and operation tools](https://app.slatebox.com/canvas/df3ae61ec1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for operations and drawing. |   |
| [Main public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main public code and core code. |   |
| [Core library code](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the solid core code. |   |
| Display stage area | Contains the code for the stage view. |   |
| [View and body display](https://app.slatebox.com/canvas/fa28ffb1f0?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for views and bodies. |   |
| [Workshop and darkroom tools](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for workshops and the darkroom. |   |
| [Writing tools](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code for writing. |   |

### Board features

Contains the code for boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Key and shape handling

Contains the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Drawing and operation tools

Contains the code for operations and drawing. 5 components.

- **Apply JSON**: Code in src: apply-json.ts, contract.ts and layout.ts and 6 more.
- **SVG**: Code in src: geometry.ts, index.ts and artwork-sanitize.ts and 3 more. Folders: `src/draw`.
- **Errors**: Code in src: describe.ts, errors.ts and fallback.ts and 2 more.
- **Infographic**: Code in src: elevation.ts, infographic.ts and infographicBasics.ts.
- **Ink**: Code in src: ink-note.ts, ink.ts and summarize.ts.

### Main public interface

Contains the main public code and core code. 12 components.

- **Canvas core**: Provides canvas entry points and visual effects like animation, birds-eye view, filters and font loading.
- **Camera and navigation**: Holds the main editor logic including dragging, connecting, images, links and media notes.
- **Collaboration rooms**: Handles collaborative rooms, tokens, delta sync, undo and redo for shared editing.
- **Camera and note view**: Manages camera view, card styling, comments, grid, ink tools and note defaults.
- **Artwork and presentation**: Covers drawing artwork, context menus, media input, presentation mode and alignment guides.
- **Shape registry**: Defines shape and line registries, path geometry and shared plugin previews.
- **Slate package**: Packages and loads slate artwork, note extras, paint and type data lazily when needed.
- **Export and presentation**: Exports slates with font and mode options, shape filtering and solid marks.
- **Selection and rotation**: Implements group rotation controls, rotate knobs and their lazy loading and links.
- **Legacy SVG support**: Supports older sheet and picture formats including held pictures and legacy SVG.
- **Agent presence**: Shows agent presence and suggestions and tracks note positions for them.
- **Line tools**: Provides keyboard input, line tools, line ends and slate part handling.

### Core library code

Contains the solid core code. 7 components.

- **Loops**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 11 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Types**: Code in src/solid: kernel.ts, manifoldModule.ts and refusal.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Engine**: Code in src/solid: engine.ts, escape.ts and index.ts.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and triangulate.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.

### View and body display

Contains the code for views and bodies. 8 components.

- **Content**: Code in src/solid/view: atlas.ts, content.ts and look.ts and 4 more.
- **Rings**: Code in src/solid/view: forms.ts, relief.ts and rings.ts and 1 more.
- **Camera**: Code in src/solid/view: camera.ts, index.ts and pick.ts and 1 more.
- **Wear**: Code in src/solid/view: wear.ts, fills.ts and notes.ts.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts.
- **Solid**: Code in src/solid/view: glsl.ts, solid-bodies.ts and solid-stage.ts.
- **Solid scenes**: Code in src/solid/view: back.ts, glsl.ts and solid-scenes.ts. Folders: `src/solid/view/scenes`.
- **View**: Code in src/solid/view: pace.ts, signs.ts and view.ts.

### Workshop and darkroom tools

Contains the code for workshops and the darkroom. 12 components.

- **Learning boards**: Provides learning board models, hooks and boards with axis scaling and layer animation support.
- **Workshop boards**: Defines core board specifications and models for offline handoff, startup workshops and quizzes.
- **Planning boards**: Calculates hiring, launch and runway plans using calendar and numeric helpers.
- **Board rendering**: Hosts gallery, native map and release-plan boards, the package entry point and the focus darkroom. Folders: `src/workshops/darkroom`.
- **Board appearance and maps**: Handles board appearance, chrome, layers, map paths and drop cues, including lazily loaded cues.
- **Rules and nesting**: Defines nested learning kinds, ordering rules and samples for organizing workshop content.
- **Edits and catalog**: Manages editing behavior, saves, catalog entries and naming for workshop boards.
- **Board drawing**: Draws boards, evaluates dragology candidates and mounts board surfaces.
- **Grid and QR**: Provides grid layout, geometry calculations and QR code support for boards.
- **Kinds pipeline**: Defines content kinds with budget and pipeline logic.
- **Listening room**: Implements the listening room board with its audio and room management.
- **Rule controls**: Provides rule controls and lane headers for board interaction.

### Writing tools

Contains the code for writing. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Drawing and operation tools → Core library code: uses (import)
- Core library code → Key and shape handling: uses (import)
- Developers → Main public interface: import it (npm)

Main links between components:

- Apply JSON → Artwork
- Apply JSON → Ink
- Apply JSON → Slate
- Apply JSON → Values
- Artwork and presentation → Camera and navigation
- Axis → Board appearance and maps
- Axis → Grid kit
- Axis → Shared
- Axis → Workshop boards
- Board appearance and maps → Board rendering
- Board appearance and maps → Camera and navigation
- Board appearance and maps → Workshop boards

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
