<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Public interface

# Public interface: components

Provides the main public interface others use to work with the engine.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Core foundation<br>7 components"]
  ga_bhvgocob3vqf[/"Shape and key tools<br>5 components"/]
  ga_gyrbw54soqng["Design features<br>5 components"]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Public interface"]
    ga_47tovxw72ypo["Presentation UI and debug"]
    ga_7a4y4jg34qha["Drawing artwork and shapes<br>4 modules"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>11 modules"]
    ga_h5f6izqqn3lt["Export media and fonts<br>4 modules"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_sm4rm3r22ffc["Public API facade"]
    ga_zghp57eaagt5["Editor canvas and camera"]
  end
  ga_tu2orbe4a4qo["Display and body parts<br>8 components"]
  ga_wacdoyqydfut[/"Main change handling<br>5 components"/]
  ga_yzfai3hcxpxl["Workshop areas<br>10 components"]
  ga_4aclbwwbnkjs -->|"uses"| ga_7a4y4jg34qha
  ga_7rmgfsb7x7ue -->|"uses"| ga_47tovxw72ypo
  ga_7rmgfsb7x7ue -->|"uses"| ga_7a4y4jg34qha
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_h5f6izqqn3lt
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_7rmgfsb7x7ue <-->|"uses"| ga_zghp57eaagt5
  ga_gyrbw54soqng -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_sm4rm3r22ffc -->|"uses"| ga_7rmgfsb7x7ue
  ga_sm4rm3r22ffc -->|"uses"| ga_zghp57eaagt5
  ga_tu2orbe4a4qo -->|"uses"| ga_7rmgfsb7x7ue
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ c0658f9.

Public interface: Provides the main public interface others use to work with the engine. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public API facade**: Exposes the library entry point, canvas creation, utilities and compatibility facade for consumers.
- **Collaboration rooms**: Handles collaborative rooms, presence, agent suggestions, slate deltas and undo for shared editing.
- **Drawing artwork and shapes**: Creates artwork, legacy SVG sheets and shape geometry through registries, line layers and line ends.
- **Editor canvas and camera**: Runs the editor canvas with camera, pan and zoom, grid, layout, keyboard, dragging, connectors and animation.
- **Export media and fonts**: Exports slates and faces, loads fonts and images, and handles media input, notes and packages.
- **Presentation UI and debug**: Provides presentation, context menus, comments and coordinate and debug readouts for the interface.
- **Camera and navigation**: Handles grouping, rotation knobs and transform helpers along with remaining core utilities.

## Drill into

- [Drawing artwork and shapes modules](../modules/drawing-artwork-and-shapes.md): Creates artwork, legacy SVG sheets and shape geometry through registries, line layers and line ends.
- [Export media and fonts modules](../modules/export-media-and-fonts.md): Exports slates and faces, loads fonts and images, and handles media input, notes and packages.
- [Camera and navigation modules](../modules/camera-and-navigation.md): Handles grouping, rotation knobs and transform helpers along with remaining core utilities.
