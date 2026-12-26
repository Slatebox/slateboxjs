<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public code

# Public code: components

It holds the main public code.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid code<br>8 components"]
  ga_b25uzq3cxcx4["View and stage code<br>10 components"]
  ga_bhvgocob3vqf[/"Key shape code<br>5 components"/]
  ga_gyrbw54soqng["Design code<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public code"]
    ga_2atpvudvro7d["Canvas and rendering"]
    ga_5zvb7hgtfhwp["Media and presentation"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_dvnkr6qgfbv6["Shapes and paths"]
    ga_ejwvb6prdjji["Notes and packages"]
    ga_gkodi3z754dc["View and layout"]
    ga_nhln7neebuq6["Export and media"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_qq6ubiffnvhz["Agent presence"]
    ga_rx63zu4erbpp["Legacy formats"]
    ga_rxax7wbptp4o["Resize and rotate"]
    ga_rxmhy452cgea("Group and selection")
  end
  ga_wacdoyqydfut[/"Operations code<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom code<br>12 components"]
  ga_2atpvudvro7d -->|"uses"| ga_gkodi3z754dc
  ga_4aclbwwbnkjs -->|"uses"| ga_dvnkr6qgfbv6
  ga_7rmgfsb7x7ue <-->|"uses"| ga_2atpvudvro7d
  ga_7rmgfsb7x7ue -->|"uses"| ga_5zvb7hgtfhwp
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_ejwvb6prdjji
  ga_7rmgfsb7x7ue -->|"uses"| ga_gkodi3z754dc
  ga_7rmgfsb7x7ue -->|"uses"| ga_nhln7neebuq6
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue

  ga_nqf63rfmho2b ~~~ ga_qq6ubiffnvhz ~~~ ga_rx63zu4erbpp ~~~ ga_rxax7wbptp4o
```

As of Slatebox/slateboxjs @ 44b3873.

Public code: It holds the main public code. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, grid by Leman Kwok, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Canvas and rendering**: Provides the main canvas entry points, compatibility facade, animations, filters, and rendering helpers.
- **Camera and navigation**: Handles core editor behavior including connections, dragging, fonts, images, and line ends.
- **View and layout**: Manages camera movement, card appearance, comments, grid, ink tools, and layout.
- **Collaboration rooms**: Supports collaborative rooms, room tokens, slate deltas, and undo and redo across collaborators.
- **Media and presentation**: Provides artwork drawing, context menus, media notes, presentation mode, and shared definitions.
- **Export and media**: Exports slates in different modes and faces and imports media, fonts, and shapes.
- **Shapes and paths**: Defines shape and line registries, path geometry, and plugin previews for drawing shapes.
- **Resize and rotate**: Handles resizing, rotating, alignment guides, and rotation knobs for selected objects.
- **Notes and packages**: Manages artwork notes, slate and type packages, and extra note features.
- **Group and selection**: Supports multi-selection and rotating, transforming, and linking grouped objects.
- **Legacy formats**: Imports and renders older held pictures, sheets, and SVG formats for backwards compatibility.
- **Agent presence**: Shows collaborator agents, their presence text, suggestions, and positions on the slate.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles core editor behavior including connections, dragging, fonts, images, and line ends.
