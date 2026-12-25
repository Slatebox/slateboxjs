<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Core foundation

# Core foundation: components

Provides the solid core foundation of the engine.

[Open the live slate](https://app.slatebox.com/canvas/5388d495ef): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_266vaskkl4pf["Stage display"]
  subgraph ga_5m55m5umoyzv["Core foundation"]
    ga_4ffci5xdkmsg["Mesh"]
    ga_7vh6khjn537u["Loops"]
    ga_emcne6mdv3bn["Types"]
    ga_iqwbq4bocvxc["Layers"]
    ga_v4iyke2wbrz2["Build"]
    ga_w7ty27zvvc4y["Engine"]
    ga_xslne7wx4ta5["Picture"]
  end
  ga_ppt3tvy3cn5y("Writing tools<br>5 components")
  ga_tknkfh2dvxdi["Public interface<br>7 components"]
  ga_tu2orbe4a4qo["Display and body parts<br>8 components"]
  ga_266vaskkl4pf -->|"uses"| ga_emcne6mdv3bn
  ga_4ffci5xdkmsg -->|"uses"| ga_7vh6khjn537u
  ga_4ffci5xdkmsg -->|"uses"| ga_emcne6mdv3bn
  ga_7vh6khjn537u -->|"uses"| ga_emcne6mdv3bn
  ga_7vh6khjn537u -->|"uses"| ga_tknkfh2dvxdi
  ga_iqwbq4bocvxc -->|"uses"| ga_7vh6khjn537u
  ga_iqwbq4bocvxc -->|"uses"| ga_emcne6mdv3bn
  ga_ppt3tvy3cn5y -->|"uses"| ga_7vh6khjn537u
  ga_ppt3tvy3cn5y -->|"uses"| ga_emcne6mdv3bn
  ga_tu2orbe4a4qo -->|"uses"| ga_emcne6mdv3bn
  ga_v4iyke2wbrz2 -->|"uses"| ga_4ffci5xdkmsg
  ga_v4iyke2wbrz2 -->|"uses"| ga_emcne6mdv3bn
  ga_v4iyke2wbrz2 -->|"uses"| ga_iqwbq4bocvxc
  ga_w7ty27zvvc4y -->|"uses"| ga_7vh6khjn537u
  ga_w7ty27zvvc4y -->|"uses"| ga_emcne6mdv3bn
```

As of Slatebox/slateboxjs @ c0658f9.

Core foundation: Provides the solid core foundation of the engine. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, hierarchy by Stephen Copinger.

## Parts

- **Loops**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 11 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Types**: Code in src/solid: kernel.ts, manifoldModule.ts and refusal.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Engine**: Code in src/solid: engine.ts, escape.ts and index.ts.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and triangulate.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
