<!-- Kept by Slatebox (Living architecture) from the slates of "Team whiteboard engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Team whiteboard engine](../README.md) › [Containers](../containers.md) › Workshop areas

# Workshop areas: components

It provides the code for workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board features<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop areas"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_4gzdw6obyxuj["Grid"]
    ga_cvc5wm4prdjl["Native"]
    ga_geepfseongy7["Kinds"]
    ga_ijwcafpndayv["Rules and kinds"]
    ga_myefcw4z4juf["Learn"]
    ga_ngo7kwexoqfe["Darkroom"]
    ga_qjmaqojdtdog["Model"]
    ga_smf6kvjobjfv["Gallery and maps"]
    ga_yedxgk436osc["Listening room"]
    ga_zby7oqqr74gq["Workshop boards<br>3 modules"]
    ga_zhe5fw74pv5h["Drawing and controls"]
  end
  ga_tknkfh2dvxdi["Main entry point<br>9 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2aff4q4ipipa -->|"uses"| ga_zby7oqqr74gq
  ga_2clow4m6vawe -->|"uses"| ga_qjmaqojdtdog
  ga_cvc5wm4prdjl -->|"uses"| ga_qjmaqojdtdog
  ga_cvc5wm4prdjl -->|"uses"| ga_tknkfh2dvxdi
  ga_geepfseongy7 -->|"uses"| ga_2clow4m6vawe
  ga_ijwcafpndayv -->|"uses"| ga_2clow4m6vawe
  ga_myefcw4z4juf <-->|"uses"| ga_qjmaqojdtdog
  ga_myefcw4z4juf -->|"uses"| ga_zby7oqqr74gq
  ga_qjmaqojdtdog -->|"uses"| ga_tknkfh2dvxdi
  ga_qjmaqojdtdog <-->|"uses"| ga_zby7oqqr74gq
  ga_smf6kvjobjfv -->|"uses"| ga_qjmaqojdtdog
  ga_zby7oqqr74gq -->|"uses"| ga_cvc5wm4prdjl
  ga_zhe5fw74pv5h -->|"uses"| ga_qjmaqojdtdog
```

As of Slatebox/slateboxjs @ fa01a13.

Workshop areas: It provides the code for workshops and the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learn**: Provides learning boards, hooks, models, axes, scales and layer animation for workshop lessons.
- **Model**: Defines workshop boards for offline handoff and startups along with board specs, core models and quizzes.
- **Workshop boards**: Handles calendars, hiring, launch and release plans, numbers, budgets and runway scheduling.
- **Gallery and maps**: Renders the moon gallery and native map surface, fits lanes into boards and exports the workshops entry point.
- **Darkroom**: Contains the focus darkroom board and its model for focused image review.
- **Native**: Controls board appearance, chrome and layers, drop cues and map paths.
- **Rules and kinds**: Manages learning kinds, nesting, ordering, rules and sample data.
- **Edits and catalog**: Handles edit behavior and saves, the catalog and naming.
- **Drawing and controls**: Provides board drawing, drag candidates and mounting, plus general and rule controls with lane headers.
- **Grid**: Defines grid layout and geometry and generates grid QR codes.
- **Kinds**: Defines item kinds, budgets and pipeline stages.
- **Listening room**: Runs the listening room board with its audio and room logic.

## Drill into

- [Workshop boards modules](../modules/workshop-boards.md): Handles calendars, hiring, launch and release plans, numbers, budgets and runway scheduling.
