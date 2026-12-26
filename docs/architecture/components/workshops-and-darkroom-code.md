<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom code

# Workshops and darkroom code: components

It holds the code for workshops and darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board code<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom code"]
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
  ga_tknkfh2dvxdi["Public code<br>12 components"]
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

As of Slatebox/slateboxjs @ 44b3873.

Workshops and darkroom code: It holds the code for workshops and darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learn**: Provides learning boards with axes, layer animation, hooks and models for workshop learning activities.
- **Model**: Defines board specs and data models for offline handoff, startup workshop boards and quizzes.
- **Planning boards**: Handles calendars, hiring and launch plans, numbers and runway calculations for staffing planning.
- **Workshop boards**: Contains moon gallery, native map and release plan boards plus the darkroom with fit lanes and entry.
- **Native**: Manages appearance, board chrome and layers, drop cues and map paths for native board presentation.
- **Rules and kinds**: Organizes workshop content through learning kinds, nesting, ordering, rules and samples.
- **Edits and catalog**: Handles editing behavior, saves, catalog entries, edits and names for workshop content.
- **Dragology candidates**: Provides board drawing and dragology candidate mounting for drag interactions on boards.
- **Grid**: Provides grid, grid geometry and grid QR code generation for board layout and sharing.
- **Kinds**: Defines budget, kinds and pipeline classifications that describe workshop items and their flow.
- **Listening room**: Provides the listening room board and audio handling for shared listening sessions.
- **Rule controls**: Provides rule controls and lane headers for configuring workshop rules.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Contains moon gallery, native map and release plan boards plus the darkroom with fit lanes and entry.
