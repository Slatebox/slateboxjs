<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Application". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Program Area](../components/main-program-area.md)

Path: [Slatebox Application](../README.md) › [Containers](../containers.md) › [Main Program Area](../components/main-program-area.md) › Board Kits modules

# Board Kits: modules

Provides reusable board kits and grid helpers such as the budget kit, launch plan kit and nested grid layouts.

[Open the live slate](https://app.slatebox.com/canvas/6b453d579d): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_n5tirpjca2sz["Board Kits"]
    ga_6e75d4fqlqkq("Grid<br>Grid layout helpers")
    ga_cpzkhbb2gteb("Reusable Board Kits<br>Budget launch pipeline and shared kits")
    ga_w4gnopvdxyny("Nested Grid<br>Nested grid layout helpers")
  end
  ga_6e75d4fqlqkq -->|"uses"| ga_cpzkhbb2gteb
  ga_w4gnopvdxyny -->|"uses"| ga_cpzkhbb2gteb
```
