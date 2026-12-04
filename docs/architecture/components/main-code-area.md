<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Software System". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Slatebox Software System](../README.md) › [Containers](../containers.md) › Main Code Area

# Main Code Area: components

It contains 168 files covering boards, core, operations, shapes, and workshops code areas.

[Open the live slate](https://app.slatebox.com/canvas/9897357137): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_62qqh3gdtj3j["Main Code Area"]
    ga_7idfojkfzelk["Canvas Entry Point"]
    ga_asopy2efygpt["Shapes"]
    ga_bzjz2x52c3u6["Shared Core Engine<br>11 modules ›"]
    ga_esjkwvdqn3eu["Board Kits<br>4 modules ›"]
    ga_o6it634pacrx["Workshop Boards<br>12 modules ›"]
    ga_vnopb5jfhgy5[/"Operation Keys<br>4 modules ›"/]
  end
  ga_7idfojkfzelk -->|"uses"| ga_vnopb5jfhgy5
  ga_bzjz2x52c3u6 <-->|"uses"| ga_7idfojkfzelk
  ga_bzjz2x52c3u6 -->|"uses"| ga_vnopb5jfhgy5
  ga_esjkwvdqn3eu -->|"uses"| ga_o6it634pacrx
  ga_o6it634pacrx -->|"uses"| ga_bzjz2x52c3u6
  ga_vnopb5jfhgy5 -->|"uses"| ga_asopy2efygpt
```

## Parts

- **Shared Core Engine**: Holds the main canvas logic for agent presence and suggestions, animations, artwork and scene overview.
- **Workshop Boards**: Contains interactive workshop board scenes such as the listening room, moon gallery and startup workshop.
- **Operation Keys**: Defines the operations contract and utilities for applying JSON, sanitizing artwork, reporting errors and registering operation keys.
- **Board Kits**: Provides reusable kits for building boards with budgets, grids, launch plans and nested layouts.
- **Shapes**: Exports the shared shape definitions used across the library.
- **Canvas Entry Point**: Provides the public entry point, canvas setup, compatibility facade and shared utilities.

## Drill into

- [Shared Core Engine modules](../modules/shared-core-engine.md): Holds the main canvas logic for agent presence and suggestions, animations, artwork and scene overview.
- [Workshop Boards modules](../modules/workshop-boards.md): Contains interactive workshop board scenes such as the listening room, moon gallery and startup workshop.
- [Operation Keys modules](../modules/operation-keys.md): Defines the operations contract and utilities for applying JSON, sanitizing artwork, reporting errors and registering operation keys.
- [Board Kits modules](../modules/board-kits.md): Provides reusable kits for building boards with budgets, grids, launch plans and nested layouts.
