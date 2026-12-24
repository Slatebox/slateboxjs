<!-- Kept by Slatebox (Living architecture) from the slates of "Whiteboard drawing engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [Whiteboard drawing engine](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Board rendering modules

# Board rendering: modules

Provides learning boards with axes, scales, hooks and animated layers for workshops.

[Open the live slate](https://app.slatebox.com/canvas/ed67f56601): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_rnvhdycuzmsr["Board rendering"]
    ga_6xnfbjtsoqvz("Axis<br>Board axis and scale generation")
    ga_fr3c3ntmyknx("Learn<br>Learning board models and rules")
    ga_pbkweyd2dxvf("Core workshop utilities<br>Animation, scheduling, tally and timing…")
  end
  ga_6xnfbjtsoqvz -->|"uses"| ga_fr3c3ntmyknx
  ga_pbkweyd2dxvf <-->|"uses"| ga_6xnfbjtsoqvz
```

As of Slatebox/slateboxjs @ 893ddd9.

Board rendering: Provides learning boards with axes, scales, hooks and animated layers for workshops. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
