<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › View and stage

# View and stage: components

Holds the code for the view and stage of the canvas engine.

[Open the live slate](https://app.slatebox.com/canvas/dd33e68ea1): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid core code<br>8 components"]
  ga_bhvgocob3vqf[/"Shapes and key handling<br>5 components"/]
  ga_gyrbw54soqng["Design features<br>5 components"]
  subgraph ga_lmfqsxdmtmei["View and stage"]
    ga_d5ir5rcvn6ge["Solid bodies"]
    ga_dkiry76fht3s["Solid stage"]
    ga_eh2a6osu264x["Rings"]
    ga_gn2kwol3rzde["Content"]
    ga_jkyqfd3day3z["View"]
    ga_jrtpbzoxwgh7["Wear"]
    ga_ofesi6rnogot["Solid scenes"]
    ga_uu7qnpjisrzy["Camera"]
    ga_wkbz4e67iiyr["Scene"]
    ga_zl4btvbxn6zf["Css"]
  end
  ga_tknkfh2dvxdi["Public entry point<br>11 components"]
  ga_wacdoyqydfut[/"Core operations<br>5 components"/]
  ga_d5ir5rcvn6ge -->|"uses"| ga_eh2a6osu264x
  ga_d5ir5rcvn6ge -->|"uses"| ga_jrtpbzoxwgh7
  ga_dkiry76fht3s -->|"uses"| ga_uu7qnpjisrzy
  ga_eh2a6osu264x -->|"uses"| ga_4aclbwwbnkjs
  ga_eh2a6osu264x -->|"uses"| ga_gn2kwol3rzde
  ga_gn2kwol3rzde -->|"uses"| ga_4aclbwwbnkjs
  ga_gn2kwol3rzde -->|"uses"| ga_jrtpbzoxwgh7
  ga_gn2kwol3rzde -->|"uses"| ga_uu7qnpjisrzy
  ga_gn2kwol3rzde -->|"uses"| ga_wkbz4e67iiyr
  ga_gyrbw54soqng -->|"uses"| ga_lmfqsxdmtmei
  ga_jkyqfd3day3z -->|"uses"| ga_gn2kwol3rzde
  ga_jkyqfd3day3z -->|"uses"| ga_uu7qnpjisrzy
  ga_jkyqfd3day3z -->|"uses"| ga_zl4btvbxn6zf
  ga_jrtpbzoxwgh7 -->|"uses"| ga_bhvgocob3vqf
  ga_jrtpbzoxwgh7 -->|"uses"| ga_tknkfh2dvxdi
  ga_jrtpbzoxwgh7 -->|"uses"| ga_wacdoyqydfut
```

As of Slatebox/slateboxjs @ cfd7517.

View and stage: Holds the code for the view and stage of the canvas engine. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, website by Selot Lo.

## Parts

- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Rings**: Code in src/solid/view: forms.ts, relief.ts and rings.ts and 1 more.
- **Camera**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 1 more.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Solid scenes**: Code in src/solid/view: back.ts, glsl.ts and solid-scenes.ts and 1 more.
- **Solid stage**: Code in src/solid/view: solid-stage.ts, cast.ts and frame.ts and 1 more.
- **Wear**: Code in src/solid/view: wear.ts, fills.ts and notes.ts.
- **Scene**: Code in src/solid/view: ribbons.ts, scene.ts and glsl.ts.
- **Solid bodies**: Code in src/solid/view: glsl.ts, solid-bodies.ts and pile.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.
