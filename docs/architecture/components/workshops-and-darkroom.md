<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

Holds the code for workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Boards<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_g6tkcmwkb7zq["Planning boards"]
    ga_ijwcafpndayv["Rules and kinds"]
    ga_kygofygm2p42["Learning workshops"]
    ga_n4dal5vrwu2j["Darkroom focus"]
    ga_ni7ullnptaq7["Board appearance"]
    ga_xgopaigha336["Grid and geometry"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards<br>7 modules"]
  end
  ga_tknkfh2dvxdi["Public API<br>10 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_ni7ullnptaq7
  ga_2aff4q4ipipa -->|"uses"| ga_zby7oqqr74gq
  ga_2clow4m6vawe -->|"uses"| ga_kygofygm2p42
  ga_2clow4m6vawe -->|"uses"| ga_tknkfh2dvxdi
  ga_2clow4m6vawe <-->|"uses"| ga_zby7oqqr74gq
  ga_g6tkcmwkb7zq -->|"uses"| ga_zby7oqqr74gq
  ga_ijwcafpndayv -->|"uses"| ga_2clow4m6vawe
  ga_ijwcafpndayv -->|"uses"| ga_zby7oqqr74gq
  ga_kygofygm2p42 -->|"uses"| ga_zby7oqqr74gq
  ga_ni7ullnptaq7 <-->|"uses"| ga_zby7oqqr74gq
  ga_xgopaigha336 -->|"uses"| ga_2clow4m6vawe
  ga_xgopaigha336 -->|"uses"| ga_zby7oqqr74gq
  ga_zby7oqqr74gq -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ 9ea819b.

Workshops and darkroom: Holds the code for workshops and the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Puzzle by CRUIZY GRAPHIC, grid by Leman Kwok, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learning workshops**: Holds the learning workshop boards, their hooks, models, kinds and quiz logic.
- **Planning boards**: Plans hiring, launches and runway using calendar, numbers, budget and pipeline helpers.
- **Workshop boards**: Contains the gallery, map, offline-handoff, startup and release boards with their specs, entry point and mounting.
- **Board appearance**: Provides board chrome, appearance, layers, animation and lane fitting and headers.
- **Grid and geometry**: Implements grids, QR generation, axes and map-path geometry.
- **Rules and kinds**: Defines nesting, ordering, samples, kinds and rule controls.
- **Edits and catalog**: Handles edit behavior and saves, catalog names, drop cues and the dragology candidates board.
- **Listening room**: Provides the listening-room board with its audio and room logic.
- **Darkroom focus**: Contains the focus darkroom board and its model.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Contains the gallery, map, offline-handoff, startup and release boards with their specs, entry point and mounting.
