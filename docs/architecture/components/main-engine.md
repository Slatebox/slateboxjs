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
    ga_ct577xfdzkqz["Debug log"]
    ga_i4o2wh5lqyyr["Agent"]
    ga_ksmeeikok6vl["Defs scope"]
    ga_mp5dbz5yeyce["Slate lines"]
    ga_nmgd7slg4blb["Main parts"]
    ga_p2brgrfhmwom["Node<br>3 modules"]
    ga_pkbbqx75sx3a["Slate<br>3 modules"]
    ga_qljy6rj4hc6w["Paint"]
    ga_uorpgvbcm27o["Group"]
    ga_vakvlf26xr7k["Collab"]
    ga_vvfvb7y3i54h["Note extras"]
  end
  ga_bhvgocob3vqf[/"Keys and shapes<br>5 components"/]
  ga_tknkfh2dvxdi["Public interface"]
  ga_wacdoyqydfut[/"Operation handling<br>5 components"/]
  ga_yzfai3hcxpxl["Workshops and darkroom<br>12 components"]
  ga_ksmeeikok6vl <-->|"uses"| ga_nmgd7slg4blb
  ga_nmgd7slg4blb <-->|"uses"| ga_pkbbqx75sx3a
  ga_nmgd7slg4blb -->|"uses"| ga_wacdoyqydfut
  ga_p2brgrfhmwom -->|"uses"| ga_ct577xfdzkqz
  ga_p2brgrfhmwom <-->|"uses"| ga_pkbbqx75sx3a
  ga_p2brgrfhmwom -->|"uses"| ga_vvfvb7y3i54h
  ga_pkbbqx75sx3a -->|"uses"| ga_ct577xfdzkqz
  ga_pkbbqx75sx3a -->|"uses"| ga_qljy6rj4hc6w
  ga_pkbbqx75sx3a -->|"uses"| ga_wacdoyqydfut
  ga_qljy6rj4hc6w -->|"uses"| ga_bhvgocob3vqf
  ga_tknkfh2dvxdi -->|"uses"| ga_p2brgrfhmwom
  ga_tknkfh2dvxdi -->|"uses"| ga_pkbbqx75sx3a
  ga_yzfai3hcxpxl -->|"uses"| ga_pkbbqx75sx3a

  ga_25qnahacpewl ~~~ ga_i4o2wh5lqyyr ~~~ ga_mp5dbz5yeyce ~~~ ga_uorpgvbcm27o
```

As of Slatebox/slateboxjs @ 3870521.

Main engine: The main code that powers the engine. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Lightning Bolt by Robin Locksley, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, broadcast by Consumer Financial Protection Bureau, code by BlockSurvey, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Node**: Code in src/core: Animations.ts, Camera.ts and CardLook.ts and 17 more.
- **Slate**: Code in src/core: Artwork.ts, BirdsEye.ts and Grid.ts and 17 more.
- **Main parts**: Code in src/core: ContextMenu.ts, Export.ts and MediaNote.ts and 6 more.
- **Collab**: Code in src/core: Collab.ts, RoomToken.ts and collabRoom.ts and 4 more.
- **View cull handle**: Code in src/core: Comments.ts, Connector.ts and LineEnds.ts and 3 more.
- **Slate lines**: Code in src/core: PathGeometry.ts, ShapeRegistry.ts and lineLayer.ts and 3 more.
- **Paint**: Code in src/core: Paint.ts, SlateOperations.ts and SlatePackage.ts and 3 more.
- **Note extras**: Code in src/core: Typography.ts, legacySvg.ts and noteExtras.ts and 3 more.
- **Defs scope**: Code in src/core: ArtworkDraw.ts, MediaInput.ts and defsScope.ts and 3 more.
- **Debug log**: Code in src/core: FontLoader.ts, PanZoom.ts and coordinateReadout.ts and 2 more.
- **Group**: Code in src/core: RotateKnob.ts, groupRotate.ts and groupRotateLazy.ts and 2 more.
- **Agent**: Code in src/core: AgentPresence.ts, AgentSuggestions.ts and agentPresenceText.ts and 1 more.

## Drill into

- [Node modules](../modules/node.md): Code in src/core: Animations.ts, Camera.ts and CardLook.ts and 17 more.
- [Slate modules](../modules/slate.md): Code in src/core: Artwork.ts, BirdsEye.ts and Grid.ts and 17 more.
