<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS engine](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

Contains the code for workshops and the darkroom feature.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Boards<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_cvc5wm4prdjl["Native"]
    ga_fo4jww33vnfk["Learning boards"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_ngo7kwexoqfe["Darkroom"]
    ga_ntanancgzntf["Nest"]
    ga_ttkwpfh4wheh["Board models and types<br>4 modules"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_cvc5wm4prdjl
  ga_2aff4q4ipipa -->|"uses"| ga_ttkwpfh4wheh
  ga_cvc5wm4prdjl -->|"uses"| ga_tknkfh2dvxdi
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_ntanancgzntf -->|"uses"| ga_ttkwpfh4wheh
  ga_ttkwpfh4wheh <-->|"uses"| ga_2clow4m6vawe
  ga_ttkwpfh4wheh <-->|"uses"| ga_cvc5wm4prdjl
  ga_ttkwpfh4wheh <-->|"uses"| ga_fo4jww33vnfk
  ga_ttkwpfh4wheh <-->|"uses"| ga_g6tkcmwkb7zq
  ga_ttkwpfh4wheh -->|"uses"| ga_tknkfh2dvxdi
  ga_wvvdmjty6osl -->|"uses"| ga_ttkwpfh4wheh
  ga_zby7oqqr74gq -->|"uses"| ga_ttkwpfh4wheh
```

As of Slatebox/slateboxjs @ 71e9c4a.

Workshops and darkroom: Contains the code for workshops and the darkroom feature. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learning boards**: Provides the learning boards, hooks, models, and axis and animation helpers that teach workshop content.
- **Board models and types**: Defines board specs, core models, kinds, budgets, and pipelines used by the workshop boards.
- **Hiring plan**: Calculates calendars, hiring and launch plans, numbers, and runways for workshop planning.
- **Workshop boards**: Renders the main gallery, map, and release boards and the package entry point.
- **Darkroom**: Provides the focus darkroom board and its model for focused viewing and editing.
- **Native**: Handles board appearance, chrome, layers, drop cues, map paths, and grid geometry.
- **Nest**: Implements nesting, ordering, rules, samples, and learning kinds for organizing workshop items.
- **Edits and catalog**: Manages editing behavior, saved behavior, cataloging, edits, and naming.
- **Rule controls**: Provides lane headers, rule and studio controls, and the shared control definitions.
- **Dragology candidates**: Draws boards and handles drag-and-drop candidate mounting and interaction.
- **Listening room**: Runs the listening room board with its room state and audio handling.

## Drill into

- [Board models and types modules](../modules/board-models-and-types.md): Defines board specs, core models, kinds, budgets, and pipelines used by the workshop boards.
- [Workshop boards modules](../modules/workshop-boards.md): Renders the main gallery, map, and release boards and the package entry point.
