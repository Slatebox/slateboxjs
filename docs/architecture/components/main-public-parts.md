<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Main public parts

# Main public parts: components

Holds the code in the main folders.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid main parts<br>9 components"]
  ga_b25uzq3cxcx4["View and stage<br>7 components"]
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_gyrbw54soqng["Design parts<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Main public parts"]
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
  ga_wacdoyqydfut[/"Operations main parts<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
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

As of Slatebox/slateboxjs @ 4445e94.

Main public parts: Holds the code in the main folders. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, grid by Leman Kwok, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Slate**: Provides the public canvas entry point with compatibility facade, animations, filters and view invocation.
- **Camera and navigation**: Handles the editor core, node connectors, drag policy, font loading, images and line ends.
- **Camera and layout**: Manages camera, card appearance, comments, grids, ink tooling and layout.
- **Collaboration rooms**: Implements collaborative rooms, room tokens, slate deltas, undo and redo synchronization.
- **Main parts**: Implements artwork drawing, context menus, media notes, presentation and shared definitions.
- **Export**: Handles exporting slates, media input, faces, fonts, export modes and shape filtering.
- **Shapes and geometry**: Registers shapes, path geometry, line layers and shared registries for previews.
- **Turning and resizing**: Handles resizing, rotating, alignment guides and knob interactions for objects.
- **Notes and packages**: Provides artwork, slate and type packages plus extra note handling.
- **Group selection**: Manages multi-selection, secondary press and group rotation.
- **Legacy formats**: Supports legacy sheets, held pictures and legacy SVG loading.
- **Agent presence**: Shows collaborator agent presence, suggestions and note positioning.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles the editor core, node connectors, drag policy, font loading, images and line ends.
