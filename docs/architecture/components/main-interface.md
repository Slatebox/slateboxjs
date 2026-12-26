<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Main interface

# Main interface: components

Contains the main interface code that developers use to build on SlateboxJS.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Main foundation<br>8 components"]
  ga_b25uzq3cxcx4["Canvas view<br>10 components"]
  ga_bhvgocob3vqf[/"Shapes support<br>5 components"/]
  ga_gyrbw54soqng["Design features<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Main interface"]
    ga_6dyw2fx2zjy5["Public API entry points"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_ejwvb6prdjji["Notes and packages"]
    ga_nhln7neebuq6["Export and media"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_qq6ubiffnvhz["Agent presence"]
    ga_rg47xynd5g2b["Shapes and geometry"]
    ga_rx63zu4erbpp["Legacy formats"]
    ga_tewsuaaecarn("Selection resize rotate")
    ga_zd5uo2fhy5kz["Canvas and drawing core"]
  end
  ga_wacdoyqydfut[/"Basic operations<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops area<br>12 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_rg47xynd5g2b
  ga_6dyw2fx2zjy5 -->|"uses"| ga_7rmgfsb7x7ue
  ga_6dyw2fx2zjy5 -->|"uses"| ga_zd5uo2fhy5kz
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_ejwvb6prdjji
  ga_7rmgfsb7x7ue -->|"uses"| ga_nhln7neebuq6
  ga_7rmgfsb7x7ue -->|"uses"| ga_tewsuaaecarn
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_7rmgfsb7x7ue <-->|"uses"| ga_zd5uo2fhy5kz
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 8aba174.

Main interface: Contains the main interface code that developers use to build on SlateboxJS. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public API entry points**: Provides the public entry points, canvas bootstrap, compatibility facade and shared utilities for the library.
- **Canvas and drawing core**: Implements the slate canvas surface, rendering, animation, presentation and main composition of the drawing scene.
- **Camera and navigation**: Handles editing interaction, camera and layout, tools such as ink and connectors, and supporting resources like fonts and images.
- **Collaboration rooms**: Provides collaborative rooms, room tokens and links, delta sync and undo-redo for multi-user slate sessions.
- **Export and media**: Exports slate content and media in various modes, including face and font handling and media input and notes.
- **Shapes and geometry**: Defines shape and path geometry, registries for shapes and lines, and preview rendering for plugs and lines.
- **Selection resize rotate**: Manages multi-selection, grouping, resizing, rotation knobs, alignment guides and turning interactions.
- **Notes and packages**: Stores artwork and note extras and packages slate content into typed, reusable packages.
- **Agent presence**: Tracks agent presence and suggestions and positions notes for agent-assisted editing.
- **Legacy formats**: Retains legacy sheet and SVG handling and held pictures for backward compatibility.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles editing interaction, camera and layout, tools such as ink and connectors, and supporting resources like fonts and images.
