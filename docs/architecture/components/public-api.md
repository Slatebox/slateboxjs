<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public API

# Public API: components

Holds the main public code.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid core<br>8 components"]
  ga_b25uzq3cxcx4["View and stage<br>10 components"]
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_gyrbw54soqng["Design<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public API"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_akgn2ib6tmlx["Notes and presentation"]
    ga_dvnkr6qgfbv6["Shapes and paths"]
    ga_gkodi3z754dc["View and layout"]
    ga_iwgq2uzw6rwh["Public API and legacy"]
    ga_j4a32ecfcrpc["Canvas rendering"]
    ga_lb3t63pjyom2("Editor core")
    ga_nhln7neebuq6["Export and media"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_qq6ubiffnvhz["Agent presence"]
  end
  ga_wacdoyqydfut[/"Operations core<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>9 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_dvnkr6qgfbv6
  ga_7rmgfsb7x7ue <-->|"uses"| ga_akgn2ib6tmlx
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue <-->|"uses"| ga_j4a32ecfcrpc
  ga_7rmgfsb7x7ue <-->|"uses"| ga_lb3t63pjyom2
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_gyrbw54soqng -->|"uses"| ga_7rmgfsb7x7ue
  ga_iwgq2uzw6rwh -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 9ea819b.

Public API: Holds the main public code. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, grid by Leman Kwok, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public API and legacy**: Provides the public entry points, canvas export, compatibility facade, and legacy sheet and picture support.
- **Canvas rendering**: Handles canvas rendering, animations, bird's-eye view, filters, and tool invocation.
- **Editor core**: Contains the core editor, connectors, drag handling, font and image loading, and line ends.
- **View and layout**: Manages camera, card appearance, comments, grid, ink tool, and overall layout.
- **Collaboration rooms**: Implements collaborative rooms, room tokens, slate deltas, undo/redo, and room links.
- **Export and media**: Handles exporting slates, media input, export faces, fonts, modes, and shape filtering.
- **Shapes and paths**: Provides path geometry, the shape registry, line layers, previews, and shared registries.
- **Camera and navigation**: Handles resizing, rotating, alignment guides, rotation knobs, group rotation, and multi-selection.
- **Notes and presentation**: Supports artwork drawing, context menus, media notes, presentation, packages, and main composition.
- **Agent presence**: Tracks agent presence, suggestions, presence text, and note positioning for multi-agent work.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles resizing, rotating, alignment guides, rotation knobs, group rotation, and multi-selection.
