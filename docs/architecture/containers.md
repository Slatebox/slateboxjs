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
    ga_4aclbwwbnkjs["Solid main code<br>9 components"]
    ga_b25uzq3cxcx4["Display stage code<br>7 components"]
    ga_bhvgocob3vqf[/"Shape and key code<br>5 components"/]
    ga_ck6jiaw2gd66["Drawing and art"]
    ga_gyrbw54soqng["Visual design<br>5 components"]
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Public interface<br>12 components"]
    ga_wacdoyqydfut[/"Main operations<br>5 components"/]
    ga_xphoyguakrjd["Scene bodies"]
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

As of Slatebox/slateboxjs @ 60404a0.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Drawing and art**: It holds the code for the art and drawing parts of the engine.
- **Board handling**: It holds the code for boards in the engine.
- **Scene bodies**: It holds the code for the bodies and scenes shown in the view.
- **Visual design**: It holds the code for the design parts of the engine.
- **Shape and key code**: It holds the code for keys and shapes in the engine.
- **Main operations**: It holds the core code for operations in the engine.
- **Public interface**: It holds the main public code in the engine that other code can use.
- **Solid main code**: It holds the main solid code of the engine.
- **Display stage code**: It holds the code for the view and stage parts of the engine.
- **Workshop areas**: It holds the code for workshops and the darkroom area of the engine.
- **Writing tools**: It holds the code for writing features in the engine.

## Drill into

- [Board handling](components/board-handling.md): It holds the code for boards in the engine.
- [Visual design](components/visual-design.md): It holds the code for the design parts of the engine.
- [Shape and key code](components/shape-and-key-code.md): It holds the code for keys and shapes in the engine.
- [Main operations](components/main-operations.md): It holds the core code for operations in the engine.
- [Public interface](components/public-interface.md): It holds the main public code in the engine that other code can use.
- [Solid main code](components/solid-main-code.md): It holds the main solid code of the engine.
- [Display stage code](components/display-stage-code.md): It holds the code for the view and stage parts of the engine.
- [Workshop areas](components/workshop-areas.md): It holds the code for workshops and the darkroom area of the engine.
- [Writing tools](components/writing-tools.md): It holds the code for writing features in the engine.
