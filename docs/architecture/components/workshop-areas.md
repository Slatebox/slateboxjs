<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshop areas

# Workshop areas: components

Handles the workshop areas including the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board features<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop areas"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_2puv62vdesg6["Appearance and core"]
    ga_6dacvikyonrc["Rules kinds ordering<br>3 modules"]
    ga_bkwpgn6thnun("Board interaction dragging")
    ga_g6tkcmwkb7zq["Planning boards"]
    ga_kygofygm2p42["Learning workshops"]
    ga_n4dal5vrwu2j["Darkroom focus"]
    ga_tc34ftl2q7p7["Maps grids galleries"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards"]
  end
  ga_tknkfh2dvxdi["Public interface<br>7 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_6dacvikyonrc
  ga_2aff4q4ipipa -->|"uses"| ga_zby7oqqr74gq
  ga_2clow4m6vawe <-->|"uses"| ga_6dacvikyonrc
  ga_6dacvikyonrc -->|"uses"| ga_tknkfh2dvxdi
  ga_6dacvikyonrc <-->|"uses"| ga_zby7oqqr74gq
  ga_bkwpgn6thnun -->|"uses"| ga_6dacvikyonrc
  ga_bkwpgn6thnun -->|"uses"| ga_zby7oqqr74gq
  ga_g6tkcmwkb7zq <-->|"uses"| ga_6dacvikyonrc
  ga_g6tkcmwkb7zq -->|"uses"| ga_zby7oqqr74gq
  ga_kygofygm2p42 <-->|"uses"| ga_6dacvikyonrc
  ga_kygofygm2p42 -->|"uses"| ga_zby7oqqr74gq
  ga_zby7oqqr74gq -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ c0658f9.

Workshop areas: Handles the workshop areas including the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learning workshops**: Provides the learn boards, their hooks and model, axis scaling and animation, quiz logic, and the startup workshop board.
- **Listening room**: Implements the listening-room board with its room model and audio handling.
- **Planning boards**: Covers calendars, hiring and launch plans, release planning, runway and numeric planning helpers, and budgeting.
- **Maps grids galleries**: Provides map surfaces and paths, grid geometry and QR generation, fit lanes, and the moon gallery board.
- **Board interaction dragging**: Handles board drawing, dragology candidates, mounting, drop cues, and board chrome and layering behavior.
- **Rules kinds ordering**: Defines rule controls, lane headers, workshop kinds, nesting, ordering, and sample data used to structure boards.
- **Edits and catalog**: Supports editing behavior and its saves, plus the catalog and naming used by workshop boards.
- **Workshop boards**: Contains the core workshop model, board specifications, pipeline, and the offline handoff board and logic.
- **Appearance and core**: Provides workshop appearance, layer animation, and the main workshops entry point.
- **Darkroom focus**: Provides the focused darkroom board and its model for the darkroom workshop.

## Drill into

- [Rules kinds ordering modules](../modules/rules-kinds-ordering.md): Defines rule controls, lane headers, workshop kinds, nesting, ordering, and sample data used to structure boards.
