<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshop areas

# Workshop areas: components

Holds the code for workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop areas"]
    ga_2qooraai3ryo("Editing and controls<br>3 modules")
    ga_cvc5wm4prdjl["Native"]
    ga_fo4jww33vnfk["Learning boards"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_ngo7kwexoqfe["Darkroom"]
    ga_ntanancgzntf["Nest"]
    ga_pnlfugrbb63n["Grid geometry"]
    ga_v5vlxfssukob["Kinds and pipeline"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_y7fsk3rfkczz["Board model and quizzes"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_2qooraai3ryo
  ga_2aff4q4ipipa -->|"uses"| ga_y7fsk3rfkczz
  ga_2qooraai3ryo <-->|"uses"| ga_cvc5wm4prdjl
  ga_2qooraai3ryo <-->|"uses"| ga_fo4jww33vnfk
  ga_2qooraai3ryo -->|"uses"| ga_tknkfh2dvxdi
  ga_g6tkcmwkb7zq -->|"uses"| ga_2qooraai3ryo
  ga_g6tkcmwkb7zq -->|"uses"| ga_y7fsk3rfkczz
  ga_ntanancgzntf -->|"uses"| ga_2qooraai3ryo
  ga_y7fsk3rfkczz <-->|"uses"| ga_2qooraai3ryo
  ga_y7fsk3rfkczz <-->|"uses"| ga_fo4jww33vnfk
  ga_y7fsk3rfkczz -->|"uses"| ga_tknkfh2dvxdi
  ga_zby7oqqr74gq -->|"uses"| ga_y7fsk3rfkczz

  ga_ngo7kwexoqfe ~~~ ga_pnlfugrbb63n ~~~ ga_v5vlxfssukob ~~~ ga_wvvdmjty6osl
```

As of Slatebox/slateboxjs @ e51b6aa.

Workshop areas: Holds the code for workshops and the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Learning boards**: Provides learning boards, hooks and models with axis scaling and layer animation for interactive workshops.
- **Board model and quizzes**: Defines the core workshop board model and specifications, including offline handoff and quiz logic.
- **Hiring plan**: Calculates calendars, hiring and launch plans, numbers and runway for workshop planning.
- **Workshop boards**: Renders moon gallery, native map and release plan boards with fit lane layout and the workshop entry point.
- **Darkroom**: Provides the focus darkroom board and its model for focused darkroom work.
- **Native**: Handles board appearance, chrome, layering, drop cues and map paths for the native workshop surface.
- **Nest**: Defines nest rules, ordering, kinds and samples used to structure workshop content.
- **Editing and controls**: Manages edits, behavior and saves, catalog names, lane headers, rule controls and studio appearance.
- **Dragology candidates**: Supports board drawing, dragology candidates and mounting for interactive boards.
- **Grid geometry**: Provides grid layout, geometry and QR code support for workshop boards.
- **Kinds and pipeline**: Defines budget, kinds and pipeline used to classify and process workshop content.
- **Listening room**: Implements the listening room board with its audio and room logic.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Renders moon gallery, native map and release plan boards with fit lane layout and the workshop entry point.
- [Editing and controls modules](../modules/editing-and-controls.md): Manages edits, behavior and saves, catalog names, lane headers, rule controls and studio appearance.
