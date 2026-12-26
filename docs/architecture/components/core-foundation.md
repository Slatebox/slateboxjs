<!-- Kept by Slatebox (Living architecture) from the slates of "Team whiteboard engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Team whiteboard engine](../README.md) › [Containers](../containers.md) › Core foundation

# Core foundation: components

It provides the core foundation code.

[Open the live slate](https://app.slatebox.com/canvas/5388d495ef): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_5m55m5umoyzv["Core foundation"]
    ga_2fk3zb5hfiwo["Body"]
    ga_4ffci5xdkmsg["Mesh"]
    ga_emcne6mdv3bn["Types"]
    ga_epqxyoiro5lg["Kernel"]
    ga_iqwbq4bocvxc["Layers"]
    ga_v4iyke2wbrz2["Build"]
    ga_xslne7wx4ta5["Picture"]
    ga_ykadrmydpmti["Geom"]
  end
  ga_b25uzq3cxcx4["Display and stage<br>10 components"]
  ga_ppt3tvy3cn5y("Writing tools<br>5 components")
  ga_tknkfh2dvxdi["Main entry point<br>9 components"]
  ga_2fk3zb5hfiwo -->|"uses"| ga_ykadrmydpmti
  ga_4ffci5xdkmsg -->|"uses"| ga_emcne6mdv3bn
  ga_b25uzq3cxcx4 -->|"uses"| ga_emcne6mdv3bn
  ga_b25uzq3cxcx4 -->|"uses"| ga_ykadrmydpmti
  ga_epqxyoiro5lg -->|"uses"| ga_emcne6mdv3bn
  ga_iqwbq4bocvxc -->|"uses"| ga_2fk3zb5hfiwo
  ga_iqwbq4bocvxc -->|"uses"| ga_emcne6mdv3bn
  ga_iqwbq4bocvxc -->|"uses"| ga_ykadrmydpmti
  ga_ppt3tvy3cn5y -->|"uses"| ga_emcne6mdv3bn
  ga_ppt3tvy3cn5y -->|"uses"| ga_ykadrmydpmti
  ga_v4iyke2wbrz2 -->|"uses"| ga_iqwbq4bocvxc
  ga_ykadrmydpmti <-->|"uses"| ga_4ffci5xdkmsg
  ga_ykadrmydpmti -->|"uses"| ga_emcne6mdv3bn
  ga_ykadrmydpmti -->|"uses"| ga_tknkfh2dvxdi
```

As of Slatebox/slateboxjs @ fa01a13.

Core foundation: It provides the core foundation code. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, Puzzle by CRUIZY GRAPHIC, hierarchy by Stephen Copinger.

## Parts

- **Geom**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 9 more.
- **Kernel**: Code in src/solid: engine.ts, escape.ts and index.ts and 2 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 2 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Picture**: Code in src/solid: lineMesh.ts, picture.ts and png.ts.
- **Body**: Code in src/solid: body.ts, pictured.ts and standing.ts.
- **Types**: Code in src/solid: refusal.ts, triangulate.ts and types.ts.
