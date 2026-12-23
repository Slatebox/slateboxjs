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
    ga_bhvgocob3vqf[/"Keys and shape handling<br>5 components"/]
    ga_tknkfh2dvxdi["Main public interface<br>12 components"]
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

As of Slatebox/slateboxjs @ 1792332.

Not drawn: tooling, tests and build files; services seen only once.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Board handling**: Contains the code that handles boards in the system.
- **Keys and shape handling**: Contains the code that handles keys and shapes in the system.
- **Operations and drawing**: Contains the code that handles operations and drawing in the system.
- **Main public interface**: Contains the main public-facing code in the core of the system.
- **Workshops and darkroom**: Contains the code that handles workshops and the darkroom in the system.

## Drill into

- [Board handling](components/board-handling.md): Contains the code that handles boards in the system.
- [Keys and shape handling](components/keys-and-shape-handling.md): Contains the code that handles keys and shapes in the system.
- [Operations and drawing](components/operations-and-drawing.md): Contains the code that handles operations and drawing in the system.
- [Main public interface](components/main-public-interface.md): Contains the main public-facing code in the core of the system.
- [Workshops and darkroom](components/workshops-and-darkroom.md): Contains the code that handles workshops and the darkroom in the system.
