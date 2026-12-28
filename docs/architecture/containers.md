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
    ga_4aclbwwbnkjs["Main engine<br>9 components"]
    ga_b25uzq3cxcx4["View and stage<br>7 components"]
    ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
    ga_ck6jiaw2gd66["Art and drawing"]
    ga_gyrbw54soqng("Design tools<br>5 components")
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Public interface<br>12 components"]
    ga_wacdoyqydfut[/"Core operations<br>5 components"/]
    ga_xphoyguakrjd["Bodies and scenes"]
    ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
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

As of Slatebox/slateboxjs @ 3c1b1b1.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Art and drawing**: It holds the code for art and drawing.
- **Board handling**: It holds the code for boards.
- **Bodies and scenes**: It holds the code for bodies and scenes.
- **Design tools**: It holds the code for design.
- **Keys and shapes**: It holds the code for keys and shapes.
- **Core operations**: It holds the core code for operations.
- **Public interface**: It holds the code for the main public interface.
- **Main engine**: It holds the main engine code.
- **View and stage**: It holds the code for the view and stage.
- **Workshops and darkroom**: It holds the code for workshops and the darkroom.
- **Writing tools**: It holds the code for writing.

## Drill into

- [Board handling](components/board-handling.md): It holds the code for boards.
- [Design tools](components/design-tools.md): It holds the code for design.
- [Keys and shapes](components/keys-and-shapes.md): It holds the code for keys and shapes.
- [Core operations](components/core-operations.md): It holds the core code for operations.
- [Public interface](components/public-interface.md): It holds the code for the main public interface.
- [Main engine](components/main-engine.md): It holds the main engine code.
- [View and stage](components/view-and-stage.md): It holds the code for the view and stage.
- [Workshops and darkroom](components/workshops-and-darkroom.md): It holds the code for workshops and the darkroom.
- [Writing tools](components/writing-tools.md): It holds the code for writing.
