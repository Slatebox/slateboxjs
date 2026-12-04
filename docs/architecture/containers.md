<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Software System". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Slatebox Software System](README.md)

# Slatebox Software System: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/12bb3b7c43): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_bidwg6emfaiw["Shipped to developers"]
    ga_adzqlrncz2r3["Main Code Area<br>6 components ›"]
    ga_tcfm644qvdnm["Lines Code Area"]
    ga_wzakydpujpzu[/"Operations Code Area"/]
  end
  subgraph ga_xb26gvrjbf5k["Slatebox Software System"]
    ga_2aff4q4ipipa["Board Code Area"]
    ga_2nz7c7r3ir6z["Shapes Code Area"]
    ga_ajoceiiwxoyh("Dragging Code Area")
    ga_bkkueg64ja5v["Catalog Code Area"]
    ga_cytdt6j75twp["Workshops Code Area"]
    ga_dwfxvkyrh5jg["Presence Code Area"]
    ga_hvstzzqpsvae["Canvas Code Area"]
    ga_x5uorniwt4v4["Suggestions Code Area"]
  end

  ga_2aff4q4ipipa ~~~ ga_2nz7c7r3ir6z
  ga_ajoceiiwxoyh ~~~ ga_bkkueg64ja5v
  ga_cytdt6j75twp ~~~ ga_dwfxvkyrh5jg
  ga_hvstzzqpsvae ~~~ ga_x5uorniwt4v4
```

## Parts

- **Board Code Area**: It contains 4 files of code in boards.
- **Canvas Code Area**: It contains 1 file of code in canvas.
- **Catalog Code Area**: It contains 1 file of code in catalog.
- **Dragging Code Area**: It contains 1 file of code in dragology.
- **Lines Code Area**: It contains 1 file of code in lines.
- **Operations Code Area**: It contains 1 file of code in operations.
- **Presence Code Area**: It contains 1 file of code in presence.
- **Shapes Code Area**: It contains 1 file of code in shapes.
- **Main Code Area**: It contains 168 files covering boards, core, operations, shapes, and workshops code areas.
- **Suggestions Code Area**: It contains 1 file of code in suggestions.
- **Workshops Code Area**: It contains 7 files of code in workshops.

## Drill into

- [Main Code Area](components/main-code-area.md): It contains 168 files covering boards, core, operations, shapes, and workshops code areas.
