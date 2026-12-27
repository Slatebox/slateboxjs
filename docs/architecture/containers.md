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
    ga_4aclbwwbnkjs["Solid foundation<br>8 components"]
    ga_b25uzq3cxcx4["Display and stage<br>10 components"]
    ga_bhvgocob3vqf[/"Keys and shape handling<br>5 components"/]
    ga_ck6jiaw2gd66["Art and drawing tools"]
    ga_gyrbw54soqng["Design elements<br>5 components"]
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Main public interface<br>12 components"]
    ga_wacdoyqydfut[/"Core operations<br>5 components"/]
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

As of Slatebox/slateboxjs @ 90aa96e.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Art and drawing tools**: It contains the code for art and drawing in src/art and src/draw.
- **Board handling**: It contains the code for boards in src/boards.
- **Design elements**: It contains the code for design in src/design.
- **Keys and shape handling**: It contains the code for keys and shapes in src/operations/keys and src/shapes.
- **Core operations**: It contains the core code for operations in src/operations.
- **Main public interface**: It contains the code in src and src/core for the main public interface.
- **Solid foundation**: It contains the solid core code in src/solid.
- **Display and stage**: It contains the code for the view and stage in src/solid/view.
- **Workshop areas**: It contains the code for workshops and the darkroom in src/workshops and src/workshops/darkroom.
- **Writing tools**: It contains the code for writing in src/solid/write.

## Drill into

- [Board handling](components/board-handling.md): It contains the code for boards in src/boards.
- [Design elements](components/design-elements.md): It contains the code for design in src/design.
- [Keys and shape handling](components/keys-and-shape-handling.md): It contains the code for keys and shapes in src/operations/keys and src/shapes.
- [Core operations](components/core-operations.md): It contains the core code for operations in src/operations.
- [Main public interface](components/main-public-interface.md): It contains the code in src and src/core for the main public interface.
- [Solid foundation](components/solid-foundation.md): It contains the solid core code in src/solid.
- [Display and stage](components/display-and-stage.md): It contains the code for the view and stage in src/solid/view.
- [Workshop areas](components/workshop-areas.md): It contains the code for workshops and the darkroom in src/workshops and src/workshops/darkroom.
- [Writing tools](components/writing-tools.md): It contains the code for writing in src/solid/write.
