<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Slatebox canvas engine](README.md)

# Slatebox canvas engine: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["Slatebox canvas engine"]
    ga_266vaskkl4pf["Display stage"]
    ga_2aff4q4ipipa["Board handling<br>5 components"]
    ga_4aclbwwbnkjs["Core engine<br>7 components"]
    ga_bhvgocob3vqf[/"Shape and key support<br>5 components"/]
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Public interface<br>12 components"]
    ga_tu2orbe4a4qo["Viewing and content<br>8 components"]
    ga_yzfai3hcxpxl("Workshop tools<br>12 components")
    ga_zjover6fjmgs[/"Drawing operations<br>5 components"/]
  end
  ga_266vaskkl4pf <-->|"uses"| ga_tu2orbe4a4qo
  ga_2aff4q4ipipa -->|"uses"| ga_yzfai3hcxpxl
  ga_4aclbwwbnkjs <-->|"uses"| ga_ppt3tvy3cn5y
  ga_4aclbwwbnkjs -->|"uses"| ga_tknkfh2dvxdi
  ga_bhvgocob3vqf <-->|"uses"| ga_zjover6fjmgs
  ga_s577qz22elfp -->|"import it [npm]"| ga_tknkfh2dvxdi
  ga_tknkfh2dvxdi -->|"uses"| ga_bhvgocob3vqf
  ga_tu2orbe4a4qo -->|"uses"| ga_4aclbwwbnkjs
  ga_tu2orbe4a4qo -->|"uses"| ga_tknkfh2dvxdi
  ga_tu2orbe4a4qo -->|"uses"| ga_zjover6fjmgs
  ga_yzfai3hcxpxl -->|"uses"| ga_tknkfh2dvxdi
  ga_zjover6fjmgs <-->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ c30b983.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Board handling**: Contains code for boards in the engine.
- **Shape and key support**: Contains code for keys and shapes.
- **Drawing operations**: Contains code for drawing and operations.
- **Public interface**: Contains the main public code of the engine.
- **Core engine**: Contains the core solid code of the engine.
- **Display stage**: Contains code for the display stage.
- **Viewing and content**: Contains code for viewing and bodies.
- **Workshop tools**: Contains code for workshops and darkroom.
- **Writing tools**: Contains code for writing.

## Drill into

- [Board handling](components/board-handling.md): Contains code for boards in the engine.
- [Shape and key support](components/shape-and-key-support.md): Contains code for keys and shapes.
- [Drawing operations](components/drawing-operations.md): Contains code for drawing and operations.
- [Public interface](components/public-interface.md): Contains the main public code of the engine.
- [Core engine](components/core-engine.md): Contains the core solid code of the engine.
- [Viewing and content](components/viewing-and-content.md): Contains code for viewing and bodies.
- [Workshop tools](components/workshop-tools.md): Contains code for workshops and darkroom.
- [Writing tools](components/writing-tools.md): Contains code for writing.
