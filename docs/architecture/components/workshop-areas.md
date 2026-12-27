<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshop areas

# Workshop areas: components

It contains the code for workshops and the darkroom in src/workshops and src/workshops/darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop areas"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_4gzdw6obyxuj["Grid"]
    ga_cvc5wm4prdjl["Native"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_geepfseongy7["Kinds"]
    ga_misgqtms2y7z["Fit lanes<br>6 modules"]
    ga_myefcw4z4juf["Learn"]
    ga_ntanancgzntf["Nest"]
    ga_qjmaqojdtdog["Model"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
  end
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_cvc5wm4prdjl
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe -->|"uses"| ga_qjmaqojdtdog
  ga_g6tkcmwkb7zq -->|"uses"| ga_misgqtms2y7z
  ga_g6tkcmwkb7zq -->|"uses"| ga_qjmaqojdtdog
  ga_geepfseongy7 -->|"uses"| ga_2clow4m6vawe
  ga_misgqtms2y7z -->|"uses"| ga_cvc5wm4prdjl
  ga_misgqtms2y7z <-->|"uses"| ga_myefcw4z4juf
  ga_misgqtms2y7z <-->|"uses"| ga_qjmaqojdtdog
  ga_misgqtms2y7z -->|"uses"| ga_tknkfh2dvxdi
  ga_myefcw4z4juf -->|"uses"| ga_qjmaqojdtdog
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_qjmaqojdtdog -->|"uses"| ga_tknkfh2dvxdi
  ga_wvvdmjty6osl -->|"uses"| ga_misgqtms2y7z
```

As of Slatebox/slateboxjs @ 90aa96e.

Workshop areas: It contains the code for workshops and the darkroom in src/workshops and src/workshops/darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learn**: Handles learning boards, hooks and models with axis scaling and layer animation for workshop exercises.
- **Model**: Defines board specs and core data models including offline handoff and quiz logic.
- **Hiring plan**: Provides calendar, numbers, plans and runway calculations for hiring and launch planning.
- **Fit lanes**: Renders moon gallery, native map and release plan boards with fit lanes layout and the darkroom view.
- **Native**: Provides native appearance, board chrome, board layers, drop cues and map paths.
- **Nest**: Contains nesting, ordering, rules and sample data helpers for workshop boards.
- **Edits and catalog**: Supports editing behavior, saves, catalog entries and naming for boards.
- **Dragology candidates**: Draws boards and mounts dragology candidate interactions.
- **Grid**: Handles grid geometry and QR code generation.
- **Kinds**: Defines budgets, kinds and pipeline classification.
- **Listening room**: Implements the listening room board and its audio playback.
- **Rule controls**: Provides rule controls and lane headers for board controls.

## Drill into

- [Fit lanes modules](../modules/fit-lanes.md): Renders moon gallery, native map and release plan boards with fit lanes layout and the darkroom view.
