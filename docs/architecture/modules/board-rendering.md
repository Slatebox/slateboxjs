<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshop tools](../components/workshop-tools.md)

Path: [Slatebox canvas engine](../README.md) › [Containers](../containers.md) › [Workshop tools](../components/workshop-tools.md) › Board rendering modules

# Board rendering: modules

Provides learning workshop boards, hooks, models, axis scaling and layer animation for teaching and practice.

[Open the live slate](https://app.slatebox.com/canvas/ed67f56601): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_rnvhdycuzmsr["Board rendering"]
    ga_6xnfbjtsoqvz("Axis<br>Axis and scaling calculations")
    ga_fr3c3ntmyknx("Learn<br>Learning boards hooks models rules tally")
    ga_pbkweyd2dxvf("Workshop core<br>Layer animation gallery quiz scheduling…")
  end
  ga_6xnfbjtsoqvz <-->|"uses"| ga_fr3c3ntmyknx
  ga_pbkweyd2dxvf <-->|"uses"| ga_6xnfbjtsoqvz
```

As of Slatebox/slateboxjs @ c30b983.

Board rendering: Provides learning workshop boards, hooks, models, axis scaling and layer animation for teaching and practice. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
