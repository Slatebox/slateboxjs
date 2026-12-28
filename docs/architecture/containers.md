<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [SlateboxJS engine](README.md)

# SlateboxJS engine: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["SlateboxJS engine"]
    ga_2aff4q4ipipa["Boards<br>5 components"]
    ga_4aclbwwbnkjs["Main core code<br>9 components"]
    ga_b25uzq3cxcx4["View and stage<br>7 components"]
    ga_bhvgocob3vqf[/"Shapes and keys<br>5 components"/]
    ga_ck6jiaw2gd66["Drawing and art"]
    ga_gyrbw54soqng("Design tools<br>5 components")
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Public interface<br>12 components"]
    ga_wacdoyqydfut[/"Core operations<br>5 components"/]
    ga_xphoyguakrjd["Scene contents"]
    ga_yzfai3hcxpxl["Workshops and darkroom<br>11 components"]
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

As of Slatebox/slateboxjs @ 71e9c4a.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Drawing and art**: Contains the code for drawing and artwork on the canvas.
- **Boards**: Contains the code for working with boards.
- **Scene contents**: Contains the code for the bodies and scenes shown in the view.
- **Design tools**: Contains the code for design features.
- **Shapes and keys**: Contains the code for shapes and for the keys used in operations.
- **Core operations**: Contains the central code for handling operations.
- **Public interface**: Contains the main public code that other developers use.
- **Main core code**: Contains the central solid code of the engine.
- **View and stage**: Contains the code that shows the view and its stage.
- **Workshops and darkroom**: Contains the code for workshops and the darkroom feature.
- **Writing tools**: Contains the code for writing features.

## Drill into

- [Boards](components/boards.md): Contains the code for working with boards.
- [Design tools](components/design-tools.md): Contains the code for design features.
- [Shapes and keys](components/shapes-and-keys.md): Contains the code for shapes and for the keys used in operations.
- [Core operations](components/core-operations.md): Contains the central code for handling operations.
- [Public interface](components/public-interface.md): Contains the main public code that other developers use.
- [Main core code](components/main-core-code.md): Contains the central solid code of the engine.
- [View and stage](components/view-and-stage.md): Contains the code that shows the view and its stage.
- [Workshops and darkroom](components/workshops-and-darkroom.md): Contains the code for workshops and the darkroom feature.
- [Writing tools](components/writing-tools.md): Contains the code for writing features.
