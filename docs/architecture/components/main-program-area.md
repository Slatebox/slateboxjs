<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Application". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Slatebox Application](../README.md) › [Containers](../containers.md) › Main Program Area

# Main Program Area: components

It holds the main program code in 146 files including core, boards, shapes and workshops subareas.

[Open the live slate](https://app.slatebox.com/canvas/9897357137): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_62qqh3gdtj3j["Main Program Area"]
    ga_76jktzvi7e6t[/"Operations and Contracts"/]
    ga_7idfojkfzelk["Canvas Entry Point"]
    ga_asopy2efygpt["Shapes"]
    ga_bzjz2x52c3u6["Shared Core Engine<br>5 modules ›"]
    ga_esjkwvdqn3eu["Board Kits<br>3 modules ›"]
    ga_o6it634pacrx["Workshop Boards<br>11 modules ›"]
    ga_vnopb5jfhgy5[/"Operation Keys"/]
  end
  ga_76jktzvi7e6t -->|"uses"| ga_vnopb5jfhgy5
  ga_7idfojkfzelk -->|"uses"| ga_76jktzvi7e6t
  ga_bzjz2x52c3u6 <-->|"uses"| ga_76jktzvi7e6t
  ga_bzjz2x52c3u6 <-->|"uses"| ga_7idfojkfzelk
  ga_bzjz2x52c3u6 -->|"uses"| ga_vnopb5jfhgy5
  ga_esjkwvdqn3eu -->|"uses"| ga_o6it634pacrx
  ga_o6it634pacrx -->|"uses"| ga_bzjz2x52c3u6
  ga_vnopb5jfhgy5 -->|"uses"| ga_asopy2efygpt
```

## Parts

- **Shared Core Engine**: Holds the shared core logic used across the package, including agent presence, camera, animations and card styling.
- **Workshop Boards**: Contains the workshop example boards such as the listening room, moon gallery, native map and startup workshop boards.
- **Operations and Contracts**: Defines operation contracts and helpers for applying JSON, describing operations, errors and ink notes.
- **Board Kits**: Provides reusable board kits and grid helpers such as the budget kit, launch plan kit and nested grid layouts.
- **Operation Keys**: Provides the key, connector, node, selector, slate and value definitions used by operations.
- **Shapes**: Exports the shared shape definitions used by boards and other parts of the package.
- **Canvas Entry Point**: Provides the public canvas entry point, compatibility facade, index exports and shared utilities.

## Drill into

- [Shared Core Engine modules](../modules/shared-core-engine.md): Holds the shared core logic used across the package, including agent presence, camera, animations and card styling.
- [Workshop Boards modules](../modules/workshop-boards.md): Contains the workshop example boards such as the listening room, moon gallery, native map and startup workshop boards.
- [Board Kits modules](../modules/board-kits.md): Provides reusable board kits and grid helpers such as the budget kit, launch plan kit and nested grid layouts.
