<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [SlateboxJS](README.md)

# SlateboxJS: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers building on it"]
  subgraph ga_xb26gvrjbf5k["SlateboxJS"]
    ga_2aff4q4ipipa["Board handling<br>5 components"]
    ga_4aclbwwbnkjs["Solid core code<br>8 components"]
    ga_b25uzq3cxcx4["View and stage<br>10 components"]
    ga_bhvgocob3vqf[/"Shapes and key handling<br>5 components"/]
    ga_ck6jiaw2gd66["Drawing and art tools"]
    ga_gyrbw54soqng["Design features<br>5 components"]
    ga_ppt3tvy3cn5y["Writing features<br>5 components"]
    ga_tknkfh2dvxdi["Public entry point<br>11 components"]
    ga_wacdoyqydfut[/"Core operations<br>5 components"/]
    ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  end
  ga_2aff4q4ipipa -->|"uses"| ga_yzfai3hcxpxl
  ga_4aclbwwbnkjs <-->|"uses"| ga_ppt3tvy3cn5y
  ga_b25uzq3cxcx4 -->|"uses"| ga_4aclbwwbnkjs
  ga_b25uzq3cxcx4 -->|"uses"| ga_tknkfh2dvxdi
  ga_bhvgocob3vqf <-->|"uses"| ga_wacdoyqydfut
  ga_ck6jiaw2gd66 -->|"uses"| ga_wacdoyqydfut
  ga_gyrbw54soqng -->|"uses"| ga_bhvgocob3vqf
  ga_gyrbw54soqng <-->|"uses"| ga_tknkfh2dvxdi
  ga_s577qz22elfp -->|"import it [npm]"| ga_tknkfh2dvxdi
  ga_tknkfh2dvxdi -->|"uses"| ga_bhvgocob3vqf
  ga_yzfai3hcxpxl -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ cfd7517.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Drawing and art tools**: Holds the code for the drawing and art parts of the canvas engine.
- **Board handling**: Holds the code for boards in the canvas engine.
- **Design features**: Holds the code for design features in the canvas engine.
- **Shapes and key handling**: Holds the code for shapes and key operations in the canvas engine.
- **Core operations**: Holds the core code for operations in the canvas engine.
- **Public entry point**: Provides the main public entry point for using the canvas engine.
- **Solid core code**: Holds the solid core code of the canvas engine.
- **View and stage**: Holds the code for the view and stage of the canvas engine.
- **Workshops and darkroom**: Holds the code for workshops and the darkroom part of the canvas engine.
- **Writing features**: Holds the code for writing features in the canvas engine.

## Drill into

- [Board handling](components/board-handling.md): Holds the code for boards in the canvas engine.
- [Design features](components/design-features.md): Holds the code for design features in the canvas engine.
- [Shapes and key handling](components/shapes-and-key-handling.md): Holds the code for shapes and key operations in the canvas engine.
- [Core operations](components/core-operations.md): Holds the core code for operations in the canvas engine.
- [Public entry point](components/public-entry-point.md): Provides the main public entry point for using the canvas engine.
- [Solid core code](components/solid-core-code.md): Holds the solid core code of the canvas engine.
- [View and stage](components/view-and-stage.md): Holds the code for the view and stage of the canvas engine.
- [Workshops and darkroom](components/workshops-and-darkroom.md): Holds the code for workshops and the darkroom part of the canvas engine.
- [Writing features](components/writing-features.md): Holds the code for writing features in the canvas engine.
