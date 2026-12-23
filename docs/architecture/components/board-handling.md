<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Board handling

# Board handling: components

Contains the code that handles boards in the system.

[Open the live slate](https://app.slatebox.com/canvas/163866e85d): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_kkxzadwsjsuu["Board handling"]
    ga_5ebtiwukmiy2["Still"]
    ga_aiw56dguwfbm["Grid kit"]
    ga_gv7havarar6d["Shared"]
    ga_pxf354pphte5["Axis"]
    ga_u5mk4pbqzt4z["Nest"]
  end
  ga_yzfai3hcxpxl["Workshops and darkroom<br>11 components"]
  ga_aiw56dguwfbm -->|"uses"| ga_gv7havarar6d
  ga_aiw56dguwfbm -->|"uses"| ga_yzfai3hcxpxl
  ga_pxf354pphte5 -->|"uses"| ga_aiw56dguwfbm
  ga_pxf354pphte5 -->|"uses"| ga_gv7havarar6d
  ga_pxf354pphte5 -->|"uses"| ga_yzfai3hcxpxl
```

As of Slatebox/slateboxjs @ 1792332.

Board handling: Contains the code that handles boards in the system. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): grid by Leman Kwok, website by Selot Lo.

## Parts

- **Axis**: Code in src/boards: axis.ts, axisKit.ts and budgetKit.tsx and 1 more.
- **Grid kit**: Code in src/boards: grid.ts, gridKit.tsx and launchPlanKit.tsx and 1 more.
- **Nest**: Code in src/boards: nest.ts and nestKit.tsx.
- **Shared**: Code in src/boards: pipelineKit.tsx and shared.ts.
- **Still**: Code in src/boards: ruleControlsLayer.ts and still.ts.
