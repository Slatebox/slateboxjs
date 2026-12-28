<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

Holds the code for workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board parts<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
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
  ga_tknkfh2dvxdi["Main public parts<br>12 components"]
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

As of Slatebox/slateboxjs @ 4445e94.

Workshops and darkroom: Holds the code for workshops and the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learn**: Provides the learning workshop boards with their model, hooks, axes, scales and layer animation.
- **Model**: Defines the core workshop model, board specifications and quiz, plus the offline handoff and startup workshop boards.
- **Hiring plan**: Calculates hiring and launch plans with calendar, numbers, plans and runway logic.
- **Fit lanes**: Contains the fit lanes logic and gallery, map, release and darkroom boards behind the workshops index.
- **Native**: Handles native board appearance, chrome and layers, drop cues and map paths.
- **Nest**: Manages nesting, ordering, rules, samples and learning kinds for workshop structures.
- **Edits and catalog**: Supports editing behavior and saves, the catalog and naming of workshop items.
- **Dragology candidates**: Provides board drawing and mounting together with dragology candidate handling.
- **Grid**: Defines grid geometry and grid QR code generation.
- **Kinds**: Declares workshop kinds with their budget and pipeline definitions.
- **Listening room**: Implements the listening room board with its room state and audio handling.
- **Rule controls**: Provides rule controls and lane headers for configuring workshop rules.

## Drill into

- [Fit lanes modules](../modules/fit-lanes.md): Contains the fit lanes logic and gallery, map, release and darkroom boards behind the workshops index.
