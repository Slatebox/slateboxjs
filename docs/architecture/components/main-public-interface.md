<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Main public interface

# Main public interface: components

It contains the code in src and src/core for the main public interface.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid foundation<br>8 components"]
  ga_b25uzq3cxcx4["Display and stage<br>10 components"]
  ga_bhvgocob3vqf[/"Keys and shape handling<br>5 components"/]
  ga_gyrbw54soqng["Design elements<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Main public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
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
  ga_wacdoyqydfut[/"Core operations<br>5 components"/]
  ga_yzfai3hcxpxl["Workshop areas<br>12 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_ejwvb6prdjji
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_puiwmrx376a3
  ga_7rmgfsb7x7ue <-->|"uses"| ga_upoy2uvylfa2
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_7rmgfsb7x7ue -->|"uses"| ga_zlfqucnen3p5
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue

  ga_g7em2gfarxnk ~~~ ga_nqf63rfmho2b ~~~ ga_qq6ubiffnvhz ~~~ ga_rx63zu4erbpp
```

As of Slatebox/slateboxjs @ 90aa96e.

Main public interface: It contains the code in src and src/core for the main public interface. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, grid by Leman Kwok, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Slate**: Provides the public canvas entry points, compatibility facade, animations, filters, and bird's-eye view.
- **Camera and navigation**: Implements the core editor, connectors, dragging, fonts, images, and line ends.
- **Camera and layout**: Handles camera, grid and layout, card appearance, comments, and the ink drawing tool.
- **Collaboration rooms**: Manages collaborative rooms, room tokens, slate deltas, and undo-redo synchronization.
- **Main parts**: Builds main slate parts, artwork drawing, context menus, media notes, and presentations.
- **Export**: Exports slates in multiple modes with faces, fonts, shape filtering, and media input handling.
- **Shapes and geometry**: Registers shapes and lines, shared registries, path geometry, and plug previews.
- **Turning and resizing**: Supports resizing, rotating, turning controls, alignment guides, and rotation knobs.
- **Notes and packages**: Stores artwork and notes as packages with type definitions and lazy-loaded extras.
- **Group selection**: Handles multi-selection, secondary press, and rotating grouped elements.
- **Legacy formats**: Keeps backward-compatible legacy sheets, held pictures, and legacy SVG handling.
- **Agent presence**: Shows agent presence and suggestions and positions notes for agents.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Implements the core editor, connectors, dragging, fonts, images, and line ends.
