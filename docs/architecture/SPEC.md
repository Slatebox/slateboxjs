# SlateboxJS architecture

The MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of c4d206b. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| [Board Handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The code that handles boards. |   |
| [Main Engine](https://app.slatebox.com/canvas/8ff0038f57?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The main code that powers the engine. |   |
| [Keys and Shapes](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The code that handles keys and shapes. |   |
| [Operation Handling](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The main code that handles operations. |   |
| Public Interface | The code that lets other people use the system from outside. |   |
| [Workshops and Darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The code that handles workshops and the darkroom. |   |

### Board Handling

The code that handles boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Main Engine

The main code that powers the engine. 11 components.

- **Slate**: Code in src/core: Artwork.ts, BirdsEye.ts and Collab.ts and 16 more.
- **Node**: Code in src/core: Animations.ts, Camera.ts and CardLook.ts and 14 more.
- **Main parts**: Code in src/core: ArtworkDraw.ts, ContextMenu.ts and MediaInput.ts and 4 more.
- **Slate lines**: Code in src/core: PathGeometry.ts, ShapeRegistry.ts and lineLayer.ts and 2 more.
- **View cull handle**: Code in src/core: Export.ts, exportFonts.ts and exportModes.ts and 2 more.
- **Note extras**: Code in src/core: Typography.ts, legacySvg.ts and noteExtras.ts and 2 more.
- **Line**: Code in src/core: Comments.ts, Connector.ts and LineEnds.ts and 1 more.
- **Invoker**: Code in src/core: InkTool.ts, Invoker.ts and SlateOperations.ts and 1 more.
- **Container background**: Code in src/core: Paint.ts, backgroundGrain.ts and containerBackground.ts and 1 more.
- **Undo redo**: Code in src/core: Serialization.ts, SlateDelta.ts and UndoRedo.ts.
- **Agent**: Code in src/core: AgentPresence.ts, AgentSuggestions.ts and agentPresenceText.ts.

### Keys and Shapes

The code that handles keys and shapes. 5 components.

- **Node**: Code in src: artwork.ts, controls.ts and node.ts and 2 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Slate**: Code in src: slate.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Operation Handling

The main code that handles operations. 5 components.

- **Contract**: Code in src/operations: apply-json.ts, contract.ts and describe.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, index.ts and infographic.ts and 2 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.
- **Read**: Code in src/operations: media.ts and read.ts.
- **Photo**: Code in src/operations: photo.ts and validate.ts.

### Workshops and Darkroom

The code that handles workshops and the darkroom. 12 components.

- **Learn**: Code in src/workshops: axis.ts, axisScale.ts and layerAnim.ts and 7 more.
- **Model**: Code in src/workshops: OfflineHandoffBoard.tsx, StartupWorkshopBoard.tsx and boardSpecs.tsx and 6 more.
- **Hiring plan**: Code in src/workshops: calendar.ts, hiringPlan.ts and launchPlan.ts and 5 more.
- **Fit lanes**: Code in src/workshops: MoonGalleryBoard.tsx, NativeMapSurface.tsx and ReleasePlan.tsx and 5 more. Folders: `src/workshops/darkroom`.
- **Native**: Code in src/workshops: appearance.ts, boardChrome.ts and boardLayer.ts and 4 more.
- **Nest**: Code in src/workshops: learnKinds.ts, nest.ts and nestPlus.ts and 3 more.
- **Edits**: Code in src/workshops: behaviour.ts, behaviourSaves.ts and catalog.ts and 2 more.
- **Dragology candidates**: Code in src/workshops: boardDrawing.tsx, dragologyCandidates.tsx and mount.ts.
- **Grid**: Code in src/workshops: grid.ts, gridGeometry.ts and gridQr.ts.
- **Kinds**: Code in src/workshops: budget.ts, kinds.ts and pipeline.ts.
- **Listening**: Code in src/workshops: ListeningRoomBoard.tsx, listeningAudio.ts and listeningRoom.ts.
- **Rule controls**: Code in src/workshops: controls.ts, laneHeader.ts and ruleControls.ts.

## How the parts talk

- Developers → Public Interface: import it (npm)

Main links between components:

- Axis → Grid kit
- Axis → Learn
- Axis → Model
- Axis → Native
- Axis → Shared
- Contract → Node
- Contract → Photo
- Contract → Slate
- Contract → Values
- Dragology candidates → Model
- Edits → Learn
- Edits → Model

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
