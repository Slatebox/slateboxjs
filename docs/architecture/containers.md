<!-- Kept by Slatebox (Living architecture) from the slates of "Team whiteboard engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Team whiteboard engine](README.md)

# Team whiteboard engine: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["Team whiteboard engine"]
    ga_2aff4q4ipipa["Board features<br>5 components"]
    ga_4aclbwwbnkjs["Core foundation<br>8 components"]
    ga_b25uzq3cxcx4["Display and stage<br>10 components"]
    ga_bhvgocob3vqf[/"Shape and key handling<br>5 components"/]
    ga_ck6jiaw2gd66["Drawing tools"]
    ga_gyrbw54soqng("Design tools<br>5 components")
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Main entry point<br>9 components"]
    ga_wacdoyqydfut[/"Main actions<br>5 components"/]
    ga_yzfai3hcxpxl["Workshop areas<br>12 components"]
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

As of Slatebox/slateboxjs @ fa01a13.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Drawing tools**: It provides the code for art and drawing features.
- **Board features**: It provides the code that handles boards.
- **Design tools**: It provides the code for design features.
- **Shape and key handling**: It provides the code for keys and shapes.
- **Main actions**: It provides the main code for operations.
- **Main entry point**: It provides the main public code that others use to work with the system.
- **Core foundation**: It provides the core foundation code.
- **Display and stage**: It provides the code for the view and stage.
- **Workshop areas**: It provides the code for workshops and the darkroom.
- **Writing tools**: It provides the code for writing features.

## Drill into

- [Board features](components/board-features.md): It provides the code that handles boards.
- [Design tools](components/design-tools.md): It provides the code for design features.
- [Shape and key handling](components/shape-and-key-handling.md): It provides the code for keys and shapes.
- [Main actions](components/main-actions.md): It provides the main code for operations.
- [Main entry point](components/main-entry-point.md): It provides the main public code that others use to work with the system.
- [Core foundation](components/core-foundation.md): It provides the core foundation code.
- [Display and stage](components/display-and-stage.md): It provides the code for the view and stage.
- [Workshop areas](components/workshop-areas.md): It provides the code for workshops and the darkroom.
- [Writing tools](components/writing-tools.md): It provides the code for writing features.
