<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS engine](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

Contains the main public code that other developers use.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Main core code<br>9 components"]
  ga_b25uzq3cxcx4["View and stage<br>7 components"]
  ga_bhvgocob3vqf[/"Shapes and keys<br>5 components"/]
  ga_gyrbw54soqng("Design tools<br>5 components")
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation"]
    ga_f5qobcycdbce["Camera"]
    ga_g7em2gfarxnk["Turning and resizing"]
    ga_hj42oi5pcir6("Undo redo history")
    ga_iojqxzojnma2["Export"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_puiwmrx376a3["Main parts"]
    ga_qq6ubiffnvhz["Agent presence"]
    ga_rg47xynd5g2b["Shapes and geometry"]
    ga_rx63zu4erbpp["Legacy formats"]
    ga_swckpgloxjvo("Group selection")
    ga_upoy2uvylfa2["Slate"]
  end
  ga_wacdoyqydfut[/"Core operations<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>11 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_f5qobcycdbce
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_puiwmrx376a3
  ga_7rmgfsb7x7ue -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_rx63zu4erbpp
  ga_7rmgfsb7x7ue <-->|"uses"| ga_upoy2uvylfa2
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_nqf63rfmho2b -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 71e9c4a.

Public interface: Contains the main public code that other developers use. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Slate**: Core canvas and rendering infrastructure for the slate editor.
- **Camera and navigation**: Editor node model with dragging, fonts, images, connectors and line ends.
- **Camera**: Camera, view layout, grid, card look, comments and ink tools for navigating the canvas.
- **Collaboration rooms**: Real-time collaboration room, room tokens and lazy or prefetched room links.
- **Legacy formats**: Legacy SVG import, sheets and slate package handling for older artwork.
- **Main parts**: Main editor assembly, presentation, context menu, media notes and scoped definitions.
- **Export**: Exporting artwork and media input with faces, fonts, modes and shape filters.
- **Shapes and geometry**: Shape and path geometry registry with shared registries, line layers and plug previews.
- **Turning and resizing**: Resize, rotate and turning controls with knobs and alignment guides.
- **Undo redo history**: Undo and redo history with slate deltas, host steps, own steps and pointers.
- **Group selection**: Multi-selection and group rotation handling with secondary press.
- **Agent presence**: Agent presence, suggestions and note positioning for collaborative assistance.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Editor node model with dragging, fonts, images, connectors and line ends.
