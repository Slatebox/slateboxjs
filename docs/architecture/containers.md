<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [SlateboxJS](README.md)

# SlateboxJS: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["SlateboxJS"]
    ga_266vaskkl4pf["Display stage area"]
    ga_2aff4q4ipipa["Board features<br>5 components"]
    ga_4aclbwwbnkjs["Core library code<br>7 components"]
    ga_bhvgocob3vqf[/"Key and shape handling<br>5 components"/]
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Main public interface<br>12 components"]
    ga_tu2orbe4a4qo["View and body display<br>8 components"]
    ga_yzfai3hcxpxl("Workshop and darkroom tools<br>12 components")
    ga_zjover6fjmgs[/"Drawing and operation tools<br>5 components"/]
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

As of Slatebox/slateboxjs @ 5e1b5cd.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Board features**: Contains the code for boards.
- **Key and shape handling**: Contains the code for keys and shapes.
- **Drawing and operation tools**: Contains the code for operations and drawing.
- **Main public interface**: Contains the main public code and core code.
- **Core library code**: Contains the solid core code.
- **Display stage area**: Contains the code for the stage view.
- **View and body display**: Contains the code for views and bodies.
- **Workshop and darkroom tools**: Contains the code for workshops and the darkroom.
- **Writing tools**: Contains the code for writing.

## Drill into

- [Board features](components/board-features.md): Contains the code for boards.
- [Key and shape handling](components/key-and-shape-handling.md): Contains the code for keys and shapes.
- [Drawing and operation tools](components/drawing-and-operation-tools.md): Contains the code for operations and drawing.
- [Main public interface](components/main-public-interface.md): Contains the main public code and core code.
- [Core library code](components/core-library-code.md): Contains the solid core code.
- [View and body display](components/view-and-body-display.md): Contains the code for views and bodies.
- [Workshop and darkroom tools](components/workshop-and-darkroom-tools.md): Contains the code for workshops and the darkroom.
- [Writing tools](components/writing-tools.md): Contains the code for writing.
