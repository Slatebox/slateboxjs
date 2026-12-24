# Whiteboard drawing engine architecture

It is the drawing engine behind Slatebox, an open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 893ddd9. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for boards. |   |
| [Keys and shapes handling](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for keys and shapes. |   |
| [Operations and drawing](https://app.slatebox.com/canvas/df3ae61ec1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for operations and drawing. |   |
| [Public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code in src and src/core. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for workshops and darkroom. |   |

### Board handling

It holds the code for boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Keys and shapes handling

It holds the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Paint**: Code in src: paint.ts and slate.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Operations and drawing

It holds the code for operations and drawing. 5 components.

- **Apply JSON**: Code in src: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Errors**: Code in src: describe.ts, errors.ts and fallback.ts and 4 more.
- **Artwork sanitize**: Code in src: geometry.ts, index.ts and artwork-sanitize.ts and 3 more. Folders: `src/draw`.
- **Ink**: Code in src: ink-note.ts, ink.ts and summarize.ts.
- **Photo**: Code in src: photo.ts and validate.ts.

### Public interface

It holds the code in src and src/core. 12 components.

- **Canvas core**: Provides the public canvas facade, animations, filters, birds-eye overview and command invocation.
- **Camera and navigation**: Handles the editor with its connectors, drag policy, images, links and media notes.
- **Camera and note view**: Controls camera and grid view, card appearance, note defaults, comments and ink drawing.
- **Legacy SVG support**: Loads legacy sheets, SVG artwork and packaged held pictures for older content.
- **Collaboration rooms**: Manages collaboration rooms, room tokens and lazy or prefetched room links.
- **Shape registry**: Registers shapes and lines with their geometry, previews and shared registries.
- **Tools and presentation**: Provides keyboard and context-menu input, line tools and presentation mode.
- **View and debug helpers**: Loads fonts and supports pan-zoom, coordinate readouts, debug logging and text extents.
- **Export and presentation**: Exports content in supported modes and fonts while filtering and culling the view.
- **Definitions and media input**: Manages SVG definitions and IDs, artwork drawing, media input and eager part loading.
- **Selection and rotation**: Implements group rotation with rotate knobs and lazy rotation links.
- **Agent presence**: Shows agent presence and suggestions and positions agent-related notes.

### Workshops and darkroom

It holds the code for workshops and darkroom. 11 components.

- **Board rendering**: Provides learning boards with axes, scales, hooks and animated layers for workshops.
- **Workshop boards**: Defines startup and offline-handoff workshop boards, specs, models and quizzes.
- **Planning boards**: Plans hiring and launches with calendars, numbers, plans and runway calculations.
- **Gallery maps and release**: Shows the moon gallery, native map and release plan through the main workshop entry.
- **Focus darkroom**: Provides the focus darkroom board and its model for focused workshop work. Folders: `src/workshops/darkroom`.
- **Board appearance and maps**: Sets board appearance, chrome, layers, drop cues and map paths for native boards.
- **Rules and nesting**: Handles nesting, ordering, samples, learning kinds and workshop rules.
- **Edits and catalog**: Manages editing, behavior saves, cataloging and naming inside workshops.
- **Drawing drag and grid**: Supports board drawing, drag candidates, mounting and grid geometry and QR layout.
- **Kinds and rule controls**: Classifies budgets and pipelines and provides controls and headers for rule lanes.
- **Listening room**: Provides the listening room board with audio and room logic for group listening.

## How the parts talk

- Developers → Public interface: import it (npm)

Main links between components:

- Apply JSON → Artwork
- Apply JSON → Paint
- Apply JSON → Photo
- Apply JSON → Values
- Artwork → Artwork sanitize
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
