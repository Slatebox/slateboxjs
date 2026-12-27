<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

Holds the code for workshops and the darkroom part of the canvas engine.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_2wyypthlxtme("Drag and drop")
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_kkkawzysg3ft["Grid and QR"]
    ga_mmt3wqzjwxun["Board rendering"]
    ga_ngo7kwexoqfe["Darkroom"]
    ga_qjmaqojdtdog["Model"]
    ga_rbxqik3kdhdq["Kinds nesting order"]
    ga_smf6kvjobjfv["Gallery and maps"]
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards<br>4 modules"]
  end
  ga_tknkfh2dvxdi["Public entry point<br>11 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_g6tkcmwkb7zq
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe -->|"uses"| ga_zby7oqqr74gq
  ga_g6tkcmwkb7zq -->|"uses"| ga_qjmaqojdtdog
  ga_g6tkcmwkb7zq -->|"uses"| ga_zby7oqqr74gq
  ga_mmt3wqzjwxun -->|"uses"| ga_qjmaqojdtdog
  ga_qjmaqojdtdog -->|"uses"| ga_tknkfh2dvxdi
  ga_qjmaqojdtdog <-->|"uses"| ga_zby7oqqr74gq
  ga_rbxqik3kdhdq -->|"uses"| ga_2clow4m6vawe
  ga_rbxqik3kdhdq -->|"uses"| ga_qjmaqojdtdog
  ga_smf6kvjobjfv -->|"uses"| ga_qjmaqojdtdog
  ga_zby7oqqr74gq -->|"uses"| ga_rbxqik3kdhdq
  ga_zby7oqqr74gq -->|"uses"| ga_tknkfh2dvxdi

  ga_2wyypthlxtme ~~~ ga_kkkawzysg3ft ~~~ ga_ngo7kwexoqfe ~~~ ga_wxict7pl53lv
```

As of Slatebox/slateboxjs @ cfd7517.

Workshops and darkroom: Holds the code for workshops and the darkroom part of the canvas engine. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Workshop boards**: Runs learning boards with their model, hooks, kinds, quiz, axis scaling and layer animation.
- **Model**: Defines the core workshop model and board specs, catalog, and startup and offline-handoff boards.
- **Hiring plan**: Provides hiring, launch, release, runway, calendar and numbers planning boards and templates.
- **Gallery and maps**: Presents gallery and native-map boards using fit lanes and map paths from the workshops entry point.
- **Board rendering**: Renders and mounts boards with appearance, chrome, layers and drawing.
- **Drag and drop**: Handles drag sources and lazy drop cues for placing items on boards.
- **Grid and QR**: Computes grid geometry and generates QR codes for board layouts.
- **Kinds nesting order**: Defines board kinds, budgets, pipelines, nesting and item ordering.
- **Listening room**: Implements the listening-room board with its room logic and audio handling.
- **Edits and catalog**: Edits board names and behaviors, including saving behavior changes.
- **Rule controls**: Provides rule controls and lane headers, with rules and samples for workflows.
- **Darkroom**: Provides the focus darkroom board and its supporting model in the darkroom folder.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Runs learning boards with their model, hooks, kinds, quiz, axis scaling and layer animation.
- [Board rendering modules](../modules/board-rendering.md): Renders and mounts boards with appearance, chrome, layers and drawing.
