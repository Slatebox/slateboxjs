<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

Holds the public code that others can use.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Core foundation<br>9 components"]
  ga_b25uzq3cxcx4["View display<br>7 components"]
  ga_bhvgocob3vqf[/"Shape handling<br>5 components"/]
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
  ga_wacdoyqydfut[/"Core actions<br>5 components"/]
  ga_yzfai3hcxpxl["Workshop areas<br>12 components"]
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

As of Slatebox/slateboxjs @ e51b6aa.

Public interface: Holds the public code that others can use. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Slate**: Provides the canvas entry points and basic rendering, animation and interaction plumbing for the slate.
- **Camera and navigation**: Defines editing nodes, connectors, fonts, images and line ends used by shapes on the slate.
- **Camera**: Controls camera movement, grids, cards and layout tools for arranging content on the slate.
- **Collaboration rooms**: Connects the slate to shared collaboration rooms and manages room tokens and links.
- **Legacy formats**: Imports and handles legacy SVG artwork and older slate packages.
- **Main parts**: Handles artwork drawing, context menus, media notes and presentation of slate content.
- **Export**: Exports slate content and media in different formats, faces, fonts and modes.
- **Shapes and geometry**: Registers shapes and computes their path geometry and line layers.
- **Turning and resizing**: Implements resizing, rotating, alignment guides and rotation knobs for objects.
- **Undo redo history**: Tracks slate deltas and host and own steps to provide undo and redo history.
- **Group selection**: Supports multi-selection and rotating and manipulating grouped objects together.
- **Agent presence**: Shows agent presence and suggestions and positions notes for collaborative editing.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Defines editing nodes, connectors, fonts, images and line ends used by shapes on the slate.
