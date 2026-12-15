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
    ga_3ghdxb47jfpv["Shape registry"]
    ga_7o53zgzpnzzs["Note"]
    ga_hc7xh7jxp5eq["Type package"]
    ga_i4o2wh5lqyyr["Agent"]
    ga_ksmeeikok6vl["Defs scope"]
    ga_nmgd7slg4blb["Main parts"]
    ga_oadlk34dwjfh["Container background"]
    ga_p2brgrfhmwom["Node"]
    ga_pkbbqx75sx3a["Slate<br>3 modules"]
    ga_tll62y22cvu6["Resize rotate"]
  end
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_tknkfh2dvxdi["Public interface"]
  ga_wacdoyqydfut[/"Operation handling<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  ga_hc7xh7jxp5eq -->|"uses"| ga_bhvgocob3vqf
  ga_hc7xh7jxp5eq -->|"uses"| ga_wacdoyqydfut
  ga_ksmeeikok6vl <-->|"uses"| ga_nmgd7slg4blb
  ga_ksmeeikok6vl <-->|"uses"| ga_pkbbqx75sx3a
  ga_nmgd7slg4blb <-->|"uses"| ga_pkbbqx75sx3a
  ga_p2brgrfhmwom -->|"uses"| ga_7o53zgzpnzzs
  ga_p2brgrfhmwom <-->|"uses"| ga_pkbbqx75sx3a
  ga_pkbbqx75sx3a -->|"uses"| ga_hc7xh7jxp5eq
  ga_pkbbqx75sx3a -->|"uses"| ga_wacdoyqydfut
  ga_tknkfh2dvxdi -->|"uses"| ga_p2brgrfhmwom
  ga_tknkfh2dvxdi -->|"uses"| ga_pkbbqx75sx3a
  ga_yzfai3hcxpxl -->|"uses"| ga_pkbbqx75sx3a

  ga_25qnahacpewl ~~~ ga_2misvfyrsjpi ~~~ ga_3ghdxb47jfpv ~~~ ga_i4o2wh5lqyyr
  ga_oadlk34dwjfh ~~~ ga_tll62y22cvu6
```

As of Slatebox/slateboxjs @ 4942782.

Main engine: The main code that powers the engine. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Lightning Bolt by Robin Locksley, Package by zahrotul fuadah, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Slate**: Code in src/core: Artwork.ts, BirdsEye.ts and Collab.ts and 18 more.
- **Node**: Code in src/core: Animations.ts, Camera.ts and CardLook.ts and 14 more.
- **Shape registry**: Code in src/core: PathGeometry.ts, ShapeRegistry.ts and lineLayer.ts and 3 more.
- **Type package**: Code in src/core: InkTool.ts, Invoker.ts and SlateOperations.ts and 3 more.
- **Defs scope**: Code in src/core: ArtworkDraw.ts, MediaInput.ts and defsScope.ts and 3 more.
- **View cull handle**: Code in src/core: Export.ts, exportFonts.ts and exportModes.ts and 2 more.
- **Main parts**: Code in src/core: ContextMenu.ts, MediaNote.ts and Presentation.ts and 2 more.
- **Line**: Code in src/core: Comments.ts, Connector.ts and LineEnds.ts and 1 more.
- **Agent**: Code in src/core: AgentPresence.ts, AgentSuggestions.ts and agentPresenceText.ts and 1 more.
- **Container background**: Code in src/core: Paint.ts, backgroundGrain.ts and containerBackground.ts and 1 more.
- **Note**: Code in src/core: legacySvg.ts, noteExtras.ts and noteExtrasLazy.ts and 1 more.
- **Resize rotate**: Code in src/core: MultiSelection.ts, ResizeRotate.ts and RotateKnob.ts and 1 more.

## Drill into

- [Slate modules](../modules/slate.md): Code in src/core: Artwork.ts, BirdsEye.ts and Collab.ts and 18 more.
