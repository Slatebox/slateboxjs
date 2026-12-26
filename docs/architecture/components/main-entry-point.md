<!-- Kept by Slatebox (Living architecture) from the slates of "Team whiteboard engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Team whiteboard engine](../README.md) › [Containers](../containers.md) › Main entry point

# Main entry point: components

It provides the main public code that others use to work with the system.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Core foundation<br>8 components"]
  ga_b25uzq3cxcx4["Display and stage<br>10 components"]
  ga_bhvgocob3vqf[/"Shape and key handling<br>5 components"/]
  ga_gyrbw54soqng("Design tools<br>5 components")
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Main entry point"]
    ga_2lzpe5o2ld2x["Notes and document parts"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_d27723nhcz54["Public entry and canvas"]
    ga_eth2ginqxwpj["Canvas and view"]
    ga_nhln7neebuq6["Export and media"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_psfn3sv5enca["Drawing and artwork"]
    ga_rg47xynd5g2b["Shapes and geometry"]
    ga_rx63zu4erbpp["Legacy formats"]
  end
  ga_wacdoyqydfut[/"Main actions<br>5 components"/]
  ga_yzfai3hcxpxl["Workshop areas<br>12 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_2lzpe5o2ld2x
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue <-->|"uses"| ga_d27723nhcz54
  ga_7rmgfsb7x7ue <-->|"uses"| ga_eth2ginqxwpj
  ga_7rmgfsb7x7ue -->|"uses"| ga_nhln7neebuq6
  ga_7rmgfsb7x7ue -->|"uses"| ga_psfn3sv5enca
  ga_7rmgfsb7x7ue -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_gyrbw54soqng -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ fa01a13.

Main entry point: It provides the main public code that others use to work with the system. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, hierarchy by Stephen Copinger, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public entry and canvas**: Provides the public canvas entry point, compatibility facade and shared utilities for using Slatebox.
- **Canvas and view**: Handles camera, grid, card layout and presentation view for navigating and arranging the canvas.
- **Collaboration rooms**: Powers real-time collaborative rooms, agent presence and suggestions, and sync deltas.
- **Drawing and artwork**: Implements ink drawing, artwork rendering and image and media notes on the canvas.
- **Shapes and geometry**: Defines shape and line geometry, registries for shapes and plugs, and line layers and ends.
- **Camera and navigation**: Provides editor interactions, connectors, drag policy, multi-selection and resize and rotate controls.
- **Export and media**: Exports the slate in different modes and faces and loads fonts needed for rendering.
- **Notes and document parts**: Assembles note packages, main document parts, definitions and context menus.
- **Legacy formats**: Contains legacy sheets, SVG and picture handling kept for older documents.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Provides editor interactions, connectors, drag policy, multi-selection and resize and rotate controls.
