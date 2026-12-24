<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshop and darkroom tools

# Workshop and darkroom tools: components

Contains the code for workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board features<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop and darkroom tools"]
    ga_27qfcwbbzjww["Board drawing"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_d3fnustmfwnz["Board appearance and maps"]
    ga_fo4jww33vnfk["Learning boards"]
    ga_g6tkcmwkb7zq["Planning boards"]
    ga_kkkawzysg3ft["Grid and QR"]
    ga_mmt3wqzjwxun["Board rendering<br>6 modules"]
    ga_ntanancgzntf["Rules and nesting"]
    ga_vdmuwricraqs["Kinds pipeline"]
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards"]
  end
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  ga_27qfcwbbzjww -->|"uses"| ga_mmt3wqzjwxun
  ga_2aff4q4ipipa -->|"uses"| ga_d3fnustmfwnz
  ga_2aff4q4ipipa -->|"uses"| ga_zby7oqqr74gq
  ga_2clow4m6vawe -->|"uses"| ga_zby7oqqr74gq
  ga_d3fnustmfwnz <-->|"uses"| ga_mmt3wqzjwxun
  ga_d3fnustmfwnz -->|"uses"| ga_tknkfh2dvxdi
  ga_d3fnustmfwnz -->|"uses"| ga_zby7oqqr74gq
  ga_fo4jww33vnfk -->|"uses"| ga_zby7oqqr74gq
  ga_g6tkcmwkb7zq -->|"uses"| ga_mmt3wqzjwxun
  ga_mmt3wqzjwxun <-->|"uses"| ga_fo4jww33vnfk
  ga_mmt3wqzjwxun -->|"uses"| ga_tknkfh2dvxdi
  ga_mmt3wqzjwxun <-->|"uses"| ga_zby7oqqr74gq
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
```

As of Slatebox/slateboxjs @ 5e1b5cd.

Workshop and darkroom tools: Contains the code for workshops and the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, grid by Leman Kwok, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learning boards**: Provides learning board models, hooks and boards with axis scaling and layer animation support.
- **Workshop boards**: Defines core board specifications and models for offline handoff, startup workshops and quizzes.
- **Planning boards**: Calculates hiring, launch and runway plans using calendar and numeric helpers.
- **Board rendering**: Hosts gallery, native map and release-plan boards, the package entry point and the focus darkroom.
- **Board appearance and maps**: Handles board appearance, chrome, layers, map paths and drop cues, including lazily loaded cues.
- **Rules and nesting**: Defines nested learning kinds, ordering rules and samples for organizing workshop content.
- **Edits and catalog**: Manages editing behavior, saves, catalog entries and naming for workshop boards.
- **Board drawing**: Draws boards, evaluates dragology candidates and mounts board surfaces.
- **Grid and QR**: Provides grid layout, geometry calculations and QR code support for boards.
- **Kinds pipeline**: Defines content kinds with budget and pipeline logic.
- **Listening room**: Implements the listening room board with its audio and room management.
- **Rule controls**: Provides rule controls and lane headers for board interaction.

## Drill into

- [Board rendering modules](../modules/board-rendering.md): Hosts gallery, native map and release-plan boards, the package entry point and the focus darkroom.
