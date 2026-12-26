<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [SlateboxJS](README.md)

# SlateboxJS: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["SlateboxJS"]
    ga_2aff4q4ipipa["Board code<br>5 components"]
    ga_4aclbwwbnkjs["Solid code<br>8 components"]
    ga_b25uzq3cxcx4["View and stage code<br>10 components"]
    ga_bhvgocob3vqf[/"Key shape code<br>5 components"/]
    ga_ck6jiaw2gd66["Art drawing code"]
    ga_gyrbw54soqng["Design code<br>5 components"]
    ga_ppt3tvy3cn5y["Writing code<br>5 components"]
    ga_tknkfh2dvxdi["Public code<br>12 components"]
    ga_wacdoyqydfut[/"Operations code<br>5 components"/]
    ga_yzfai3hcxpxl["Workshops and darkroom code<br>12 components"]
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

As of Slatebox/slateboxjs @ 44b3873.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Art drawing code**: It holds the code for art and drawing.
- **Board code**: It holds the code for boards.
- **Design code**: It holds the code for design.
- **Key shape code**: It holds the code for keys and shapes.
- **Operations code**: It holds the main operations code.
- **Public code**: It holds the main public code.
- **Solid code**: It holds the code in the solid folder.
- **View and stage code**: It holds the code for the view and stage.
- **Workshops and darkroom code**: It holds the code for workshops and darkroom.
- **Writing code**: It holds the code for writing.

## Drill into

- [Board code](components/board-code.md): It holds the code for boards.
- [Design code](components/design-code.md): It holds the code for design.
- [Key shape code](components/key-shape-code.md): It holds the code for keys and shapes.
- [Operations code](components/operations-code.md): It holds the main operations code.
- [Public code](components/public-code.md): It holds the main public code.
- [Solid code](components/solid-code.md): It holds the code in the solid folder.
- [View and stage code](components/view-and-stage-code.md): It holds the code for the view and stage.
- [Workshops and darkroom code](components/workshops-and-darkroom-code.md): It holds the code for workshops and darkroom.
- [Writing code](components/writing-code.md): It holds the code for writing.
