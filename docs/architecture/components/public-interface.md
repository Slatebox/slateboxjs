<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

It holds the main public code in the engine that other code can use.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid main code<br>9 components"]
  ga_b25uzq3cxcx4["Display stage code<br>7 components"]
  ga_bhvgocob3vqf[/"Shape and key code<br>5 components"/]
  ga_gyrbw54soqng["Visual design<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_ejptc4xiltdj["Public API entry"]
    ga_eth2ginqxwpj["Canvas and view"]
    ga_g7em2gfarxnk["Turning and resizing"]
    ga_hj42oi5pcir6("Undo redo history")
    ga_iojqxzojnma2["Export"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_puiwmrx376a3["Main parts"]
    ga_qq6ubiffnvhz["Agent presence"]
    ga_rg47xynd5g2b["Shapes and geometry"]
    ga_rx63zu4erbpp["Legacy formats"]
    ga_swckpgloxjvo("Group selection")
  end
  ga_wacdoyqydfut[/"Main operations<br>5 components"/]
  ga_yzfai3hcxpxl["Workshop areas<br>12 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue <-->|"uses"| ga_eth2ginqxwpj
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_puiwmrx376a3
  ga_7rmgfsb7x7ue -->|"uses"| ga_rx63zu4erbpp
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_ejptc4xiltdj -->|"uses"| ga_7rmgfsb7x7ue
  ga_ejptc4xiltdj -->|"uses"| ga_eth2ginqxwpj
  ga_nqf63rfmho2b -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 60404a0.

Public interface: It holds the main public code in the engine that other code can use. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public API entry**: Exports the public API and compatibility facade for embedding the slate canvas.
- **Canvas and view**: Handles canvas animation, camera, grid and layout presentation.
- **Camera and navigation**: Provides the core editor, nodes, connectors, drag policy and drawing tools.
- **Collaboration rooms**: Manages real-time collaboration rooms, tokens and lazy room links.
- **Legacy formats**: Imports and preserves legacy SVG artwork and slate packages.
- **Main parts**: Assembles main slate parts, presentation, context menu and media notes.
- **Export**: Exports slates in multiple modes with faces, fonts and media inputs.
- **Shapes and geometry**: Registers shapes and paths and provides line geometry and previews.
- **Turning and resizing**: Handles resizing, rotating, turning knobs and alignment guides.
- **Undo redo history**: Records deltas and steps to undo and redo edits locally and from hosts.
- **Group selection**: Supports multi-selection and rotating groups of items together.
- **Agent presence**: Shows agent presence, suggestions and note positioning for collaborative editing.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Provides the core editor, nodes, connectors, drag policy and drawing tools.
