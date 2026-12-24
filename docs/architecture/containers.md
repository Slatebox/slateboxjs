<!-- Kept by Slatebox (Living architecture) from the slates of "Whiteboard drawing engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Whiteboard drawing engine](README.md)

# Whiteboard drawing engine: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["Whiteboard drawing engine"]
    ga_2aff4q4ipipa["Board handling<br>5 components"]
    ga_bhvgocob3vqf[/"Keys and shapes handling<br>5 components"/]
    ga_tknkfh2dvxdi["Public interface<br>12 components"]
    ga_yzfai3hcxpxl["Workshops and darkroom<br>11 components"]
    ga_zjover6fjmgs[/"Operations and drawing<br>5 components"/]
  end
  ga_2aff4q4ipipa -->|"uses"| ga_yzfai3hcxpxl
  ga_bhvgocob3vqf <-->|"uses"| ga_zjover6fjmgs
  ga_s577qz22elfp -->|"import it [npm]"| ga_tknkfh2dvxdi
  ga_tknkfh2dvxdi -->|"uses"| ga_bhvgocob3vqf
  ga_yzfai3hcxpxl -->|"uses"| ga_tknkfh2dvxdi
  ga_zjover6fjmgs <-->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ 893ddd9.

Not drawn: tooling, tests and build files; services seen only once.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Board handling**: It holds the code for boards.
- **Keys and shapes handling**: It holds the code for keys and shapes.
- **Operations and drawing**: It holds the code for operations and drawing.
- **Public interface**: It holds the code in src and src/core.
- **Workshops and darkroom**: It holds the code for workshops and darkroom.

## Drill into

- [Board handling](components/board-handling.md): It holds the code for boards.
- [Keys and shapes handling](components/keys-and-shapes-handling.md): It holds the code for keys and shapes.
- [Operations and drawing](components/operations-and-drawing.md): It holds the code for operations and drawing.
- [Public interface](components/public-interface.md): It holds the code in src and src/core.
- [Workshops and darkroom](components/workshops-and-darkroom.md): It holds the code for workshops and darkroom.
