<!-- Kept by Slatebox (Living architecture) from the slates of "Drawing canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Drawing canvas engine](README.md)

# Drawing canvas engine: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["Drawing canvas engine"]
    ga_2aff4q4ipipa["Whiteboard pages<br>5 components"]
    ga_4aclbwwbnkjs["Solid base<br>8 components"]
    ga_b25uzq3cxcx4["Screen view<br>10 components"]
    ga_bhvgocob3vqf[/"Shapes and key handling<br>5 components"/]
    ga_ck6jiaw2gd66["Art and drawing"]
    ga_gyrbw54soqng("Design tools<br>5 components")
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Main public interface<br>9 components"]
    ga_wacdoyqydfut[/"Core actions<br>5 components"/]
    ga_yzfai3hcxpxl("Workshop tools<br>12 components")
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

As of Slatebox/slateboxjs @ 064df04.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Art and drawing**: Contains the code for art and drawing.
- **Whiteboard pages**: Contains the code for boards.
- **Design tools**: Contains the design code.
- **Shapes and key handling**: Contains the code for keys and shapes.
- **Core actions**: Contains the core operations code.
- **Main public interface**: Contains the main public interface code.
- **Solid base**: Contains the solid core code.
- **Screen view**: Contains the code for the view and stage.
- **Workshop tools**: Contains the code for workshops and the darkroom.
- **Writing tools**: Contains the code for writing.

## Drill into

- [Whiteboard pages](components/whiteboard-pages.md): Contains the code for boards.
- [Design tools](components/design-tools.md): Contains the design code.
- [Shapes and key handling](components/shapes-and-key-handling.md): Contains the code for keys and shapes.
- [Core actions](components/core-actions.md): Contains the core operations code.
- [Main public interface](components/main-public-interface.md): Contains the main public interface code.
- [Solid base](components/solid-base.md): Contains the solid core code.
- [Screen view](components/screen-view.md): Contains the code for the view and stage.
- [Workshop tools](components/workshop-tools.md): Contains the code for workshops and the darkroom.
- [Writing tools](components/writing-tools.md): Contains the code for writing.
