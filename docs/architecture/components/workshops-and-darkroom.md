<!-- Kept by Slatebox (Living architecture) from the slates of "Whiteboard drawing engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Whiteboard drawing engine](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

It holds the code for workshops and darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_d3fnustmfwnz["Board appearance and maps"]
    ga_g6tkcmwkb7zq["Planning boards"]
    ga_lyon3wqgvfla["Kinds and rule controls"]
    ga_mmt3wqzjwxun["Board rendering<br>3 modules"]
    ga_ntanancgzntf["Rules and nesting"]
    ga_st3xbnfrenq7["Focus darkroom"]
    ga_tpw2hsxwgpdm["Drawing drag and grid"]
    ga_x25gzrjrnawt["Gallery maps and release"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_d3fnustmfwnz
  ga_2aff4q4ipipa -->|"uses"| ga_zby7oqqr74gq
  ga_2clow4m6vawe -->|"uses"| ga_zby7oqqr74gq
  ga_d3fnustmfwnz <-->|"uses"| ga_mmt3wqzjwxun
  ga_d3fnustmfwnz -->|"uses"| ga_tknkfh2dvxdi
  ga_g6tkcmwkb7zq -->|"uses"| ga_mmt3wqzjwxun
  ga_lyon3wqgvfla -->|"uses"| ga_2clow4m6vawe
  ga_lyon3wqgvfla -->|"uses"| ga_zby7oqqr74gq
  ga_mmt3wqzjwxun -->|"uses"| ga_tknkfh2dvxdi
  ga_mmt3wqzjwxun <-->|"uses"| ga_zby7oqqr74gq
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_tpw2hsxwgpdm -->|"uses"| ga_zby7oqqr74gq
  ga_x25gzrjrnawt -->|"uses"| ga_zby7oqqr74gq
```

As of Slatebox/slateboxjs @ 893ddd9.

Workshops and darkroom: It holds the code for workshops and darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, grid by Leman Kwok, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Board rendering**: Provides learning boards with axes, scales, hooks and animated layers for workshops.
- **Workshop boards**: Defines startup and offline-handoff workshop boards, specs, models and quizzes.
- **Planning boards**: Plans hiring and launches with calendars, numbers, plans and runway calculations.
- **Gallery maps and release**: Shows the moon gallery, native map and release plan through the main workshop entry.
- **Focus darkroom**: Provides the focus darkroom board and its model for focused workshop work.
- **Board appearance and maps**: Sets board appearance, chrome, layers, drop cues and map paths for native boards.
- **Rules and nesting**: Handles nesting, ordering, samples, learning kinds and workshop rules.
- **Edits and catalog**: Manages editing, behavior saves, cataloging and naming inside workshops.
- **Drawing drag and grid**: Supports board drawing, drag candidates, mounting and grid geometry and QR layout.
- **Kinds and rule controls**: Classifies budgets and pipelines and provides controls and headers for rule lanes.
- **Listening room**: Provides the listening room board with audio and room logic for group listening.

## Drill into

- [Board rendering modules](../modules/board-rendering.md): Provides learning boards with axes, scales, hooks and animated layers for workshops.
