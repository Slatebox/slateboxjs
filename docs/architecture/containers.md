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
    ga_4aclbwwbnkjs["Main foundation<br>8 components"]
    ga_b25uzq3cxcx4["Canvas view<br>10 components"]
    ga_bhvgocob3vqf[/"Shapes support<br>5 components"/]
    ga_ck6jiaw2gd66["Drawing tools"]
    ga_gyrbw54soqng["Design features<br>5 components"]
    ga_ppt3tvy3cn5y("Writing tools<br>5 components")
    ga_tknkfh2dvxdi["Main interface<br>10 components"]
    ga_wacdoyqydfut[/"Basic operations<br>5 components"/]
    ga_yzfai3hcxpxl["Workshops area<br>12 components"]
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

As of Slatebox/slateboxjs @ 8aba174.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Drawing tools**: Contains the code for art and drawing in SlateboxJS.
- **Board handling**: Contains the code for boards in SlateboxJS.
- **Design features**: Contains the code for design in SlateboxJS.
- **Shapes support**: Contains the code for keys and shapes in SlateboxJS.
- **Basic operations**: Contains the core code for operations in SlateboxJS.
- **Main interface**: Contains the main interface code that developers use to build on SlateboxJS.
- **Main foundation**: Contains the main foundation code for SlateboxJS.
- **Canvas view**: Contains the code for the view and stage in SlateboxJS.
- **Workshops area**: Contains the code for workshops and darkroom in SlateboxJS.
- **Writing tools**: Contains the code for writing in SlateboxJS.

## Drill into

- [Board handling](components/board-handling.md): Contains the code for boards in SlateboxJS.
- [Design features](components/design-features.md): Contains the code for design in SlateboxJS.
- [Shapes support](components/shapes-support.md): Contains the code for keys and shapes in SlateboxJS.
- [Basic operations](components/basic-operations.md): Contains the core code for operations in SlateboxJS.
- [Main interface](components/main-interface.md): Contains the main interface code that developers use to build on SlateboxJS.
- [Main foundation](components/main-foundation.md): Contains the main foundation code for SlateboxJS.
- [Canvas view](components/canvas-view.md): Contains the code for the view and stage in SlateboxJS.
- [Workshops area](components/workshops-area.md): Contains the code for workshops and darkroom in SlateboxJS.
- [Writing tools](components/writing-tools.md): Contains the code for writing in SlateboxJS.
