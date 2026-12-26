<!-- Kept by Slatebox (Living architecture) from the slates of "Drawing canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Drawing canvas engine](../README.md) › [Containers](../containers.md) › Workshop tools

# Workshop tools: components

Contains the code for workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Whiteboard pages<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop tools"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_4gzdw6obyxuj["Grid"]
    ga_cvc5wm4prdjl["Native"]
    ga_g6tkcmwkb7zq["Planning boards"]
    ga_geepfseongy7["Kinds"]
    ga_ijwcafpndayv["Rules and kinds"]
    ga_myefcw4z4juf["Learn"]
    ga_qjmaqojdtdog["Model"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards<br>6 modules"]
  end
  ga_tknkfh2dvxdi["Main public interface<br>9 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_cvc5wm4prdjl
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe -->|"uses"| ga_qjmaqojdtdog
  ga_g6tkcmwkb7zq -->|"uses"| ga_qjmaqojdtdog
  ga_g6tkcmwkb7zq -->|"uses"| ga_zby7oqqr74gq
  ga_geepfseongy7 -->|"uses"| ga_2clow4m6vawe
  ga_ijwcafpndayv -->|"uses"| ga_2clow4m6vawe
  ga_myefcw4z4juf <-->|"uses"| ga_qjmaqojdtdog
  ga_myefcw4z4juf -->|"uses"| ga_zby7oqqr74gq
  ga_qjmaqojdtdog -->|"uses"| ga_tknkfh2dvxdi
  ga_qjmaqojdtdog <-->|"uses"| ga_zby7oqqr74gq
  ga_wvvdmjty6osl -->|"uses"| ga_zby7oqqr74gq
  ga_zby7oqqr74gq -->|"uses"| ga_cvc5wm4prdjl
  ga_zby7oqqr74gq -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ 064df04.

Workshop tools: Contains the code for workshops and the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learn**: Handles learning boards, hooks, models, axes and layer animations for workshop lessons.
- **Model**: Defines board specifications, the overall model, offline handoff logic and quizzes.
- **Planning boards**: Provides calendars, hiring and launch plans, planning numbers and runway calculations.
- **Workshop boards**: Collects gallery, map, release and darkroom boards with fit-lane layout and the workshops entry point.
- **Native**: Manages appearance, board chrome and layers, drop cues and map paths for native-style boards.
- **Rules and kinds**: Contains nesting logic, learning kinds, ordering, rules and sample data for nested workshops.
- **Edits and catalog**: Supports board behavior and saved edits, cataloging and naming for editable boards.
- **Dragology candidates**: Handles board drawing, dragology candidates and mounting drag interactions.
- **Grid**: Provides grid layout, geometry and QR generation utilities.
- **Kinds**: Defines budget, pipeline and kind definitions used across workshops.
- **Listening room**: Implements the listening room board with its audio and room logic.
- **Rule controls**: Provides controls, lane headers and rule controls for board rules.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Collects gallery, map, release and darkroom boards with fit-lane layout and the workshops entry point.
