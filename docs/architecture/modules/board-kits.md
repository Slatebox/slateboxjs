<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Software System". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Code Area](../components/main-code-area.md)

Path: [Slatebox Software System](../README.md) › [Containers](../containers.md) › [Main Code Area](../components/main-code-area.md) › Board Kits modules

# Board Kits: modules

Provides reusable kits for building boards with budgets, grids, launch plans and nested layouts.

[Open the live slate](https://app.slatebox.com/canvas/6b453d579d): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_n5tirpjca2sz["Board Kits"]
    ga_6e75d4fqlqkq("Grid Kit<br>Grid building kit for boards")
    ga_cpzkhbb2gteb("Core Board Kits<br>Budget, launch, pipeline, shared helpers")
    ga_qzlywfylk6dm("Axis Kit<br>Axis building kit for boards")
    ga_w4gnopvdxyny("Nested Layout Kit<br>Nested layout building kit for boards")
  end
  ga_6e75d4fqlqkq -->|"uses"| ga_cpzkhbb2gteb
  ga_qzlywfylk6dm -->|"uses"| ga_cpzkhbb2gteb
  ga_w4gnopvdxyny -->|"uses"| ga_cpzkhbb2gteb
```
