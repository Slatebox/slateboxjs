<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Display and body parts

# Display and body parts: components

Handles how things are viewed and their body parts.

[Open the live slate](https://app.slatebox.com/canvas/fa28ffb1f0): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_266vaskkl4pf["Stage display"]
  ga_4aclbwwbnkjs["Core foundation<br>7 components"]
  ga_bhvgocob3vqf[/"Shape and key tools<br>5 components"/]
  ga_tknkfh2dvxdi["Public interface<br>7 components"]
  ga_wacdoyqydfut[/"Main change handling<br>5 components"/]
  subgraph ga_wol4pqco6kb3["Display and body parts"]
    ga_begsfyfj76hn["View"]
    ga_owzpsl3bplng["Wear"]
    ga_qchmlvvowzlg["Rings"]
    ga_unmutwu6v3ui["Solid scenes"]
    ga_uvyo32vgkz3s["Css"]
    ga_vkxn6vmn7lib["Look"]
    ga_wqpouuadhxdo["Solid"]
    ga_ym66ofkuholw["Content"]
  end
  ga_begsfyfj76hn -->|"uses"| ga_uvyo32vgkz3s
  ga_begsfyfj76hn -->|"uses"| ga_vkxn6vmn7lib
  ga_begsfyfj76hn -->|"uses"| ga_ym66ofkuholw
  ga_owzpsl3bplng -->|"uses"| ga_bhvgocob3vqf
  ga_owzpsl3bplng -->|"uses"| ga_tknkfh2dvxdi
  ga_owzpsl3bplng -->|"uses"| ga_wacdoyqydfut
  ga_qchmlvvowzlg -->|"uses"| ga_ym66ofkuholw
  ga_vkxn6vmn7lib -->|"uses"| ga_4aclbwwbnkjs
  ga_wqpouuadhxdo -->|"uses"| ga_266vaskkl4pf
  ga_wqpouuadhxdo -->|"uses"| ga_begsfyfj76hn
  ga_wqpouuadhxdo -->|"uses"| ga_qchmlvvowzlg
  ga_wqpouuadhxdo -->|"uses"| ga_ym66ofkuholw
  ga_ym66ofkuholw -->|"uses"| ga_4aclbwwbnkjs
  ga_ym66ofkuholw -->|"uses"| ga_owzpsl3bplng
  ga_ym66ofkuholw -->|"uses"| ga_vkxn6vmn7lib
```

As of Slatebox/slateboxjs @ c0658f9.

Display and body parts: Handles how things are viewed and their body parts. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, website by Selot Lo.

## Parts

- **Content**: Code in src/solid/view: atlas.ts, content.ts and drop.ts and 4 more.
- **Look**: Code in src/solid/view: camera.ts, grid.ts and look.ts and 2 more.
- **Rings**: Code in src/solid/view: forms.ts, relief.ts and rings.ts and 1 more.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts and 1 more.
- **Wear**: Code in src/solid/view: wear.ts, fills.ts and notes.ts.
- **Solid**: Code in src/solid/view: glsl.ts, solid-bodies.ts and solid-stage.ts.
- **Solid scenes**: Code in src/solid/view: back.ts, glsl.ts and solid-scenes.ts.
- **View**: Code in src/solid/view: index.ts, pace.ts and view.ts.
