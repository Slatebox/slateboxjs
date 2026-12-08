<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Main engine

# Main engine: components

The main code that powers the engine.

[Open the live slate](https://app.slatebox.com/canvas/8ff0038f57): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_5y6whsryqhr5["Main engine"]
    ga_25qnahacpewl["View cull handle"]
    ga_2misvfyrsjpi["Line"]
    ga_7o53zgzpnzzs["Note"]
    ga_gguh2beqf6cn("Undo redo")
    ga_hc7xh7jxp5eq["Type package"]
    ga_i4o2wh5lqyyr["Agent"]
    ga_mdcf2kvxetbd["Camera"]
    ga_mp5dbz5yeyce["Slate lines"]
    ga_nmgd7slg4blb["Main parts"]
    ga_oadlk34dwjfh["Container background"]
    ga_p2brgrfhmwom["Node"]
    ga_pkbbqx75sx3a["Slate"]
  end
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_tknkfh2dvxdi["Public interface"]
  ga_wacdoyqydfut[/"Operation handling<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  ga_hc7xh7jxp5eq -->|"uses"| ga_bhvgocob3vqf
  ga_hc7xh7jxp5eq -->|"uses"| ga_wacdoyqydfut
  ga_nmgd7slg4blb -->|"uses"| ga_25qnahacpewl
  ga_nmgd7slg4blb -->|"uses"| ga_2misvfyrsjpi
  ga_nmgd7slg4blb -->|"uses"| ga_gguh2beqf6cn
  ga_nmgd7slg4blb -->|"uses"| ga_p2brgrfhmwom
  ga_nmgd7slg4blb <-->|"uses"| ga_pkbbqx75sx3a
  ga_p2brgrfhmwom -->|"uses"| ga_7o53zgzpnzzs
  ga_p2brgrfhmwom <-->|"uses"| ga_pkbbqx75sx3a
  ga_pkbbqx75sx3a -->|"uses"| ga_hc7xh7jxp5eq
  ga_pkbbqx75sx3a -->|"uses"| ga_wacdoyqydfut
  ga_tknkfh2dvxdi -->|"uses"| ga_p2brgrfhmwom
  ga_tknkfh2dvxdi -->|"uses"| ga_pkbbqx75sx3a
  ga_yzfai3hcxpxl -->|"uses"| ga_gguh2beqf6cn
```

As of Slatebox/slateboxjs @ fd7b65a.

Main engine: The main code that powers the engine. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Lightning Bolt by Robin Locksley, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Slate**: Code in src/core: Artwork.ts, BirdsEye.ts and Collab.ts and 16 more.
- **Node**: Code in src/core: Animations.ts, CardLook.ts and DragPolicy.ts and 13 more.
- **Main parts**: Code in src/core: ArtworkDraw.ts, ContextMenu.ts and MediaInput.ts and 4 more.
- **Type package**: Code in src/core: InkTool.ts, Invoker.ts and SlateOperations.ts and 3 more.
- **Slate lines**: Code in src/core: PathGeometry.ts, ShapeRegistry.ts and lineLayer.ts and 2 more.
- **View cull handle**: Code in src/core: Export.ts, exportFonts.ts and exportModes.ts and 2 more.
- **Line**: Code in src/core: Comments.ts, Connector.ts and LineEnds.ts and 1 more.
- **Container background**: Code in src/core: Paint.ts, backgroundGrain.ts and containerBackground.ts and 1 more.
- **Note**: Code in src/core: legacySvg.ts, noteExtras.ts and noteExtrasLazy.ts and 1 more.
- **Undo redo**: Code in src/core: Serialization.ts, SlateDelta.ts and UndoRedo.ts.
- **Agent**: Code in src/core: AgentPresence.ts, AgentSuggestions.ts and agentPresenceText.ts.
- **Camera**: Code in src/core: Camera.ts, drillNav.ts and gpuCamera.ts.
