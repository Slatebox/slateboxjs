<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [SlateboxJS](README.md)

# SlateboxJS: containers

The parts that run or ship, each on its own.

[Open the live slate](https://app.slatebox.com/canvas/5fce1aff88): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  subgraph ga_xb26gvrjbf5k["SlateboxJS"]
    ga_266vaskkl4pf["Stage display"]
    ga_2aff4q4ipipa["Board features<br>5 components"]
    ga_4aclbwwbnkjs["Core foundation<br>7 components"]
    ga_bhvgocob3vqf[/"Shape and key tools<br>5 components"/]
    ga_ck6jiaw2gd66["Artwork and drawing"]
    ga_gyrbw54soqng["Design features<br>5 components"]
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Public interface<br>7 components"]
    ga_tu2orbe4a4qo["Display and body parts<br>8 components"]
    ga_wacdoyqydfut[/"Main change handling<br>5 components"/]
    ga_yzfai3hcxpxl["Workshop areas<br>10 components"]
  end
  ga_2aff4q4ipipa -->|"uses"| ga_yzfai3hcxpxl
  ga_4aclbwwbnkjs <-->|"uses"| ga_ppt3tvy3cn5y
  ga_bhvgocob3vqf <-->|"uses"| ga_wacdoyqydfut
  ga_ck6jiaw2gd66 -->|"uses"| ga_wacdoyqydfut
  ga_gyrbw54soqng -->|"uses"| ga_bhvgocob3vqf
  ga_gyrbw54soqng <-->|"uses"| ga_tknkfh2dvxdi
  ga_s577qz22elfp -->|"import it [npm]"| ga_tknkfh2dvxdi
  ga_tknkfh2dvxdi -->|"uses"| ga_bhvgocob3vqf
  ga_tknkfh2dvxdi -->|"uses"| ga_wacdoyqydfut
  ga_tu2orbe4a4qo -->|"uses"| ga_4aclbwwbnkjs
  ga_tu2orbe4a4qo -->|"uses"| ga_tknkfh2dvxdi
  ga_yzfai3hcxpxl -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ c0658f9.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Artwork and drawing**: Handles the artwork and drawing parts of the canvas.
- **Board features**: Handles the board features of the whiteboard.
- **Design features**: Handles the design features of the canvas.
- **Shape and key tools**: Handles the shape and key parts of the canvas.
- **Main change handling**: Handles the main operations that make changes on the board.
- **Public interface**: Provides the main public interface others use to work with the engine.
- **Core foundation**: Provides the solid core foundation of the engine.
- **Stage display**: Handles the stage display part of the view.
- **Display and body parts**: Handles how things are viewed and their body parts.
- **Workshop areas**: Handles the workshop areas including the darkroom.
- **Writing tools**: Handles the writing tools for the board.

## Drill into

- [Board features](components/board-features.md): Handles the board features of the whiteboard.
- [Design features](components/design-features.md): Handles the design features of the canvas.
- [Shape and key tools](components/shape-and-key-tools.md): Handles the shape and key parts of the canvas.
- [Main change handling](components/main-change-handling.md): Handles the main operations that make changes on the board.
- [Public interface](components/public-interface.md): Provides the main public interface others use to work with the engine.
- [Core foundation](components/core-foundation.md): Provides the solid core foundation of the engine.
- [Display and body parts](components/display-and-body-parts.md): Handles how things are viewed and their body parts.
- [Workshop areas](components/workshop-areas.md): Handles the workshop areas including the darkroom.
- [Writing tools](components/writing-tools.md): Handles the writing tools for the board.
