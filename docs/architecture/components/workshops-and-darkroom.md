<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

Code in src/workshops and src/workshops/darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Boards<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_3cwly7wctrbp["Boards and darkroom<br>6 modules"]
    ga_cvc5wm4prdjl["Native"]
    ga_fo4jww33vnfk["Learning boards"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_ntanancgzntf["Nest"]
    ga_pnlfugrbb63n["Grid geometry"]
    ga_v5vlxfssukob["Kinds and pipeline"]
    ga_vgeyipi4bd2i["Controls and headers"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_y7fsk3rfkczz["Board model and quizzes"]
    ga_yedxgk436osc["Listening room"]
    ga_zhffiu4av7ew("Editing and saves")
  end
  ga_tknkfh2dvxdi["Public API<br>8 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_cvc5wm4prdjl
  ga_2aff4q4ipipa -->|"uses"| ga_y7fsk3rfkczz
  ga_3cwly7wctrbp -->|"uses"| ga_cvc5wm4prdjl
  ga_3cwly7wctrbp <-->|"uses"| ga_fo4jww33vnfk
  ga_3cwly7wctrbp -->|"uses"| ga_tknkfh2dvxdi
  ga_g6tkcmwkb7zq -->|"uses"| ga_3cwly7wctrbp
  ga_g6tkcmwkb7zq -->|"uses"| ga_y7fsk3rfkczz
  ga_ntanancgzntf -->|"uses"| ga_zhffiu4av7ew
  ga_wvvdmjty6osl -->|"uses"| ga_3cwly7wctrbp
  ga_y7fsk3rfkczz <-->|"uses"| ga_3cwly7wctrbp
  ga_y7fsk3rfkczz <-->|"uses"| ga_fo4jww33vnfk
  ga_y7fsk3rfkczz -->|"uses"| ga_tknkfh2dvxdi
  ga_zhffiu4av7ew -->|"uses"| ga_y7fsk3rfkczz
```

As of Slatebox/slateboxjs @ 8c26f63.

Workshops and darkroom: Code in src/workshops and src/workshops/darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Puzzle by CRUIZY GRAPHIC, grid by Leman Kwok, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Learning boards**: Provides the learning workshop boards, their hooks, models, axes and layer animations.
- **Board model and quizzes**: Defines board specifications and models for offline handoff, startup workshops and quizzes.
- **Hiring plan**: Handles calendars, hiring and launch plans, numbers, plans and runway calculations.
- **Boards and darkroom**: Collects the main boards including moon gallery, native map, release plan, fit lanes and the darkroom.
- **Native**: Controls board appearance, chrome, layers, drop cues and map paths for the native surface.
- **Nest**: Manages learning kinds, nesting, ordering, rules and samples used to arrange items on boards.
- **Editing and saves**: Implements editing behavior, behavior saves, the catalog and naming for board items.
- **Controls and headers**: Provides lane headers, controls, rule controls and studio look styling.
- **Dragology candidates**: Draws boards, generates dragology candidates and mounts board components.
- **Grid geometry**: Defines grid layout, geometry and QR code generation for board placement.
- **Kinds and pipeline**: Defines item kinds, budgets and pipelines that classify and process workshop content.
- **Listening room**: Runs the listening room board with its audio handling and room logic.

## Drill into

- [Boards and darkroom modules](../modules/boards-and-darkroom.md): Collects the main boards including moon gallery, native map, release plan, fit lanes and the darkroom.
