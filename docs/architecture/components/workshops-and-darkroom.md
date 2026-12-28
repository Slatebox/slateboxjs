<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

It holds the code for workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_ch26yeaaue3o["Types and budget"]
    ga_cvc5wm4prdjl["Native"]
    ga_fo4jww33vnfk["Learning boards"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_kkkawzysg3ft["Grid and QR"]
    ga_misgqtms2y7z["Fit lanes<br>6 modules"]
    ga_ntanancgzntf["Nest"]
    ga_qjmaqojdtdog["Model"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening room"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_cvc5wm4prdjl
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe -->|"uses"| ga_qjmaqojdtdog
  ga_fo4jww33vnfk <-->|"uses"| ga_qjmaqojdtdog
  ga_g6tkcmwkb7zq -->|"uses"| ga_misgqtms2y7z
  ga_g6tkcmwkb7zq -->|"uses"| ga_qjmaqojdtdog
  ga_misgqtms2y7z -->|"uses"| ga_cvc5wm4prdjl
  ga_misgqtms2y7z <-->|"uses"| ga_fo4jww33vnfk
  ga_misgqtms2y7z <-->|"uses"| ga_qjmaqojdtdog
  ga_misgqtms2y7z -->|"uses"| ga_tknkfh2dvxdi
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_qjmaqojdtdog -->|"uses"| ga_tknkfh2dvxdi
  ga_wvvdmjty6osl -->|"uses"| ga_misgqtms2y7z
```

As of Slatebox/slateboxjs @ 3c1b1b1.

Workshops and darkroom: It holds the code for workshops and the darkroom. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learning boards**: Provides the learning-board data model, hooks and animated axes used to render workshop boards.
- **Model**: Defines core board specifications, the workshop model, quiz logic and offline handoff for startup boards.
- **Hiring plan**: Contains calendars, hiring and launch plans, numeric helpers and runway calculations for planning.
- **Fit lanes**: Renders gallery, map, release and darkroom board surfaces, fits content into lanes and provides the workshop entry point.
- **Native**: Handles native appearance, board chrome and layers, drop cues and map paths for board presentation.
- **Nest**: Manages nesting, ordering, rules, samples and the kinds used by learning boards.
- **Edits and catalog**: Supports editing behavior and saves, the board catalog and naming.
- **Dragology candidates**: Draws boards and identifies drag candidates before mounting them on the board.
- **Grid and QR**: Provides grid geometry and QR code support for board layouts.
- **Types and budget**: Defines board kinds, budget handling and the content pipeline.
- **Listening room**: Implements the listening-room board and its audio playback.
- **Rule controls**: Provides controls and lane headers for board rules.

## Drill into

- [Fit lanes modules](../modules/fit-lanes.md): Renders gallery, map, release and darkroom board surfaces, fits content into lanes and provides the workshop entry point.
