<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

Contains the main code that other code can use from the outside.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid foundation<br>8 components"]
  ga_b25uzq3cxcx4["View and stage<br>10 components"]
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_gyrbw54soqng["Design<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation"]
    ga_ejwvb6prdjji["Notes and packages"]
    ga_g7em2gfarxnk["Turning and resizing"]
    ga_iojqxzojnma2["Export"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_puiwmrx376a3["Main parts"]
    ga_qq6ubiffnvhz["Agent presence"]
    ga_rg47xynd5g2b["Shapes and geometry"]
    ga_rx63zu4erbpp["Legacy formats"]
    ga_swckpgloxjvo("Group selection")
    ga_upoy2uvylfa2["Slate"]
    ga_zlfqucnen3p5["Camera and layout"]
  end
  ga_wacdoyqydfut[/"Main operations<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>11 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_ejwvb6prdjji
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_puiwmrx376a3
  ga_7rmgfsb7x7ue -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue <-->|"uses"| ga_upoy2uvylfa2
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_7rmgfsb7x7ue -->|"uses"| ga_zlfqucnen3p5
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue

  ga_g7em2gfarxnk ~~~ ga_nqf63rfmho2b ~~~ ga_qq6ubiffnvhz ~~~ ga_rx63zu4erbpp
```

As of Slatebox/slateboxjs @ f8d19de.

Public interface: Contains the main code that other code can use from the outside. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, grid by Leman Kwok, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Slate**: Provides the core slate canvas, compatibility facade, animations, filters and invocation handling.
- **Camera and navigation**: Handles node editing, connectors, drag policies, fonts, images and line ends.
- **Camera and layout**: Manages camera view, card layout, grid, ink tool and comments display.
- **Collaboration rooms**: Provides real-time collaboration rooms, room tokens, slate deltas and undo/redo.
- **Main parts**: Builds main artwork drawing, context menus, media notes, presentation and definitions.
- **Export**: Exports slates and media with font, mode and shape-filter handling.
- **Shapes and geometry**: Registers shapes, path geometry, line layers and shared drawing registries.
- **Turning and resizing**: Handles resizing, rotating, turn knobs and alignment guides.
- **Notes and packages**: Provides artwork, slate and type packages and extra note features.
- **Group selection**: Manages multi-selection, group rotation and secondary press interactions.
- **Legacy formats**: Supports legacy sheets, held pictures and legacy SVG handling.
- **Agent presence**: Shows agent presence and suggestions and tracks note positions.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles node editing, connectors, drag policies, fonts, images and line ends.
