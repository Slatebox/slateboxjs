<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshop areas

# Workshop areas: components

It holds the code for workshops and the darkroom area of the engine.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshop areas"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_cvc5wm4prdjl["Native"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_imvvmuue2ooy["Grid and kinds"]
    ga_misgqtms2y7z["Fit lanes<br>3 modules"]
    ga_ngo7kwexoqfe["Darkroom"]
    ga_ntanancgzntf["Nest"]
    ga_qjmaqojdtdog["Model"]
    ga_smf6kvjobjfv["Gallery and maps"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_cvc5wm4prdjl
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe <-->|"uses"| ga_misgqtms2y7z
  ga_2clow4m6vawe -->|"uses"| ga_qjmaqojdtdog
  ga_g6tkcmwkb7zq -->|"uses"| ga_misgqtms2y7z
  ga_imvvmuue2ooy -->|"uses"| ga_2clow4m6vawe
  ga_imvvmuue2ooy -->|"uses"| ga_qjmaqojdtdog
  ga_misgqtms2y7z -->|"uses"| ga_cvc5wm4prdjl
  ga_misgqtms2y7z <-->|"uses"| ga_qjmaqojdtdog
  ga_misgqtms2y7z -->|"uses"| ga_tknkfh2dvxdi
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_qjmaqojdtdog -->|"uses"| ga_tknkfh2dvxdi
  ga_smf6kvjobjfv -->|"uses"| ga_qjmaqojdtdog
```

As of Slatebox/slateboxjs @ 60404a0.

Workshop areas: It holds the code for workshops and the darkroom area of the engine. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Fit lanes**: Learning boards, axes, layer animation, hooks and learning models.
- **Model**: Workshop board models, board specs, quiz and offline handoff logic.
- **Hiring plan**: Calendar, hiring and launch plans plus numbers and runway calculations.
- **Gallery and maps**: Moon gallery, native map and release boards with fit-lane layout.
- **Darkroom**: Focus darkroom board and its model.
- **Native**: Native map appearance, board chrome and layers, and drop cues.
- **Nest**: Nesting, ordering, rules, kinds and sample data for workshops.
- **Edits and catalog**: Editing behavior, saves, catalog entries and names.
- **Dragology candidates**: Board drawing, drag candidates and board mounting.
- **Grid and kinds**: Grid geometry and QR codes plus budgets, kinds and pipeline.
- **Listening room**: Listening room board, audio and room logic.
- **Rule controls**: Controls, lane headers and rule control widgets.

## Drill into

- [Fit lanes modules](../modules/fit-lanes.md): Learning boards, axes, layer animation, hooks and learning models.
