<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public entry point

# Public entry point: components

Provides the main public entry point for using the canvas engine.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid core code<br>8 components"]
  ga_b25uzq3cxcx4["View and stage<br>10 components"]
  ga_bhvgocob3vqf[/"Shapes and key handling<br>5 components"/]
  ga_gyrbw54soqng["Design features<br>5 components"]
  ga_s577qz22elfp["Developers building on it"]
  subgraph ga_ttqownbdrpnz["Public entry point"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_be2tdd3dqxbb["Public API"]
    ga_ejwvb6prdjji["Notes and packages"]
    ga_g7em2gfarxnk["Turning and resizing"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_qq6ubiffnvhz["Agent presence"]
    ga_rg47xynd5g2b["Shapes and geometry"]
    ga_rx63zu4erbpp["Legacy formats"]
    ga_swckpgloxjvo("Group selection")
    ga_vtq67fifdjrg("Editing tools")
    ga_zlfqucnen3p5["Camera and layout"]
  end
  ga_wacdoyqydfut[/"Core operations<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue <-->|"uses"| ga_be2tdd3dqxbb
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_ejwvb6prdjji
  ga_7rmgfsb7x7ue <-->|"uses"| ga_vtq67fifdjrg
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_7rmgfsb7x7ue -->|"uses"| ga_zlfqucnen3p5
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_be2tdd3dqxbb -->|"uses"| ga_zlfqucnen3p5
  ga_gyrbw54soqng -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue

  ga_g7em2gfarxnk ~~~ ga_nqf63rfmho2b ~~~ ga_qq6ubiffnvhz ~~~ ga_rx63zu4erbpp
```

As of Slatebox/slateboxjs @ cfd7517.

Public entry point: Provides the main public entry point for using the canvas engine. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, grid by Leman Kwok, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public API**: Provides the public entry points and core invocation, definitions and visual effects for the slate canvas.
- **Camera and layout**: Controls the camera, bird's-eye view, grid, card look, layout and presentation display.
- **Editing tools**: Handles the editor, ink tool, dragging, connectors, line ends, artwork drawing and context menus.
- **Collaboration rooms**: Manages collaborative rooms, room tokens, slate deltas, room links and undo or redo synchronization.
- **Camera and navigation**: Imports images and fonts and exports slates with faces, modes and shape filtering.
- **Shapes and geometry**: Registers shapes, path geometry, lines, plug previews and shared registries.
- **Turning and resizing**: Handles resizing, rotating, rotation knobs, knob basics and alignment guides.
- **Notes and packages**: Stores artwork, media notes and comments in slate and type packages with extra note features.
- **Group selection**: Manages multi-selection, secondary press and group rotation and its links.
- **Legacy formats**: Keeps backward compatibility for legacy sheets, held pictures and legacy SVG handling.
- **Agent presence**: Shows agent presence, presence text, suggestions and note positioning in the slate.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Imports images and fonts and exports slates with faces, modes and shape filtering.
