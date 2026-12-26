<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops area

# Workshops area: components

Contains the code for workshops and darkroom in SlateboxJS.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops area"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_cvc5wm4prdjl["Native"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_ijwcafpndayv["Rules and kinds"]
    ga_imvvmuue2ooy["Grid and kinds"]
    ga_ngo7kwexoqfe["Darkroom"]
    ga_qjmaqojdtdog["Model"]
    ga_smf6kvjobjfv["Gallery and maps"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards<br>3 modules"]
  end
  ga_tknkfh2dvxdi["Main interface<br>10 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_cvc5wm4prdjl
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe -->|"uses"| ga_zby7oqqr74gq
  ga_cvc5wm4prdjl -->|"uses"| ga_tknkfh2dvxdi
  ga_g6tkcmwkb7zq -->|"uses"| ga_qjmaqojdtdog
  ga_g6tkcmwkb7zq -->|"uses"| ga_zby7oqqr74gq
  ga_ijwcafpndayv -->|"uses"| ga_2clow4m6vawe
  ga_imvvmuue2ooy -->|"uses"| ga_2clow4m6vawe
  ga_imvvmuue2ooy -->|"uses"| ga_qjmaqojdtdog
  ga_qjmaqojdtdog -->|"uses"| ga_tknkfh2dvxdi
  ga_qjmaqojdtdog <-->|"uses"| ga_zby7oqqr74gq
  ga_smf6kvjobjfv -->|"uses"| ga_qjmaqojdtdog
```

As of Slatebox/slateboxjs @ 8aba174.

Workshops area: Contains the code for workshops and darkroom in SlateboxJS. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Workshop boards**: Provides the learning boards, their hooks, axis and scale handling, layer animation, and underlying learning model.
- **Model**: Defines the core workshop board model, board specifications, quizzes, and offline handoff and startup workshop boards.
- **Hiring plan**: Contains planning logic and calculations for calendars, hiring and launch plans, numbers, plans, and runway.
- **Gallery and maps**: Provides the main workshop boards including Moon Gallery, native map surface, release plan, and fit lanes entry point.
- **Native**: Handles native appearance, board chrome and layering, drop cues, and map path rendering.
- **Rules and kinds**: Contains nested workshop kinds, ordering, rules, and sample data for nested boards.
- **Edits and catalog**: Manages board behavior, behavior saves, catalog, editing state, and naming.
- **Dragology candidates**: Provides board drawing, dragology candidate selection, and mounting for draggable workshop boards.
- **Grid and kinds**: Defines grids, grid geometry and QR codes together with board kinds, budgets, and pipelines.
- **Listening room**: Implements the listening room board with its room state and audio handling.
- **Rule controls**: Provides controls, lane headers, and rule controls for workshop boards.
- **Darkroom**: Contains the focus darkroom board and its model for focused darkroom work.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Provides the learning boards, their hooks, axis and scale handling, layer animation, and underlying learning model.
