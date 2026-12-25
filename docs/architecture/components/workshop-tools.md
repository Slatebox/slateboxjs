<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Slatebox canvas engine](../README.md) › [Containers](../containers.md) › Workshop tools

# Workshop tools: components

Contains code for workshops and darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop tools"]
    ga_27qfcwbbzjww["Board drawing"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_d3fnustmfwnz["Board appearance and maps"]
    ga_g6tkcmwkb7zq["Planning boards"]
    ga_mlvdhgcmwj3m["Gallery map release"]
    ga_mmt3wqzjwxun["Board rendering<br>3 modules"]
    ga_n4dal5vrwu2j["Darkroom focus"]
    ga_ntanancgzntf["Rules and nesting"]
    ga_voto26pqmcwn["Grid pipeline types"]
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_d3fnustmfwnz
  ga_2aff4q4ipipa -->|"uses"| ga_zby7oqqr74gq
  ga_2clow4m6vawe -->|"uses"| ga_zby7oqqr74gq
  ga_d3fnustmfwnz <-->|"uses"| ga_mmt3wqzjwxun
  ga_d3fnustmfwnz -->|"uses"| ga_tknkfh2dvxdi
  ga_d3fnustmfwnz -->|"uses"| ga_zby7oqqr74gq
  ga_g6tkcmwkb7zq -->|"uses"| ga_mmt3wqzjwxun
  ga_mlvdhgcmwj3m -->|"uses"| ga_zby7oqqr74gq
  ga_mmt3wqzjwxun -->|"uses"| ga_tknkfh2dvxdi
  ga_mmt3wqzjwxun <-->|"uses"| ga_zby7oqqr74gq
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_voto26pqmcwn -->|"uses"| ga_2clow4m6vawe
  ga_voto26pqmcwn -->|"uses"| ga_zby7oqqr74gq
```

As of Slatebox/slateboxjs @ c30b983.

Workshop tools: Contains code for workshops and darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, grid by Leman Kwok, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Board rendering**: Provides learning workshop boards, hooks, models, axis scaling and layer animation for teaching and practice.
- **Workshop boards**: Defines board specifications and models for offline handoff, startup workshops and quizzes.
- **Planning boards**: Contains calendar, hiring, launch and runway planning calculations and plan data.
- **Gallery map release**: Renders moon gallery, native map and release plan boards with fit lanes and the workshop entry point.
- **Board appearance and maps**: Controls board appearance, chrome, layering, drop cues and map paths for the workshop surfaces.
- **Rules and nesting**: Handles nesting, ordering, rules, samples and learning kinds used to structure workshop content.
- **Edits and catalog**: Manages editing behavior, saved behavior, catalog entries and naming for workshop items.
- **Board drawing**: Provides board drawing, drag candidates and mounting logic for interactive workshop boards.
- **Grid pipeline types**: Defines grid geometry and QR layout together with budget, kinds and pipeline type definitions.
- **Listening room**: Implements the listening room board and its audio handling for shared listening sessions.
- **Rule controls**: Provides rule controls, lane headers and general controls for adjusting workshop rules.
- **Darkroom focus**: Contains the focus darkroom board and its model for focused darkroom work.

## Drill into

- [Board rendering modules](../modules/board-rendering.md): Provides learning workshop boards, hooks, models, axis scaling and layer animation for teaching and practice.
