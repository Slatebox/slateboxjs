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
    ga_4aclbwwbnkjs["Solid core<br>9 components"]
    ga_b25uzq3cxcx4["View and stage<br>7 components"]
    ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
    ga_ck6jiaw2gd66["Art and draw"]
    ga_gyrbw54soqng["Design<br>5 components"]
    ga_ppt3tvy3cn5y["Write<br>5 components"]
    ga_tknkfh2dvxdi["Public API<br>8 components"]
    ga_wacdoyqydfut[/"Operations core<br>5 components"/]
    ga_xphoyguakrjd["Bodies and scenes"]
    ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  end
  ga_2aff4q4ipipa -->|"uses"| ga_yzfai3hcxpxl
  ga_4aclbwwbnkjs <-->|"uses"| ga_ppt3tvy3cn5y
  ga_b25uzq3cxcx4 -->|"uses"| ga_4aclbwwbnkjs
  ga_b25uzq3cxcx4 -->|"uses"| ga_tknkfh2dvxdi
  ga_b25uzq3cxcx4 -->|"uses"| ga_xphoyguakrjd
  ga_bhvgocob3vqf <-->|"uses"| ga_wacdoyqydfut
  ga_ck6jiaw2gd66 -->|"uses"| ga_wacdoyqydfut
  ga_gyrbw54soqng -->|"uses"| ga_bhvgocob3vqf
  ga_gyrbw54soqng <-->|"uses"| ga_tknkfh2dvxdi
  ga_s577qz22elfp -->|"import it [npm]"| ga_tknkfh2dvxdi
  ga_tknkfh2dvxdi -->|"uses"| ga_bhvgocob3vqf
  ga_tknkfh2dvxdi -->|"uses"| ga_wacdoyqydfut
  ga_yzfai3hcxpxl -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ 8c26f63.

Not drawn: tooling, tests and build files; services seen only once; more links between these parts.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, group by Icons8, website by Selot Lo.

## Parts

- **Art and draw**: Code in src/art and src/draw.
- **Boards**: Code in src/boards.
- **Bodies and scenes**: Code in src/solid/view/bodies and src/solid/view/scenes.
- **Design**: Code in src/design.
- **Keys and shapes**: Code in src/operations/keys and src/shapes.
- **Operations core**: Code in src/operations.
- **Public API**: Code in src and src/core.
- **Solid core**: Code in src/solid.
- **View and stage**: Code in src/solid/view and src/solid/view/stage and more.
- **Workshops and darkroom**: Code in src/workshops and src/workshops/darkroom.
- **Write**: Code in src/solid/write.

## Drill into

- [Boards](components/boards.md): Code in src/boards.
- [Design](components/design.md): Code in src/design.
- [Keys and shapes](components/keys-and-shapes.md): Code in src/operations/keys and src/shapes.
- [Operations core](components/operations-core.md): Code in src/operations.
- [Public API](components/public-api.md): Code in src and src/core.
- [Solid core](components/solid-core.md): Code in src/solid.
- [View and stage](components/view-and-stage.md): Code in src/solid/view and src/solid/view/stage and more.
- [Workshops and darkroom](components/workshops-and-darkroom.md): Code in src/workshops and src/workshops/darkroom.
- [Write](components/write.md): Code in src/solid/write.
