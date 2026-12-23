<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Main public interface

# Main public interface: components

Contains the main public-facing code in the core of the system.

[Open the live slate](https://app.slatebox.com/canvas/c795534836): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_bhvgocob3vqf[/"Keys and shape handling<br>5 components"/]
  ga_s577qz22elfp["Developers"]
  subgraph ga_ttqownbdrpnz["Main public interface"]
    ga_3ttq6stff4gh["Media and notes"]
    ga_7rmgfsb7x7ue["Camera and navigation<br>9 modules"]
    ga_be2tdd3dqxbb["Public API"]
    ga_eui3cqo6hlhn("Selection and rotation")
    ga_frjbvqxybgyp["Legacy SVG support"]
    ga_gkhwde6g2uw5["Agent presence"]
    ga_iojqxzojnma2["Export and presentation"]
    ga_nqf63rfmho2b["Collaboration rooms"]
    ga_q7q7k6zxwdmv["Shapes and artwork"]
    ga_s5zppkdptc23["Drawing tools"]
    ga_vluiaixy5z4m["Core assembly and debug"]
    ga_xr2vpp4yrg5u("Editor interaction")
  end
  ga_yzfai3hcxpxl["Workshops and darkroom<br>11 components"]
  ga_zjover6fjmgs[/"Operations and drawing<br>5 components"/]
  ga_7rmgfsb7x7ue -->|"uses"| ga_3ttq6stff4gh
  ga_7rmgfsb7x7ue -->|"uses"| ga_bhvgocob3vqf
  ga_7rmgfsb7x7ue -->|"uses"| ga_frjbvqxybgyp
  ga_7rmgfsb7x7ue -->|"uses"| ga_iojqxzojnma2
  ga_7rmgfsb7x7ue -->|"uses"| ga_q7q7k6zxwdmv
  ga_7rmgfsb7x7ue -->|"uses"| ga_s5zppkdptc23
  ga_7rmgfsb7x7ue -->|"uses"| ga_vluiaixy5z4m
  ga_7rmgfsb7x7ue <-->|"uses"| ga_xr2vpp4yrg5u
  ga_7rmgfsb7x7ue -->|"uses"| ga_zjover6fjmgs
  ga_be2tdd3dqxbb -->|"uses"| ga_7rmgfsb7x7ue
  ga_be2tdd3dqxbb -->|"uses"| ga_xr2vpp4yrg5u
  ga_iojqxzojnma2 -->|"uses"| ga_zjover6fjmgs
  ga_s577qz22elfp -->|"import it [npm]"| ga_ttqownbdrpnz
  ga_yzfai3hcxpxl -->|"uses"| ga_7rmgfsb7x7ue
  ga_yzfai3hcxpxl -->|"uses"| ga_xr2vpp4yrg5u
```

As of Slatebox/slateboxjs @ 1792332.

Main public interface: Contains the main public-facing code in the core of the system. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, export by Marina Rizo, group by Icons8, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Public API**: Exports the public canvas entry points and compatibility facade used by library consumers.
- **Drawing tools**: Provides ink, line, and path tools for creating freehand and structured drawing.
- **Shapes and artwork**: Defines shape registries, artwork rendering, card appearance, animations, and visual filters.
- **Editor interaction**: Handles core editing, keyboard and menu input, dragging, connections, invocation, and links.
- **Selection and rotation**: Manages selection rotation controls and group rotation handles.
- **Camera and navigation**: Controls camera, pan and zoom, birds-eye view, grid, coordinate readout, and view culling.
- **Collaboration rooms**: Supports real-time collaboration rooms, room tokens, room links, and comments.
- **Agent presence**: Shows agent presence, suggestions, presence text, and note positioning.
- **Media and notes**: Handles images, media input and notes, note defaults, held pictures, and plug previews.
- **Export and presentation**: Exports slate content, fonts, and filtered shapes and presents the result for viewing.
- **Legacy SVG support**: Maintains legacy SVG sheet and package compatibility, SVG definitions, and artwork storage.
- **Core assembly and debug**: Assembles the main slate parts and provides debug logging and word extent measurements.

## Drill into

- [Camera and navigation modules](../modules/camera-and-navigation.md): Controls camera, pan and zoom, birds-eye view, grid, coordinate readout, and view culling.
