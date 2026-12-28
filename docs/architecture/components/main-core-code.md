<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS engine](../README.md) › [Containers](../containers.md) › Main core code

# Main core code: components

Contains the central solid code of the engine.

[Open the live slate](https://app.slatebox.com/canvas/5388d495ef): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_5m55m5umoyzv["Main core code"]
    ga_4ffci5xdkmsg["Mesh"]
    ga_6ovmpge7lgll["Profile"]
    ga_cyqitugt4wph["Check"]
    ga_emcne6mdv3bn["Types"]
    ga_iqwbq4bocvxc["Layers"]
    ga_piosdqds3owp["Arrange"]
    ga_v4iyke2wbrz2["Build"]
    ga_w7ty27zvvc4y["Engine"]
    ga_xslne7wx4ta5["Picture"]
  end
  ga_b25uzq3cxcx4["View and stage<br>7 components"]
  ga_ppt3tvy3cn5y("Writing tools<br>5 components")
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_xphoyguakrjd["Scene contents"]
  ga_4ffci5xdkmsg -->|"uses"| ga_emcne6mdv3bn
  ga_6ovmpge7lgll -->|"uses"| ga_piosdqds3owp
  ga_6ovmpge7lgll -->|"uses"| ga_tknkfh2dvxdi
  ga_b25uzq3cxcx4 -->|"uses"| ga_emcne6mdv3bn
  ga_cyqitugt4wph -->|"uses"| ga_4ffci5xdkmsg
  ga_cyqitugt4wph -->|"uses"| ga_piosdqds3owp
  ga_iqwbq4bocvxc -->|"uses"| ga_piosdqds3owp
  ga_piosdqds3owp <-->|"uses"| ga_4ffci5xdkmsg
  ga_piosdqds3owp -->|"uses"| ga_emcne6mdv3bn
  ga_ppt3tvy3cn5y -->|"uses"| ga_cyqitugt4wph
  ga_ppt3tvy3cn5y -->|"uses"| ga_emcne6mdv3bn
  ga_v4iyke2wbrz2 -->|"uses"| ga_iqwbq4bocvxc
  ga_w7ty27zvvc4y -->|"uses"| ga_emcne6mdv3bn
  ga_xphoyguakrjd -->|"uses"| ga_emcne6mdv3bn
```

As of Slatebox/slateboxjs @ 71e9c4a.

Main core code: Contains the central solid code of the engine. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, grid by Leman Kwok, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Arrange**: Code in src/solid: arrange.ts, artwork.ts and boolean2d.ts and 4 more.
- **Mesh**: Code in src/solid: audit.ts, mesh.ts and meshes.ts and 3 more.
- **Types**: Code in src/solid: kernel.ts, lineMesh.ts and manifoldModule.ts and 3 more.
- **Layers**: Code in src/solid: color.ts, ground.ts and layers.ts and 1 more.
- **Build**: Code in src/solid: build.ts, core.ts and words.ts.
- **Check**: Code in src/solid: check.ts, files.ts and units.ts.
- **Engine**: Code in src/solid: engine.ts, escape.ts and index.ts.
- **Picture**: Code in src/solid: body.ts, picture.ts and png.ts.
- **Profile**: Code in src/solid: pictured.ts, profile.ts and standing.ts.
