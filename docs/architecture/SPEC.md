# SlateboxJS architecture

The MIT-licensed drawing engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 1792332. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on SlateboxJS from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code that handles boards in the system. |   |
| [Keys and shape handling](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code that handles keys and shapes in the system. |   |
| [Operations and drawing](https://app.slatebox.com/canvas/df3ae61ec1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code that handles operations and drawing in the system. |   |
| [Main public interface](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the main public-facing code in the core of the system. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | Contains the code that handles workshops and the darkroom in the system. |   |

### Board handling

Contains the code that handles boards in the system. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Keys and shape handling

Contains the code that handles keys and shapes in the system. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Paint**: Code in src: paint.ts and slate.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Operations and drawing

Contains the code that handles operations and drawing in the system. 5 components.

- **Apply JSON**: Code in src: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Errors**: Code in src: describe.ts, errors.ts and fallback.ts and 4 more.
- **Artwork sanitize**: Code in src: geometry.ts, index.ts and artwork-sanitize.ts and 3 more. Folders: `src/draw`.
- **Ink**: Code in src: ink-note.ts, ink.ts and summarize.ts.
- **Photo**: Code in src: photo.ts and validate.ts.

### Main public interface

Contains the main public-facing code in the core of the system. 12 components.

- **Public API**: Exports the public canvas entry points and compatibility facade used by library consumers.
- **Drawing tools**: Provides ink, line, and path tools for creating freehand and structured drawing.
- **Shapes and artwork**: Defines shape registries, artwork rendering, card appearance, animations, and visual filters.
- **Editor interaction**: Handles core editing, keyboard and menu input, dragging, connections, invocation, and links.
- **Selection and rotation**: Manages selection rotation controls and group rotation handles.
- **Camera and navigation**: Controls camera, pan and zoom, birds-eye view, grid, coordinate readout, and view culling.
- **Collaboration rooms**: Supports real-time collaboration rooms, room tokens, room links, and comments.
- **Agent presence**: Shows agent presence, suggestions, presence text, and note positioning.
- **Media and notes**: Handles images, media input and notes, note defaults, held pictures, and plug previews.
- **Export and presentation**: Exports slate content, fonts, and filtered shapes and presents the result for viewing.
- **Legacy SVG support**: Maintains legacy SVG sheet and package compatibility, SVG definitions, and artwork storage.
- **Core assembly and debug**: Assembles the main slate parts and provides debug logging and word extent measurements.

### Workshops and darkroom

Contains the code that handles workshops and the darkroom in the system. 11 components.

- **Learning and quizzes**: Provides learning boards, hooks, models and quiz logic for workshop exercises.
- **Listening room**: Provides the listening room board with audio playback and room state logic.
- **Gallery and maps**: Shows the moon gallery and native map surface with their map paths.
- **Offline handoff**: Handles offline handoff boards and saving behavior for later use.
- **Planning boards**: Provides hiring, launch and release planning with calendars, numbers, budgets and pipelines.
- **Startup workshop**: Defines the startup workshop board, its specification, model and entry point.
- **Board rendering**: Renders board appearance, chrome, layers, drawing, axes, animation and grids.
- **Drag and drop**: Provides drag candidates, drop cues and lane fitting for board interactions.
- **Rules and nesting**: Defines nesting, ordering, rules, samples and controls used across boards.
- **Edits and catalog**: Handles editing behavior, catalog entries, naming and shared kinds.
- **Focus darkroom**: Contains the focus darkroom board and its separate model. Folders: `src/workshops/darkroom`.

## How the parts talk

- Developers → Main public interface: import it (npm)

Main links between components:

- Apply JSON → Artwork
- Apply JSON → Paint
- Apply JSON → Photo
- Apply JSON → Values
- Artwork → Artwork sanitize
- Axis → Board rendering
- Axis → Grid kit
- Axis → Shared
- Axis → Startup workshop
- Board rendering → Drag and drop
- Board rendering → Edits and catalog
- Board rendering → Learning and quizzes

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
