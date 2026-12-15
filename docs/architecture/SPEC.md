# SlateboxJS architecture

The MIT-licensed SVG canvas engine behind Slatebox, the open-source whiteboard for teams and agents.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 4942782. Edits people make on the architecture slates are kept on the next update.

## System context

Who uses it:

- **Developers**: People who build on it from their own code.

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| [Board handling](https://app.slatebox.com/canvas/163866e85d?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The code that handles boards. |   |
| [Main engine](https://app.slatebox.com/canvas/8ff0038f57?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The main code that powers the engine. |   |
| [Keys and shapes](https://app.slatebox.com/canvas/b96fbcd2e9?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The code that handles keys and shapes. |   |
| [Operation handling](https://app.slatebox.com/canvas/a3e0748768?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The main code that handles operations. |   |
| Public interface | The code that lets other people use the system from outside. |   |
| [Workshops and darkroom](https://app.slatebox.com/canvas/1d86eb9d25?ref=github-arch&utm_campaign=slatebox.slateboxjs) | The code that handles workshops and the darkroom. |   |

### Board handling

The code that handles boards. 5 components.

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.

### Main engine

The main code that powers the engine. 12 components.

- **Slate**: Code in src/core: Artwork.ts, BirdsEye.ts and Collab.ts and 18 more.
- **Node**: Code in src/core: Animations.ts, Camera.ts and CardLook.ts and 14 more.
- **Shape registry**: Code in src/core: PathGeometry.ts, ShapeRegistry.ts and lineLayer.ts and 3 more.
- **Type package**: Code in src/core: InkTool.ts, Invoker.ts and SlateOperations.ts and 3 more.
- **Defs scope**: Code in src/core: ArtworkDraw.ts, MediaInput.ts and defsScope.ts and 3 more.
- **View cull handle**: Code in src/core: Export.ts, exportFonts.ts and exportModes.ts and 2 more.
- **Main parts**: Code in src/core: ContextMenu.ts, MediaNote.ts and Presentation.ts and 2 more.
- **Line**: Code in src/core: Comments.ts, Connector.ts and LineEnds.ts and 1 more.
- **Agent**: Code in src/core: AgentPresence.ts, AgentSuggestions.ts and agentPresenceText.ts and 1 more.
- **Container background**: Code in src/core: Paint.ts, backgroundGrain.ts and containerBackground.ts and 1 more.
- **Note**: Code in src/core: legacySvg.ts, noteExtras.ts and noteExtrasLazy.ts and 1 more.
- **Resize rotate**: Code in src/core: MultiSelection.ts, ResizeRotate.ts and RotateKnob.ts and 1 more.

### Keys and shapes

The code that handles keys and shapes. 5 components.

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Paint**: Code in src: paint.ts and slate.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts. Folders: `src/shapes`.

### Operation handling

The main code that handles operations. 5 components.

- **Contract**: Code in src/operations: apply-json.ts, contract.ts and describe.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, index.ts and infographic.ts and 2 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.
- **Read**: Code in src/operations: media.ts and read.ts.
- **Photo**: Code in src/operations: photo.ts and validate.ts.

### Workshops and darkroom

The code that handles workshops and the darkroom. 12 components.

- **Learn**: Code in src/workshops: axis.ts, axisScale.ts and layerAnim.ts and 7 more.
- **Model**: Code in src/workshops: OfflineHandoffBoard.tsx, StartupWorkshopBoard.tsx and boardSpecs.tsx and 6 more.
- **Hiring plan**: Code in src/workshops: calendar.ts, hiringPlan.ts and launchPlan.ts and 5 more.
- **Fit lanes**: Code in src/workshops: MoonGalleryBoard.tsx, NativeMapSurface.tsx and ReleasePlan.tsx and 5 more. Folders: `src/workshops/darkroom`.
- **Native**: Code in src/workshops: appearance.ts, boardChrome.ts and boardLayer.ts and 4 more.
- **Nest**: Code in src/workshops: learnKinds.ts, nest.ts and nestPlus.ts and 3 more.
- **Edits**: Code in src/workshops: behavior.ts, behaviourSaves.ts and catalog.ts and 2 more.
- **Dragology candidates**: Code in src/workshops: boardDrawing.tsx, dragologyCandidates.tsx and mount.ts.
- **Grid**: Code in src/workshops: grid.ts, gridGeometry.ts and gridQr.ts.
- **Kinds**: Code in src/workshops: budget.ts, kinds.ts and pipeline.ts.
- **Listening**: Code in src/workshops: ListeningRoomBoard.tsx, listeningAudio.ts and listeningRoom.ts.
- **Rule controls**: Code in src/workshops: controls.ts, laneHeader.ts and ruleControls.ts.

## How the parts talk

- Developers → Public interface: import it (npm)

Main links between components:

- Artwork → Infographic
- Axis → Grid kit
- Axis → Learn
- Axis → Model
- Axis → Native
- Axis → Shared
- Contract → Artwork
- Contract → Paint
- Contract → Photo
- Contract → Values
- Defs scope → Main parts
- Defs scope → Slate

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
