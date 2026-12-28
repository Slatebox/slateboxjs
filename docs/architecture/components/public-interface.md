<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

It holds the code for the main public interface.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Main engine<br>9 components"]
  ga_b25uzq3cxcx4["View and stage<br>7 components"]
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_gyrbw54soqng("Design tools<br>5 components")
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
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
  ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_f5qobcycdbce
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_puiwmrx376a3
  ga_7rmgfsb7x7ue -->|"uses"| ga_rx63zu4erbpp
  ga_7rmgfsb7x7ue <-->|"uses"| ga_upoy2uvylfa2
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_nqf63rfmho2b -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_upoy2uvylfa2 -->|"uses"| ga_f5qobcycdbce
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 3c1b1b1.

Public interface: It holds the code for the main public interface. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Slate**: Provides the core slate canvas, public entry points, compatibility facade, animations, filtering, invocation and birds-eye view.
- **Camera and navigation**: Handles node editing with connectors, drag policy, fonts, images, line ends and the editor core.
- **Camera**: Manages camera movement, card appearance, comments, grids, ink tools and layout.
- **Collaboration rooms**: Supports collaborative rooms with room tokens and lazy or prefetched room links.
- **Legacy formats**: Loads and maintains legacy artwork, slate packages, held pictures and legacy sheets and SVG content.
- **Main parts**: Builds main slate parts including artwork drawing, context menus, media notes, presentation and definition scopes.
- **Export**: Exports slates and media input across faces, fonts, modes and shape filtering.
- **Shapes and geometry**: Registers shapes and lines with path geometry, line layers, plug previews and shared registries.
- **Turning and resizing**: Handles resizing and rotating shapes with knobs, align guides and lazy turning logic.
- **Undo redo history**: Records and replays edits as deltas and host or own steps with pointer tracking for undo and redo.
- **Group selection**: Manages multi-selection and group rotation including lazy and linked rotation and secondary presses.
- **Agent presence**: Tracks agent presence and suggestions including presence text and note positioning.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles node editing with connectors, drag policy, fonts, images, line ends and the editor core.
