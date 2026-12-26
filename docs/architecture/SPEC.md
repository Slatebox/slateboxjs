# SlateboxJS architecture

It is the MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 44b3873. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: These are people who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Art drawing code | It holds the code for art and drawing. |   |
| [Board code](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for boards. |   |
| [Design code](https://app.slatebox.com/canvas/039a73235d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for design. |   |
| [Key shape code](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for keys and shapes. |   |
| [Operations code](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the main operations code. |   |
| [Public code](https://app.slatebox.com/canvas/c795534836?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the main public code. |   |
| [Solid code](https://app.slatebox.com/canvas/5388d495ef?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code in the solid folder. |   |
| [View and stage code](https://app.slatebox.com/canvas/dd33e68ea1?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for the view and stage. |   |
| [Workshops and darkroom code](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for workshops and darkroom. |   |
| [Writing code](https://app.slatebox.com/canvas/53fd91f58d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the code for writing. |   |

### Board code

It holds the code for boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Design code

It holds the code for design. 5 components.

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.

### Key shape code

It holds the code for keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Operations code

It holds the main operations code. 5 components.

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.

### Public code

It holds the main public code. 12 components.

- **Canvas and rendering**: Provides the main canvas entry points, compatibility facade, animations, filters, and rendering helpers.
- **Camera and navigation**: Handles core editor behavior including connections, dragging, fonts, images, and line ends.
- **View and layout**: Manages camera movement, card appearance, comments, grid, ink tools, and layout.
- **Collaboration rooms**: Supports collaborative rooms, room tokens, slate deltas, and undo and redo across collaborators.
- **Media and presentation**: Provides artwork drawing, context menus, media notes, presentation mode, and shared definitions.
- **Export and media**: Exports slates in different modes and faces and imports media, fonts, and shapes.
- **Shapes and paths**: Defines shape and line registries, path geometry, and plugin previews for drawing shapes.
- **Resize and rotate**: Handles resizing, rotating, alignment guides, and rotation knobs for selected objects.
- **Notes and packages**: Manages artwork notes, slate and type packages, and extra note features.
- **Group and selection**: Supports multi-selection and rotating, transforming, and linking grouped objects.
- **Legacy formats**: Imports and renders older held pictures, sheets, and SVG formats for backwards compatibility.
- **Agent presence**: Shows collaborator agents, their presence text, suggestions, and positions on the slate.

### Solid code

It holds the code in the solid folder. 8 components.

- **Geom**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 9 more.
- **Kernel**: Code in src/solid: engine.ts, escape.ts and index.ts and 2 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 2 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
- **Body**: Code in src/solid: body.ts, pictured.ts and standing.ts.
- **Types**: Code in src/solid: refusal.ts, triangulate.ts and types.ts.

### View and stage code

It holds the code for the view and stage. 10 components.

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

### Workshops and darkroom code

It holds the code for workshops and darkroom. 12 components.

- **Learn**: Provides learning boards with axes, layer animation, hooks and models for workshop learning activities.
- **Model**: Defines board specs and data models for offline handoff, startup workshop boards and quizzes.
- **Planning boards**: Handles calendars, hiring and launch plans, numbers and runway calculations for staffing planning.
- **Workshop boards**: Contains moon gallery, native map and release plan boards plus the darkroom with fit lanes and entry. Folders: `src/workshops/darkroom`.
- **Native**: Manages appearance, board chrome and layers, drop cues and map paths for native board presentation.
- **Rules and kinds**: Organizes workshop content through learning kinds, nesting, ordering, rules and samples.
- **Edits and catalog**: Handles editing behavior, saves, catalog entries, edits and names for workshop content.
- **Dragology candidates**: Provides board drawing and dragology candidate mounting for drag interactions on boards.
- **Grid**: Provides grid, grid geometry and grid QR code generation for board layout and sharing.
- **Kinds**: Defines budget, kinds and pipeline classifications that describe workshop items and their flow.
- **Listening room**: Provides the listening room board and audio handling for shared listening sessions.
- **Rule controls**: Provides rule controls and lane headers for configuring workshop rules.

### Writing code

It holds the code for writing. 5 components.

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.

## How the parts talk

- Design code → View and stage code: uses (import)
- Operations code → View and stage code: uses (import)
- Public code → View and stage code: uses (import)
- View and stage code → Board code: uses (import)
- Developers → Public code: import it (npm)

Main links between components:

- Along → Types
- Artwork → Infographic
- Axis → Grid kit
- Axis → Model
- Axis → Native
- Axis → Shared
- Body → Geom
- Build → Layers
- Camera and navigation → Artwork
- Camera and navigation → Canvas and rendering
- Camera and navigation → Collaboration rooms
- Camera and navigation → Content

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
