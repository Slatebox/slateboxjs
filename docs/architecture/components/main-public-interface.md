<!-- Kept by Slatebox (Living architecture) from the slates of "Drawing canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Drawing canvas engine](../README.md) › [Containers](../containers.md) › Main public interface

# Main public interface: components

Contains the main public interface code.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid base<br>8 components"]
  ga_b25uzq3cxcx4["Screen view<br>10 components"]
  ga_bhvgocob3vqf[/"Shapes and key handling<br>5 components"/]
  ga_gyrbw54soqng("Design tools<br>5 components")
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Main public interface"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>12 modules"]
    ga_be2tdd3dqxbb["Public API"]
    ga_ejwvb6prdjji["Notes and packages"]
    ga_eth2ginqxwpj["Canvas and view"]
    ga_nhln7neebuq6["Export and media"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_rx63zu4erbpp["Legacy formats"]
    ga_rxax7wbptp4o["Resize and rotate"]
    ga_smkbtvqmndxu("Interaction and selection")
  end
  ga_wacdoyqydfut[/"Core actions<br>5 components"/]
  ga_yzfai3hcxpxl("Workshop tools<br>12 components")
  ga_4aclbwwbnkjs -->|"uses"| ga_7rmgfsb7x7ue
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_ejwvb6prdjji
  ga_7rmgfsb7x7ue <-->|"uses"| ga_eth2ginqxwpj
  ga_7rmgfsb7x7ue -->|"uses"| ga_nhln7neebuq6
  ga_7rmgfsb7x7ue <-->|"uses"| ga_smkbtvqmndxu
  ga_7rmgfsb7x7ue -->|"uses"| ga_wacdoyqydfut
  ga_b25uzq3cxcx4 -->|"uses"| ga_7rmgfsb7x7ue
  ga_be2tdd3dqxbb -->|"uses"| ga_7rmgfsb7x7ue
  ga_be2tdd3dqxbb -->|"uses"| ga_eth2ginqxwpj
  ga_gyrbw54soqng -->|"uses"| ga_7rmgfsb7x7ue
  ga_nqf63rfmho2b -->|"uses"| ga_7rmgfsb7x7ue
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
```

As of Slatebox/slateboxjs @ 064df04.

Main public interface: Contains the main public interface code. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, website by Selot Lo.

## Parts

- **Public API**: Provides the package entry points, canvas facade, compatibility layer and shared definitions.
- **Canvas and view**: Renders the editor canvas with camera, grid, layout, birds-eye view, animations, filters and presentation.
- **Camera and navigation**: Implements ink and artwork drawing, shape registries, line layers, path geometry and line ends.
- **Interaction and selection**: Handles connectors, drag policy, invocation, multi-selection, secondary press, context menus and comments.
- **Resize and rotate**: Provides resizing, rotation knobs, alignment guides, turning and group rotation.
- **Collaboration rooms**: Manages collaborative rooms, room tokens, slate deltas, undo history, agent presence and suggestions.
- **Export and media**: Exports slates in multiple modes, faces and fonts and loads media input, fonts and images.
- **Notes and packages**: Manages slate and type packages, note extras, media notes and note positioning.
- **Legacy formats**: Provides backwards compatibility for held pictures and legacy sheets and SVG.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Implements ink and artwork drawing, shape registries, line layers, path geometry and line ends.
