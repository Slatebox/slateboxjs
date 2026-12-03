# Slatebox Application architecture

It is the whole Slateboxjs system shown with 164 files and no further description provided.

This file is kept by the Living architecture recipe from Slatebox/slateboxjs as of f40efe7. Edits people make on the architecture slates are kept on the next update.

## System context

## Containers

The parts that run or ship, each on its own.

| Part | What it does | Technology |
| --- | --- | --- |
| Project Boards | It holds the code for the boards area in 4 files. |   |
| Drawing Canvas | It holds the code for the canvas area in 1 file. |   |
| Item Catalog | It holds the code for the catalog area in 1 file. |   |
| Drag And Drop | It holds the code for the dragology area in 1 file. |   |
| Operation Handling | It holds the code for the operations area in 1 file. |   |
| Online Presence | It holds the code for the presence area in 1 file. |   |
| Shape Tools | It holds the code for the shapes area in 1 file. |   |
| [Main Program Area](https://app.slatebox.com/canvas/9897357137?ref=github-arch&utm_campaign=slatebox.slateboxjs) | It holds the main program code in 146 files including core, boards, shapes and workshops subareas. |   |
| Helpful Suggestions | It holds the code for the suggestions area in 1 file. |   |
| Workshop Sessions | It holds the code for the workshops area in 7 files. |   |

### Main Program Area

It holds the main program code in 146 files including core, boards, shapes and workshops subareas. 7 components.

- **Shared Core Engine**: Holds the shared core logic used across the package, including agent presence, camera, animations and card styling. Folders: `src/core`.
- **Workshop Boards**: Contains the workshop example boards such as the listening room, moon gallery, native map and startup workshop boards. Folders: `src/workshops`.
- **Operations and Contracts**: Defines operation contracts and helpers for applying JSON, describing operations, errors and ink notes.
- **Board Kits**: Provides reusable board kits and grid helpers such as the budget kit, launch plan kit and nested grid layouts. Folders: `src/boards`.
- **Operation Keys**: Provides the key, connector, node, selector, slate and value definitions used by operations. Folders: `src/operations/keys`.
- **Shapes**: Exports the shared shape definitions used by boards and other parts of the package. Folders: `src/shapes`.
- **Canvas Entry Point**: Provides the public canvas entry point, compatibility facade, index exports and shared utilities.

## How the parts talk

- No connections between deploy units were found.

Main links between components:

- Board Kits → Workshop Boards
- Canvas Entry Point → Operations and Contracts
- Canvas Entry Point → Shared Core Engine
- Operations and Contracts → Operation Keys
- Operations and Contracts → Shared Core Engine
- Shared Core Engine → Canvas Entry Point
- Shared Core Engine → Operation Keys
- Shared Core Engine → Operations and Contracts
- Workshop Boards → Shared Core Engine

## Not drawn

- Not drawn: tooling, test support, build files and assets.
- Seen once and not drawn: Google Workspace.
