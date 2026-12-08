<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

The code that handles workshops and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits"]
    ga_4gzdw6obyxuj["Grid"]
    ga_cvc5wm4prdjl["Native"]
    ga_g6tkcmwkb7zq["Hiring plan"]
    ga_geepfseongy7["Kinds"]
    ga_misgqtms2y7z["Fit lanes"]
    ga_myefcw4z4juf["Learn"]
    ga_ntanancgzntf["Nest"]
    ga_qjmaqojdtdog["Model"]
    ga_wvvdmjty6osl("Dragology candidates")
    ga_wxict7pl53lv["Rule controls"]
    ga_yedxgk436osc["Listening"]
  end
  ga_hsbaadlsaq6k["Main engine<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_g6tkcmwkb7zq
  ga_2aff4q4ipipa -->|"uses"| ga_qjmaqojdtdog
  ga_2clow4m6vawe -->|"uses"| ga_myefcw4z4juf
  ga_2clow4m6vawe -->|"uses"| ga_qjmaqojdtdog
  ga_cvc5wm4prdjl -->|"uses"| ga_hsbaadlsaq6k
  ga_cvc5wm4prdjl -->|"uses"| ga_myefcw4z4juf
  ga_g6tkcmwkb7zq -->|"uses"| ga_qjmaqojdtdog
  ga_geepfseongy7 -->|"uses"| ga_2clow4m6vawe
  ga_misgqtms2y7z -->|"uses"| ga_qjmaqojdtdog
  ga_myefcw4z4juf <-->|"uses"| ga_qjmaqojdtdog
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_ntanancgzntf -->|"uses"| ga_qjmaqojdtdog
  ga_qjmaqojdtdog <-->|"uses"| ga_cvc5wm4prdjl
  ga_qjmaqojdtdog -->|"uses"| ga_hsbaadlsaq6k
```

As of Slatebox/slateboxjs @ fd7b65a.

Workshops and darkroom: The code that handles workshops and the darkroom. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, grid by Leman Kwok, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Learn**: Code in src/workshops: axis.ts, axisScale.ts and layerAnim.ts and 7 more.
- **Model**: Code in src/workshops: OfflineHandoffBoard.tsx, StartupWorkshopBoard.tsx and boardSpecs.tsx and 6 more.
- **Hiring plan**: Code in src/workshops: calendar.ts, hiringPlan.ts and launchPlan.ts and 5 more.
- **Fit lanes**: Code in src/workshops: MoonGalleryBoard.tsx, NativeMapSurface.tsx and ReleasePlan.tsx and 5 more.
- **Native**: Code in src/workshops: appearance.ts, boardChrome.ts and boardLayer.ts and 4 more.
- **Nest**: Code in src/workshops: learnKinds.ts, nest.ts and nestPlus.ts and 3 more.
- **Edits**: Code in src/workshops: behavior.ts, behaviourSaves.ts and catalog.ts and 2 more.
- **Dragology candidates**: Code in src/workshops: boardDrawing.tsx, dragologyCandidates.tsx and mount.ts.
- **Grid**: Code in src/workshops: grid.ts, gridGeometry.ts and gridQr.ts.
- **Kinds**: Code in src/workshops: budget.ts, kinds.ts and pipeline.ts.
- **Listening**: Code in src/workshops: ListeningRoomBoard.tsx, listeningAudio.ts and listeningRoom.ts.
- **Rule controls**: Code in src/workshops: controls.ts, laneHeader.ts and ruleControls.ts.
