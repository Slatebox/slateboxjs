<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [SlateboxJS](README.md)

# SlateboxJS: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["SlateboxJS"]
    ga_2aff4q4ipipa["Board handling<br>5 components"]
    ga_4aclbwwbnkjs["Core foundation<br>9 components"]
    ga_b25uzq3cxcx4["View display<br>7 components"]
    ga_bhvgocob3vqf[/"Shape handling<br>5 components"/]
    ga_ck6jiaw2gd66["Drawing tools"]
    ga_gyrbw54soqng("Design tools<br>5 components")
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Public interface<br>12 components"]
    ga_wacdoyqydfut[/"Core actions<br>5 components"/]
    ga_xphoyguakrjd["Scene content"]
    ga_yzfai3hcxpxl["Workshop areas<br>12 components"]
  end
  ga_2aff4q4ipipa -->|"uses"| ga_yzfai3hcxpxl
  ga_4aclbwwbnkjs <-->|"uses"| ga_ppt3tvy3cn5y
  ga_b25uzq3cxcx4 -->|"uses"| ga_4aclbwwbnkjs
  ga_b25uzq3cxcx4 -->|"uses"| ga_tknkfh2dvxdi
  ga_b25uzq3cxcx4 -->|"uses"| ga_xphoyguakrjd
  ga_bhvgocob3vqf <-->|"uses"| ga_wacdoyqydfut
  ga_ck6jiaw2gd66 -->|"uses"| ga_wacdoyqydfut
  ga_gyrbw54soqng -->|"uses"| ga_bhvgocob3vqf
  ga_gyrbw54soqng <-->|"uses"| ga_tknkfh2dvxdi
  ga_s577qz22elfp -->|"import it [npm]"| ga_tknkfh2dvxdi
  ga_tknkfh2dvxdi -->|"uses"| ga_bhvgocob3vqf
  ga_tknkfh2dvxdi -->|"uses"| ga_wacdoyqydfut
  ga_yzfai3hcxpxl -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ e51b6aa.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Drawing tools**: Holds the code for art and drawing.
- **Board handling**: Holds the code for boards.
- **Scene content**: Holds the code for bodies and scenes in the view.
- **Design tools**: Holds the code for design.
- **Shape handling**: Holds the code for keys and shapes.
- **Core actions**: Holds the core code for operations.
- **Public interface**: Holds the public code that others can use.
- **Core foundation**: Holds the main solid code.
- **View display**: Holds the code for the view and stage.
- **Workshop areas**: Holds the code for workshops and the darkroom.
- **Writing tools**: Holds the code for writing.

## Drill into

- [Board handling](components/board-handling.md): Holds the code for boards.
- [Design tools](components/design-tools.md): Holds the code for design.
- [Shape handling](components/shape-handling.md): Holds the code for keys and shapes.
- [Core actions](components/core-actions.md): Holds the core code for operations.
- [Public interface](components/public-interface.md): Holds the public code that others can use.
- [Core foundation](components/core-foundation.md): Holds the main solid code.
- [View display](components/view-display.md): Holds the code for the view and stage.
- [Workshop areas](components/workshop-areas.md): Holds the code for workshops and the darkroom.
- [Writing tools](components/writing-tools.md): Holds the code for writing.
