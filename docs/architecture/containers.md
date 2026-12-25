<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [SlateboxJS](README.md)

# SlateboxJS: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["SlateboxJS"]
    ga_2aff4q4ipipa["Boards<br>5 components"]
    ga_4aclbwwbnkjs["Solid core<br>8 components"]
    ga_b25uzq3cxcx4["View and stage<br>10 components"]
    ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
    ga_ck6jiaw2gd66["Art and draw"]
    ga_gyrbw54soqng["Design<br>5 components"]
    ga_ppt3tvy3cn5y["Write<br>5 components"]
    ga_tknkfh2dvxdi["Public API<br>10 components"]
    ga_wacdoyqydfut[/"Operations core<br>5 components"/]
    ga_yzfai3hcxpxl["Workshops and darkroom<br>9 components"]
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

As of Slatebox/slateboxjs @ 9ea819b.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Art and draw**: Holds the code for art and drawing.
- **Boards**: Holds the code for boards.
- **Design**: Holds the code for design.
- **Keys and shapes**: Holds the code for keys and shapes.
- **Operations core**: Holds the core code for operations.
- **Public API**: Holds the main public code.
- **Solid core**: Holds the solid core code.
- **View and stage**: Holds the code for the view and stage.
- **Workshops and darkroom**: Holds the code for workshops and the darkroom.
- **Write**: Holds the code for writing.

## Drill into

- [Boards](components/boards.md): Holds the code for boards.
- [Design](components/design.md): Holds the code for design.
- [Keys and shapes](components/keys-and-shapes.md): Holds the code for keys and shapes.
- [Operations core](components/operations-core.md): Holds the core code for operations.
- [Public API](components/public-api.md): Holds the main public code.
- [Solid core](components/solid-core.md): Holds the solid core code.
- [View and stage](components/view-and-stage.md): Holds the code for the view and stage.
- [Workshops and darkroom](components/workshops-and-darkroom.md): Holds the code for workshops and the darkroom.
- [Write](components/write.md): Holds the code for writing.
