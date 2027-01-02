<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › View and stage

# View and stage: components

Code in src/solid/view and src/solid/view/stage and more.

[Open the live slate](https://app.slatebox.com/canvas/dd33e68ea1): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid core<br>9 components"]
  subgraph ga_lmfqsxdmtmei["View and stage"]
    ga_dkiry76fht3s["Solid stage"]
    ga_gn2kwol3rzde["Content"]
    ga_jkyqfd3day3z["View"]
    ga_q5zh7tczd2d6["Notes"]
    ga_uu7qnpjisrzy["Camera"]
    ga_wkbz4e67iiyr["Scene"]
    ga_zl4btvbxn6zf["Css"]
  end
  ga_tknkfh2dvxdi["Public API<br>8 components"]
  ga_wacdoyqydfut[/"Operations core<br>5 components"/]
  ga_xphoyguakrjd["Bodies and scenes"]
  ga_dkiry76fht3s -->|"uses"| ga_4aclbwwbnkjs
  ga_dkiry76fht3s -->|"uses"| ga_gn2kwol3rzde
  ga_dkiry76fht3s -->|"uses"| ga_uu7qnpjisrzy
  ga_dkiry76fht3s -->|"uses"| ga_xphoyguakrjd
  ga_gn2kwol3rzde -->|"uses"| ga_4aclbwwbnkjs
  ga_gn2kwol3rzde -->|"uses"| ga_q5zh7tczd2d6
  ga_gn2kwol3rzde -->|"uses"| ga_uu7qnpjisrzy
  ga_gn2kwol3rzde -->|"uses"| ga_wkbz4e67iiyr
  ga_jkyqfd3day3z -->|"uses"| ga_gn2kwol3rzde
  ga_jkyqfd3day3z -->|"uses"| ga_uu7qnpjisrzy
  ga_jkyqfd3day3z -->|"uses"| ga_zl4btvbxn6zf
  ga_q5zh7tczd2d6 -->|"uses"| ga_tknkfh2dvxdi
  ga_q5zh7tczd2d6 -->|"uses"| ga_wacdoyqydfut
```

As of Slatebox/slateboxjs @ 8c26f63.

View and stage: Code in src/solid/view and src/solid/view/stage and more. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, website by Selot Lo.

## Parts

- **Solid stage**: Code in src/solid/view: solid-bodies.ts, solid-scenes.ts and solid-stage.ts and 6 more.
- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Notes**: Code in src/solid/view: fills.ts, notes.ts and pile.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.
