<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Slatebox canvas engine](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

Contains the main public code of the engine.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Core engine<br>7 components"]
  ga_bhvgocob3vqf[/"Shape and key support<br>5 components"/]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>9 modules"]
    ga_7swuist65gm3["Shape registry"]
    ga_eui3cqo6hlhn("Selection and rotation")
    ga_fefe3euohybs("Line tools")
    ga_frjbvqxybgyp["Legacy SVG support"]
    ga_ggsd5qqbej6k["Canvas core"]
    ga_gkhwde6g2uw5["Agent presence"]
    ga_iojqxzojnma2["Export and presentation"]
    ga_lhyrlitym2w2["Artwork and presentation"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_q6i7abo6ab7i["Slate package"]
    ga_rzocxgrr43gz["Camera and note view"]
  end
  ga_tu2orbe4a4qo["Viewing and content<br>8 components"]
  ga_yzfai3hcxpxl("Workshop tools<br>12 components")
  ga_zjover6fjmgs[/"Drawing operations<br>5 components"/]
  ga_4aclbwwbnkjs -->|"uses"| ga_7swuist65gm3
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_fefe3euohybs
  ga_7rmgfsb7x7ue <-->|"uses"| ga_ggsd5qqbej6k
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_lhyrlitym2w2
  ga_7rmgfsb7x7ue -->|"uses"| ga_q6i7abo6ab7i
  ga_7rmgfsb7x7ue -->|"uses"| ga_zjover6fjmgs
  ga_ggsd5qqbej6k -->|"uses"| ga_zjover6fjmgs
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_tu2orbe4a4qo -->|"uses"| ga_7rmgfsb7x7ue
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue

  ga_eui3cqo6hlhn ~~~ ga_frjbvqxybgyp ~~~ ga_gkhwde6g2uw5 ~~~ ga_nqf63rfmho2b
```

As of Slatebox/slateboxjs @ c30b983.

Public interface: Contains the main public code of the engine. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8.

## Parts

- **Canvas core**: Handles canvas display, animation, filters, font loading and bird's-eye overview rendering.
- **Camera and navigation**: Provides core editor nodes, connectors, image and link handling, media notes and drag behavior.
- **Collaboration rooms**: Manages collaborative rooms, room tokens, slate deltas, undo/redo and room links for real-time sync.
- **Camera and note view**: Controls camera, card appearance, comments, grid layout, ink tools and note defaults.
- **Artwork and presentation**: Handles artwork drawing, context menus, media input, presentation mode, alignment guides and scoped definitions.
- **Shape registry**: Registers shapes, path geometry, line layers, previews and shared registries for drawing.
- **Slate package**: Packages artwork, notes, extras, paint and type definitions into slate packages including lazy-loaded modules.
- **Export and presentation**: Exports slates in different modes with font export, shape filtering and solid marks.
- **Selection and rotation**: Handles grouping, rotation knobs and their lazy-loaded and linked variants.
- **Legacy SVG support**: Provides legacy sheets, held pictures and legacy SVG compatibility with lazy loading.
- **Agent presence**: Shows agent presence and suggestions and positions notes for agent activity.
- **Line tools**: Provides keyboard shortcuts, line ends, line drawing tools and slate parts.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Provides core editor nodes, connectors, image and link handling, media notes and drag behavior.
