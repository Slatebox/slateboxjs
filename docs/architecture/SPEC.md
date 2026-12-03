# Slatebox Software System architecture

It is the overall system that contains all of the listed code areas.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of 29e34dc. Edits people make on the architecture slates are kept on the next update.

## System context

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Board Code Area | It contains 4 files of code in boards. |   |
| Canvas Code Area | It contains 1 file of code in canvas. |   |
| Catalog Code Area | It contains 1 file of code in catalog. |   |
| Dragging Code Area | It contains 1 file of code in dragology. |   |
| Lines Code Area | It contains 1 file of code in lines. |   |
| Operations Code Area | It contains 1 file of code in operations. |   |
| Presence Code Area | It contains 1 file of code in presence. |   |
| Shapes Code Area | It contains 1 file of code in shapes. |   |
| [Main Code Area](https://app.slatebox.com/canvas/9897357137?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It contains 168 files covering boards, core, operations, shapes, and workshops code areas. |   |
| Suggestions Code Area | It contains 1 file of code in suggestions. |   |
| Workshops Code Area | It contains 7 files of code in workshops. |   |

### Main Code Area

It contains 168 files covering boards, core, operations, shapes, and workshops code areas. 6 components.

- **Shared Core Engine**: Holds the main canvas logic for agent presence and suggestions, animations, artwork and scene overview. Folders: `src/core`.
- **Workshop Boards**: Contains interactive workshop board scenes such as the listening room, moon gallery and startup workshop. Folders: `src/workshops`.
- **Operation Keys**: Defines the operations contract and utilities for applying JSON, sanitizing artwork, reporting errors and registering operation keys. Folders: `src/operations`.
- **Board Kits**: Provides reusable kits for building boards with budgets, grids, launch plans and nested layouts. Folders: `src/boards`.
- **Shapes**: Exports the shared shape definitions used across the library. Folders: `src/shapes`.
- **Canvas Entry Point**: Provides the public entry point, canvas setup, compatibility facade and shared utilities.

## How the parts talk

- No connections between deploy units were found.

Main links between components:

- Board Kits → Workshop Boards
- Canvas Entry Point → Operation Keys
- Canvas Entry Point → Shared Core Engine
- Operation Keys → Shapes
- Operation Keys → Shared Core Engine
- Shared Core Engine → Canvas Entry Point
- Shared Core Engine → Operation Keys
- Workshop Boards → Shared Core Engine

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
