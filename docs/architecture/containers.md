<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Application". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Slatebox Application](README.md)

# Slatebox Application: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/12bb3b7c43): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_bidwg6emfaiw["Shipped to developers"]
    ga_adzqlrncz2r3["Main Program Area<br>7 components ›"]
    ga_wzakydpujpzu[/"Operation Handling"/]
  end
  subgraph ga_xb26gvrjbf5k["Slatebox Application"]
    ga_2aff4q4ipipa["Project Boards"]
    ga_2nz7c7r3ir6z["Shape Tools"]
    ga_ajoceiiwxoyh("Drag And Drop")
    ga_bkkueg64ja5v["Item Catalog"]
    ga_cytdt6j75twp["Workshop Sessions"]
    ga_dwfxvkyrh5jg["Online Presence"]
    ga_hvstzzqpsvae["Drawing Canvas"]
    ga_x5uorniwt4v4["Helpful Suggestions"]
  end

  ga_2aff4q4ipipa ~~~ ga_2nz7c7r3ir6z
  ga_ajoceiiwxoyh ~~~ ga_bkkueg64ja5v
  ga_cytdt6j75twp ~~~ ga_dwfxvkyrh5jg
  ga_hvstzzqpsvae ~~~ ga_x5uorniwt4v4
```

## Parts

- **Project Boards**: It holds the code for the boards area in 4 files.
- **Drawing Canvas**: It holds the code for the canvas area in 1 file.
- **Item Catalog**: It holds the code for the catalog area in 1 file.
- **Drag And Drop**: It holds the code for the dragology area in 1 file.
- **Operation Handling**: It holds the code for the operations area in 1 file.
- **Online Presence**: It holds the code for the presence area in 1 file.
- **Shape Tools**: It holds the code for the shapes area in 1 file.
- **Main Program Area**: It holds the main program code in 146 files including core, boards, shapes and workshops subareas.
- **Helpful Suggestions**: It holds the code for the suggestions area in 1 file.
- **Workshop Sessions**: It holds the code for the workshops area in 7 files.

## Drill into

- [Main Program Area](components/main-program-area.md): It holds the main program code in 146 files including core, boards, shapes and workshops subareas.
