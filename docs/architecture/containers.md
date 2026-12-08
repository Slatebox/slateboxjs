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
    ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
    ga_hsbaadlsaq6k["Main engine<br>12 components"]
    ga_tknkfh2dvxdi["Public interface"]
    ga_wacdoyqydfut[/"Operation handling<br>5 components"/]
    ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  end
  ga_2aff4q4ipipa -->|"uses"| ga_yzfai3hcxpxl
  ga_bhvgocob3vqf <-->|"uses"| ga_wacdoyqydfut
  ga_hsbaadlsaq6k -->|"uses"| ga_bhvgocob3vqf
  ga_hsbaadlsaq6k <-->|"uses"| ga_tknkfh2dvxdi
  ga_hsbaadlsaq6k <-->|"uses"| ga_wacdoyqydfut
  ga_s577qz22elfp -->|"import it [npm]"| ga_tknkfh2dvxdi
  ga_tknkfh2dvxdi -->|"uses"| ga_wacdoyqydfut
  ga_yzfai3hcxpxl -->|"uses"| ga_hsbaadlsaq6k
```

As of Slatebox/slateboxjs @ fd7b65a.

Not drawn: tooling, tests and build files; services seen only once.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Board handling**: The code that handles boards.
- **Main engine**: The main code that powers the engine.
- **Keys and shapes**: The code that handles keys and shapes.
- **Operation handling**: The main code that handles operations.
- **Public interface**: The code that lets other people use the system from outside.
- **Workshops and darkroom**: The code that handles workshops and the darkroom.

## Drill into

- [Board handling](components/board-handling.md): The code that handles boards.
- [Main engine](components/main-engine.md): The main code that powers the engine.
- [Keys and shapes](components/keys-and-shapes.md): The code that handles keys and shapes.
- [Operation handling](components/operation-handling.md): The main code that handles operations.
- [Workshops and darkroom](components/workshops-and-darkroom.md): The code that handles workshops and the darkroom.
