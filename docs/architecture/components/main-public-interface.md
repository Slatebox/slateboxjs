<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Main public interface

# Main public interface: components

Contains the main public code and core code.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Core library code<br>7 components"]
  ga_bhvgocob3vqf[/"Key and shape handling<br>5 components"/]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Main public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation"]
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
  ga_tu2orbe4a4qo["View and body display<br>8 components"]
  ga_yzfai3hcxpxl("Workshop and darkroom tools<br>12 components")
  ga_zjover6fjmgs[/"Drawing and operation tools<br>5 components"/]
  ga_4aclbwwbnkjs -->|"uses"| ga_7swuist65gm3
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_fefe3euohybs
  ga_7rmgfsb7x7ue <-->|"uses"| ga_ggsd5qqbej6k
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_lhyrlitym2w2
  ga_7rmgfsb7x7ue -->|"uses"| ga_q6i7abo6ab7i
  ga_7rmgfsb7x7ue -->|"uses"| ga_rzocxgrr43gz
  ga_7rmgfsb7x7ue -->|"uses"| ga_zjover6fjmgs
  ga_iojqxzojnma2 -->|"uses"| ga_zjover6fjmgs
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_tu2orbe4a4qo -->|"uses"| ga_7rmgfsb7x7ue
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 5e1b5cd.

Main public interface: Contains the main public code and core code. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8.

## Parts

- **Canvas core**: Provides canvas entry points and visual effects like animation, birds-eye view, filters and font loading.
- **Camera and navigation**: Holds the main editor logic including dragging, connecting, images, links and media notes.
- **Collaboration rooms**: Handles collaborative rooms, tokens, delta sync, undo and redo for shared editing.
- **Camera and note view**: Manages camera view, card styling, comments, grid, ink tools and note defaults.
- **Artwork and presentation**: Covers drawing artwork, context menus, media input, presentation mode and alignment guides.
- **Shape registry**: Defines shape and line registries, path geometry and shared plugin previews.
- **Slate package**: Packages and loads slate artwork, note extras, paint and type data lazily when needed.
- **Export and presentation**: Exports slates with font and mode options, shape filtering and solid marks.
- **Selection and rotation**: Implements group rotation controls, rotate knobs and their lazy loading and links.
- **Legacy SVG support**: Supports older sheet and picture formats including held pictures and legacy SVG.
- **Agent presence**: Shows agent presence and suggestions and tracks note positions for them.
- **Line tools**: Provides keyboard input, line tools, line ends and slate part handling.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Holds the main editor logic including dragging, connecting, images, links and media notes.
