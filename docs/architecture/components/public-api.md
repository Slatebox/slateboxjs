<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public API

# Public API: components

Code in src and src/core.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid core<br>9 components"]
  ga_b25uzq3cxcx4["View and stage<br>7 components"]
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_gyrbw54soqng["Design<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public API"]
    ga_5g4qcqakqmry["Camera layout presentation"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_ejptc4xiltdj["Public API entry"]
    ga_fxmzh43nyjkz["Import export legacy<br>3 modules"]
    ga_hj42oi5pcir6("Undo redo history")
    ga_ibgq5txdc7bc["Collaboration and agents<br>3 modules"]
    ga_q6nh5v5qvojf("Core editing engine")
    ga_rg47xynd5g2b["Shapes and geometry"]
  end
  ga_wacdoyqydfut[/"Operations core<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue <-->|"uses"| ga_5g4qcqakqmry
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_fxmzh43nyjkz
  ga_7rmgfsb7x7ue <-->|"uses"| ga_ibgq5txdc7bc
  ga_7rmgfsb7x7ue <-->|"uses"| ga_q6nh5v5qvojf
  ga_7rmgfsb7x7ue -->|"uses"| ga_rg47xynd5g2b
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_ejptc4xiltdj -->|"uses"| ga_7rmgfsb7x7ue
  ga_gyrbw54soqng -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 8c26f63.

Public API: Code in src and src/core. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, grid by Leman Kwok, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public API entry**: Provides the package entry points, canvas facade, compatibility facade and shared utilities for consumers of the library.
- **Core editing engine**: Contains the main editor, invocation and context-menu handling, dragging policy, connectors, font loading and definition scoping.
- **Shapes and geometry**: Handles drawing artwork, shape and line registries, path geometry, ink tools, images and line ends used to render slate content.
- **Camera layout presentation**: Manages camera and bird's-eye views, grid and layout, card appearance, animations, filters and presentation display.
- **Camera and navigation**: Implements multi-selection, resizing and rotation handles, alignment guides, turning controls and pointer handling for manipulating objects.
- **Undo redo history**: Provides undo and redo support through slate deltas and host and own edit steps.
- **Collaboration and agents**: Supports real-time collaboration rooms and tokens, agent presence and suggestions, comments and media notes.
- **Import export legacy**: Handles exporting and media input, artwork packages and legacy SVG and sheets compatibility.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Implements multi-selection, resizing and rotation handles, alignment guides, turning controls and pointer handling for manipulating objects.
- [Collaboration and agents modules](../modules/collaboration-and-agents.md): Supports real-time collaboration rooms and tokens, agent presence and suggestions, comments and media notes.
- [Import export legacy modules](../modules/import-export-legacy.md): Handles exporting and media input, artwork packages and legacy SVG and sheets compatibility.
