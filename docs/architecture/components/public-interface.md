<!-- Kept by Slatebox (Living architecture) from the slates of "Whiteboard drawing engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Whiteboard drawing engine](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

It holds the code in src and src/core.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_bhvgocob3vqf[/"Keys and shapes handling<br>5 components"/]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>7 modules"]
    ga_7swuist65gm3["Shape registry"]
    ga_cl3whfvp5ytt["Definitions and media input"]
    ga_epm4rmpxmtb6("Tools and presentation")
    ga_eui3cqo6hlhn("Selection and rotation")
    ga_frjbvqxybgyp["Legacy SVG support"]
    ga_ggsd5qqbej6k["Canvas core"]
    ga_gkhwde6g2uw5["Agent presence"]
    ga_iojqxzojnma2["Export and presentation"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_r2go6px24bdr["View and debug helpers"]
    ga_rzocxgrr43gz["Camera and note view"]
  end
  ga_yzfai3hcxpxl["Workshops and darkroom<br>11 components"]
  ga_zjover6fjmgs[/"Operations and drawing<br>5 components"/]
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_cl3whfvp5ytt
  ga_7rmgfsb7x7ue -->|"uses"| ga_epm4rmpxmtb6
  ga_7rmgfsb7x7ue -->|"uses"| ga_frjbvqxybgyp
  ga_7rmgfsb7x7ue <-->|"uses"| ga_ggsd5qqbej6k
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_r2go6px24bdr
  ga_7rmgfsb7x7ue -->|"uses"| ga_rzocxgrr43gz
  ga_7rmgfsb7x7ue -->|"uses"| ga_zjover6fjmgs
  ga_ggsd5qqbej6k -->|"uses"| ga_rzocxgrr43gz
  ga_ggsd5qqbej6k -->|"uses"| ga_zjover6fjmgs
  ga_nqf63rfmho2b -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 893ddd9.

Public interface: It holds the code in src and src/core. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, website by Selot Lo.

## Parts

- **Canvas core**: Provides the public canvas facade, animations, filters, birds-eye overview and command invocation.
- **Camera and navigation**: Handles the editor with its connectors, drag policy, images, links and media notes.
- **Camera and note view**: Controls camera and grid view, card appearance, note defaults, comments and ink drawing.
- **Legacy SVG support**: Loads legacy sheets, SVG artwork and packaged held pictures for older content.
- **Collaboration rooms**: Manages collaboration rooms, room tokens and lazy or prefetched room links.
- **Shape registry**: Registers shapes and lines with their geometry, previews and shared registries.
- **Tools and presentation**: Provides keyboard and context-menu input, line tools and presentation mode.
- **View and debug helpers**: Loads fonts and supports pan-zoom, coordinate readouts, debug logging and text extents.
- **Export and presentation**: Exports content in supported modes and fonts while filtering and culling the view.
- **Definitions and media input**: Manages SVG definitions and IDs, artwork drawing, media input and eager part loading.
- **Selection and rotation**: Implements group rotation with rotate knobs and lazy rotation links.
- **Agent presence**: Shows agent presence and suggestions and positions agent-related notes.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles the editor with its connectors, drag policy, images, links and media notes.
