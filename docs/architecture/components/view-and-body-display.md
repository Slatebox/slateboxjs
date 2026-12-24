<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › View and body display

# View and body display: components

Contains the code for views and bodies.

[Open the live slate](https://app.slatebox.com/canvas/fa28ffb1f0): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_266vaskkl4pf["Display stage area"]
  ga_4aclbwwbnkjs["Core library code<br>7 components"]
  ga_bhvgocob3vqf[/"Key and shape handling<br>5 components"/]
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  subgraph ga_wol4pqco6kb3["View and body display"]
    ga_begsfyfj76hn["View"]
    ga_mo4tovki3fel["Camera"]
    ga_owzpsl3bplng["Wear"]
    ga_qchmlvvowzlg["Rings"]
    ga_unmutwu6v3ui["Solid scenes"]
    ga_uvyo32vgkz3s["Css"]
    ga_wqpouuadhxdo["Solid"]
    ga_ym66ofkuholw["Content"]
  end
  ga_zjover6fjmgs[/"Drawing and operation tools<br>5 components"/]
  ga_begsfyfj76hn -->|"uses"| ga_uvyo32vgkz3s
  ga_begsfyfj76hn -->|"uses"| ga_ym66ofkuholw
  ga_owzpsl3bplng -->|"uses"| ga_bhvgocob3vqf
  ga_owzpsl3bplng -->|"uses"| ga_tknkfh2dvxdi
  ga_owzpsl3bplng -->|"uses"| ga_zjover6fjmgs
  ga_qchmlvvowzlg -->|"uses"| ga_4aclbwwbnkjs
  ga_qchmlvvowzlg -->|"uses"| ga_ym66ofkuholw
  ga_wqpouuadhxdo -->|"uses"| ga_266vaskkl4pf
  ga_wqpouuadhxdo -->|"uses"| ga_begsfyfj76hn
  ga_wqpouuadhxdo -->|"uses"| ga_mo4tovki3fel
  ga_wqpouuadhxdo -->|"uses"| ga_owzpsl3bplng
  ga_wqpouuadhxdo -->|"uses"| ga_qchmlvvowzlg
  ga_wqpouuadhxdo -->|"uses"| ga_ym66ofkuholw
  ga_ym66ofkuholw -->|"uses"| ga_4aclbwwbnkjs
  ga_ym66ofkuholw -->|"uses"| ga_mo4tovki3fel
  ga_ym66ofkuholw -->|"uses"| ga_owzpsl3bplng
```

As of Slatebox/slateboxjs @ 5e1b5cd.

View and body display: Contains the code for views and bodies. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, website by Selot Lo.

## Parts

- **Content**: Code in src/solid/view: atlas.ts, content.ts and look.ts and 4 more.
- **Rings**: Code in src/solid/view: forms.ts, relief.ts and rings.ts and 1 more.
- **Camera**: Code in src/solid/view: camera.ts, index.ts and pick.ts and 1 more.
- **Wear**: Code in src/solid/view: wear.ts, fills.ts and notes.ts.
- **Css**: Code in src/solid/view: css.ts, handles.ts and peers.ts.
- **Solid**: Code in src/solid/view: glsl.ts, solid-bodies.ts and solid-stage.ts.
- **Solid scenes**: Code in src/solid/view: back.ts, glsl.ts and solid-scenes.ts.
- **View**: Code in src/solid/view: pace.ts, signs.ts and view.ts.
