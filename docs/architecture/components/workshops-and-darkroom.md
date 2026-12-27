<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

Contains the code for workshops and darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Boards<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_2wyypthlxtme("Drag and drop")
    ga_g4iiaaxcec4j["Maps grid gallery"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_ga4go7igqci4["Models and kinds"]
    ga_mmt3wqzjwxun["Board rendering"]
    ga_ngo7kwexoqfe["Darkroom"]
    ga_xpe3ppi6653s["Offline handoff"]
    ga_xzop6ilbtmlu["Rules and controls"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards<br>4 modules"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_ga4go7igqci4
  ga_2aff4q4ipipa -->|"uses"| ga_mmt3wqzjwxun
  ga_2clow4m6vawe <-->|"uses"| ga_ga4go7igqci4
  ga_2clow4m6vawe -->|"uses"| ga_zby7oqqr74gq
  ga_g4iiaaxcec4j -->|"uses"| ga_ga4go7igqci4
  ga_g6tkcmwkb7zq -->|"uses"| ga_ga4go7igqci4
  ga_g6tkcmwkb7zq -->|"uses"| ga_zby7oqqr74gq
  ga_ga4go7igqci4 -->|"uses"| ga_tknkfh2dvxdi
  ga_ga4go7igqci4 <-->|"uses"| ga_zby7oqqr74gq
  ga_mmt3wqzjwxun -->|"uses"| ga_ga4go7igqci4
  ga_xzop6ilbtmlu -->|"uses"| ga_2clow4m6vawe
  ga_xzop6ilbtmlu -->|"uses"| ga_ga4go7igqci4
  ga_zby7oqqr74gq -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ f8d19de.

Workshops and darkroom: Contains the code for workshops and darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Workshop boards**: Provides learning boards, hooks, models, axis handling, animation and quiz logic for workshop lessons.
- **Board rendering**: Renders the main workshop boards and their chrome, layers, drawing, appearance and mounting.
- **Listening room**: Implements the listening room board together with its room state and audio handling.
- **Hiring plan**: Covers calendars, hiring and launch plans, release planning, runway numbers and budgets.
- **Maps grid gallery**: Provides the native map surface, map paths, grid geometry and QR code, gallery and lane fitting.
- **Offline handoff**: Handles offline handoff state and its board for workshops continuing without a connection.
- **Edits and catalog**: Manages cataloging, naming, editing and saved behavior for workshop content.
- **Rules and controls**: Defines ordering and nested rules and the controls and lane headers that apply them.
- **Models and kinds**: Holds the core workshop model, content kinds, processing pipeline and samples.
- **Drag and drop**: Supplies drag candidates and lazy and eager drop cues for board interactions.
- **Darkroom**: Contains the focus darkroom board and its model for focused darkroom work.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Provides learning boards, hooks, models, axis handling, animation and quiz logic for workshop lessons.
- [Board rendering modules](../modules/board-rendering.md): Renders the main workshop boards and their chrome, layers, drawing, appearance and mounting.
